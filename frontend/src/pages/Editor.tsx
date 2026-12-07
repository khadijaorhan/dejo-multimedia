import { processQuantization } from '../services/quantizationApi';
import { processDCT, type DCTResult } from '../services/dctApi';

import {
  processWaveletDWT,
  processWaveletMultilevel,
  processWaveletHaar,
  type WaveletResult,
} from '../services/waveletApi';
import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, CSSProperties } from 'react';
import { Link } from 'react-router-dom';

import BeforeAfter from '../components/BeforeAfter';
import { useAuth } from '../context/AuthContext';
import { saveGalleryItem } from '../services/myGalleryApi';
import { imageSections } from '../tools/registry';

import {
  processGrayscale,
  processBinary,
  processResize,
  processRotate,
  processDisplay,
  getImageProperties,
  getPixelInformation,
  type ImageProperties,
  type PixelInformation,
  type RotationDirection,
} from '../services/api';

import {
  generateHistogram,
  generateInteractiveMask,
  type MaskRegion,
  verifyHistogramPixels,
  type HistogramOperation,
  type HistogramVerification,
} from '../services/histogramApi';

import {
  processColorModel,
  convertPixelToCMYK,
  type ColorModelOperation,
  type PixelCMYKResult,
} from '../services/colorModelsApi';

import '../styles/editor.css';
import { completeHistogram, completeColor, completeQuantization, quantizationInfo, reconstructionAccuracy } from '../services/analysisTools';

type ViewMode = 'editor' | 'comparison';
type Theme = 'light' | 'dark';

type Dimensions = {
  width: number;
  height: number;
};

type PipelineResult = {
  cmyk: string;
  reconstructed: string;
};



function getInitialTheme(): Theme {
  return localStorage.getItem('dejo-theme') === 'dark'
    ? 'dark'
    : 'light';
}

const pipelineCardStyle: CSSProperties = {
  minWidth: 0,
  padding: '18px',
  border: '1px solid #A9C4E8',
  borderRadius: '14px',
  background: '#F4F7FB',
  color: '#141B27',
  boxShadow: '0 8px 24px rgba(20, 27, 39, 0.06)',
};

const pipelineImageStyle: CSSProperties = {
  display: 'block',
  width: '100%',
  height: '230px',
  objectFit: 'contain',
  background: '#FFFFFF',
  borderRadius: '9px',
};

const pipelineLabelStyle: CSSProperties = {
  display: 'block',
  color: '#496B9B',
  fontSize: '12px',
  fontWeight: 700,
  letterSpacing: '1.5px',
  marginBottom: '9px',
};

const pipelineTitleStyle: CSSProperties = {
  margin: '0 0 15px',
  fontSize: '18px',
  fontWeight: 700,
};

const pipelineDescriptionStyle: CSSProperties = {
  margin: '13px 0 0',
  color: '#53647B',
  fontSize: '13px',
  lineHeight: 1.7,
};

function Editor() {
  const { user, token } = useAuth();
  const [savingGallery, setSavingGallery] = useState(false);
  const [galleryMessage, setGalleryMessage] = useState('');
  const [galleryResultOperation, setGalleryResultOperation] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const processingRef = useRef(false);
  const imageVersionRef = useRef(0);

  const generatedUrlsRef = useRef<Set<string>>(new Set());

  const [originalImage, setOriginalImage] = useState<string | null>(
    () => sessionStorage.getItem('dejo-selected-image')
  );

  const [processedImage, setProcessedImage] = useState<string | null>(
    () => sessionStorage.getItem('dejo-selected-image')
  );

  const [fileName, setFileName] = useState('image');

  const [viewMode, setViewMode] = useState<ViewMode>('editor');
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const [sectionsOpen, setSectionsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('04');
  const [activeTool, setActiveTool] = useState('grayscale');

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const [width, setWidth] = useState('300');
  const [height, setHeight] = useState('300');
  const [mask, setMask] = useState<MaskRegion | null>(null);
  const maskStart = useRef<{x:number;y:number} | null>(null);
  const [analysisNote, setAnalysisNote] = useState('');
  const [threshold, setThreshold] = useState('127');

  const [rotation, setRotation] =
    useState<RotationDirection>('clockwise');

  const [pixelX, setPixelX] = useState('0');
  const [pixelY, setPixelY] = useState('0');

  const [originalDimensions, setOriginalDimensions] =
    useState<Dimensions | null>(null);

  const [properties, setProperties] =
    useState<ImageProperties | null>(null);

  const [pixelInfo, setPixelInfo] =
    useState<PixelInformation | null>(null);

  const [histogramImage, setHistogramImage] =
    useState<string | null>(null);

  const [histogramVerification, setHistogramVerification] =
    useState<HistogramVerification | null>(null);

  const [colorModelImage, setColorModelImage] =
    useState<string | null>(null);

  const [pixelCMYK, setPixelCMYK] =
    useState<PixelCMYKResult | null>(null);

  const [pipelineResult, setPipelineResult] =
    useState<PipelineResult | null>(null);

  const [dctResult, setDctResult] = useState<DCTResult | null>(null);
  const [dctThreshold, setDctThreshold] = useState('10');

  const [waveletResult, setWaveletResult] =
    useState<WaveletResult | null>(null);

  const [rgbRed, setRgbRed] = useState('255');
  const [rgbGreen, setRgbGreen] = useState('0');
  const [rgbBlue, setRgbBlue] = useState('0');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('dejo-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!originalImage) {
      setOriginalDimensions(null);
      return;
    }

    let cancelled = false;
    const image = new Image();

    image.onload = () => {
      if (cancelled) return;

      const dimensions = {
        width: image.naturalWidth,
        height: image.naturalHeight,
      };

      setOriginalDimensions(dimensions);
      setWidth(String(dimensions.width));
      setHeight(String(dimensions.height));
    };

    image.onerror = () => {
      if (!cancelled) {
        setOriginalDimensions(null);
      }
    };

    image.src = originalImage;

    return () => {
      cancelled = true;
    };
  }, [originalImage]);

  useEffect(() => {
    const urls = generatedUrlsRef.current;

    return () => {
      urls.forEach((url) => {
        URL.revokeObjectURL(url);
      });

      urls.clear();
    };
  }, []);

  const currentSection = imageSections.find(
    (section) => section.id === activeSection
  );

  const currentTool = currentSection?.tools.find(
    (tool) => tool.id === activeTool
  );

  const isPipeline =
    activeSection === '06' && activeTool === 'reconstruct';

  const isSection06ImageTool =
    activeSection === '06' &&
    (activeTool === 'cmy' ||
      activeTool === 'cmy_split' ||
      activeTool === 'cmy_merge' ||
      activeTool === 'cmyk_combined' ||
      activeTool === 'cmyk' ||
      activeTool === 'reconstruct');

  const canConvertPixelWithoutImage =
    activeSection === '06' && activeTool === 'pixel_cmyk';

  const comparisonImage =
    activeSection === '06'
      ? isPipeline
        ? pipelineResult?.reconstructed ?? null
        : colorModelImage
      : activeSection === '08'
        ? dctResult?.reconstructed ?? null
        : activeSection === '09'
          ? waveletResult?.reconstructed ??
            (activeTool === 'wavelet_haar'
              ? waveletResult?.approximation ?? null
              : null)
          : processedImage;

  const previewImage =
    activeSection === '05'
      ? originalImage
      : activeSection === '06'
        ? (activeTool === 'cmy' ||
          activeTool === 'cmy_split' ||
          activeTool === 'cmy_merge' ||
          activeTool === 'cmyk_combined' ||
          activeTool === 'cmyk')
          ? colorModelImage ?? originalImage
          : originalImage
        : processedImage;

  function rememberGeneratedUrl(url: string) {
    if (url.startsWith('blob:')) {
      generatedUrlsRef.current.add(url);
    }
  }

  function clearHistogram() {
    setHistogramImage(null);
    setHistogramVerification(null);
  }

  function clearColorModels() {
    setColorModelImage(null);
    setPixelCMYK(null);
    setPipelineResult(null);
  }

  function clearResults() {
    setAnalysisNote('');
    setGalleryMessage('');
    setGalleryResultOperation('');
    setProperties(null);
    setPixelInfo(null);

    clearHistogram();
    clearColorModels();

    setDctResult(null);
    setWaveletResult(null);

    setError('');
  }

  function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image.');
      event.target.value = '';
      return;
    }

    imageVersionRef.current += 1;
    const imageVersion = imageVersionRef.current;

    const reader = new FileReader();

    reader.onload = () => {
      if (imageVersion !== imageVersionRef.current) return;
      if (typeof reader.result !== 'string') return;

      setMask(null);
      setOriginalImage(reader.result);
      setProcessedImage(reader.result);
      setFileName(file.name);

      setViewMode('editor');
      setThreshold('127');
      setPixelX('0');
      setPixelY('0');

      clearResults();

      sessionStorage.setItem(
        'dejo-selected-image',
        reader.result
      );
    };

    reader.onerror = () => {
      if (imageVersion === imageVersionRef.current) {
        setError('Could not open this image.');
      }
    };

    reader.readAsDataURL(file);
    event.target.value = '';
  }

  async function handleApply() {
    if (
      (!originalImage && !canConvertPixelWithoutImage) ||
      !currentTool?.available ||
      processingRef.current
    ) {
      return;
    }

    const selectedWidth = Number(width);
    const selectedHeight = Number(height);
    const selectedThreshold = Number(threshold);
    const selectedX = Number(pixelX);
    const selectedY = Number(pixelY);

    if (activeSection === '04' && activeTool === 'resize') {
      if (
        width.trim() === '' ||
        height.trim() === '' ||
        !Number.isInteger(selectedWidth) ||
        !Number.isInteger(selectedHeight) ||
        selectedWidth < 1 ||
        selectedHeight < 1 ||
        selectedWidth > 10000 ||
        selectedHeight > 10000 ||
        selectedWidth * selectedHeight > 25000000
      ) {
        setError(
          'Enter valid dimensions (1-10000 px, maximum 25 million pixels).'
        );
        return;
      }
    }

    if (activeSection === '04' && activeTool === 'binary') {
      if (
        threshold.trim() === '' ||
        !Number.isInteger(selectedThreshold) ||
        selectedThreshold < 0 ||
        selectedThreshold > 255
      ) {
        setError('Threshold must be between 0 and 255.');
        return;
      }
    }

    if (activeSection === '04' && activeTool === 'pixel') {
      if (
        pixelX.trim() === '' ||
        pixelY.trim() === '' ||
        !Number.isInteger(selectedX) ||
        !Number.isInteger(selectedY) ||
        selectedX < 0 ||
        selectedY < 0 ||
        !originalDimensions ||
        selectedX >= originalDimensions.width ||
        selectedY >= originalDimensions.height
      ) {
        setError('Enter valid pixel coordinates.');
        return;
      }
    }

    if (activeSection === '06' && activeTool === 'pixel_cmyk') {
      const inputs = [rgbRed, rgbGreen, rgbBlue];

      const invalid = inputs.some((value) => {
        const number = Number(value);

        return (
          value.trim() === '' ||
          !Number.isInteger(number) ||
          number < 0 ||
          number > 255
        );
      });

      if (invalid) {
        setError(
          'RGB values must be whole numbers between 0 and 255.'
        );
        return;
      }
    }

    processingRef.current = true;
    setProcessing(true);
    clearResults();

    const imageVersion = imageVersionRef.current;

    try {
      // SECTION 06: SINGLE-PIXEL CONVERSION
      if (activeSection === '06' && activeTool === 'pixel_cmyk') {
        const result = await convertPixelToCMYK(
          Number(rgbRed),
          Number(rgbGreen),
          Number(rgbBlue)
        );

        if (imageVersion === imageVersionRef.current) {
          setPixelCMYK(result);
        }

        return;
      }

      if (!originalImage) {
        throw new Error('Please upload an image first.');
      }

      const response = await fetch(originalImage);

      if (!response.ok) {
        throw new Error('Could not read the original image.');
      }

      const imageBlob = await response.blob();

      // SECTION 05: HISTOGRAMS
      if (activeSection === '05') {
        if (activeTool === 'verify') {
          const result = await verifyHistogramPixels(imageBlob);

          if (imageVersion === imageVersionRef.current) {
            setHistogramVerification(result);
          }

          return;
        }

        const result = activeTool === 'hist_complete' ? await completeHistogram(imageBlob) : activeTool === 'hist_interactive' ? await generateInteractiveMask(imageBlob, mask ?? (() => { throw new Error('Select a region first.'); })()) : await generateHistogram(imageBlob, activeTool as HistogramOperation);

        if (imageVersion !== imageVersionRef.current) {
          URL.revokeObjectURL(result);
          return;
        }

        rememberGeneratedUrl(result);
        setHistogramImage(result);
        setGalleryResultOperation(currentTool?.name ?? activeTool);

        return;
      }

      // SECTION 06: RGB RECONSTRUCTION PIPELINE
      if (isPipeline) {
        // These are the existing instructor-based operations.
        // No new image-processing algorithm is introduced.

        const [cmykResponse, reconstructionResponse] =
          await Promise.allSettled([
            processColorModel(imageBlob, 'cmyk'),
            processColorModel(imageBlob, 'reconstruct'),
          ]);

        // Both requests must succeed before showing the pipeline.
        if (
          cmykResponse.status === 'rejected' ||
          reconstructionResponse.status === 'rejected'
        ) {
          if (cmykResponse.status === 'fulfilled') {
            URL.revokeObjectURL(cmykResponse.value);
          }

          if (reconstructionResponse.status === 'fulfilled') {
            URL.revokeObjectURL(reconstructionResponse.value);
          }

          const reason =
            cmykResponse.status === 'rejected'
              ? cmykResponse.reason
              : reconstructionResponse.status === 'rejected'
                ? reconstructionResponse.reason
                : null;

          throw reason instanceof Error
            ? reason
            : new Error('Could not generate the reconstruction pipeline.');
        }

        const cmykUrl = cmykResponse.value;
        const reconstructedUrl = reconstructionResponse.value;

        if (imageVersion !== imageVersionRef.current) {
          URL.revokeObjectURL(cmykUrl);
          URL.revokeObjectURL(reconstructedUrl);
          return;
        }

        rememberGeneratedUrl(cmykUrl);
        rememberGeneratedUrl(reconstructedUrl);

        setGalleryResultOperation('RGB Reconstruction');
        setPipelineResult({
          cmyk: cmykUrl,
          reconstructed: reconstructedUrl,
        });

        return;
      }

      // SECTION 06: CMY / CMYK
      if (activeSection === '06' && activeTool === 'color_accuracy') {
        const note = await reconstructionAccuracy(imageBlob);
        if (imageVersion === imageVersionRef.current) setAnalysisNote(note);
        return;
      }
      if (activeSection === '06') {
        const result = activeTool === 'color_complete' ? await completeColor(imageBlob) : await processColorModel(
          imageBlob,
          activeTool as ColorModelOperation
        );

        if (imageVersion !== imageVersionRef.current) {
          URL.revokeObjectURL(result);
          return;
        }

        rememberGeneratedUrl(result);
        setColorModelImage(result);
        setGalleryResultOperation(currentTool?.name ?? activeTool);

        return;
      }

      // SECTION 07: IMAGE QUANTIZATION
      if (activeSection === '07') {
        if (activeTool === 'quantize_info') {
          const note = await quantizationInfo(imageBlob);
          if (imageVersion === imageVersionRef.current) setAnalysisNote(note);
          return;
        }
        if (activeTool === 'quantize_all') {
          const result = await completeQuantization(imageBlob);
          if (imageVersion !== imageVersionRef.current) { URL.revokeObjectURL(result); return; }
          rememberGeneratedUrl(result); setProcessedImage(result); setGalleryResultOperation(currentTool?.name ?? activeTool); return;
        }
        const bits = Number(activeTool.replace('quantize_', ''));
        if (![1, 2, 3, 4, 5].includes(bits)) {
          throw new Error('Unsupported quantization tool.');
        }
        const result = await processQuantization(imageBlob, bits);
        if (imageVersion !== imageVersionRef.current) {
          URL.revokeObjectURL(result);
          return;
        }
        rememberGeneratedUrl(result);
        setProcessedImage(result);
        setGalleryResultOperation(currentTool?.name ?? activeTool);
        return;
      }

      // SECTION 08: DCT / IDCT
      if (activeSection === '08') {
        const selectedDCTThreshold = Number(dctThreshold);

        if (
          dctThreshold.trim() === '' ||
          !Number.isFinite(selectedDCTThreshold) ||
          selectedDCTThreshold < 0
        ) {
          throw new Error('DCT threshold must be a non-negative number.');
        }

        const result = await processDCT(
          imageBlob,
          selectedDCTThreshold
        );

        if (imageVersion !== imageVersionRef.current) return;

        setDctResult(result);
        setGalleryResultOperation(currentTool?.name ?? 'DCT / IDCT');

        return;
      }

      // SECTION 09: WAVELET
      if (activeSection === '09') {
        let result: WaveletResult;

        switch (activeTool) {
          case 'wavelet_dwt':
            result = await processWaveletDWT(imageBlob);
            break;

          case 'wavelet_multilevel':
            result = await processWaveletMultilevel(imageBlob);
            break;

          case 'wavelet_haar':
            result = await processWaveletHaar(imageBlob);
            break;

          default:
            throw new Error('Unsupported Wavelet operation.');
        }

        if (imageVersion !== imageVersionRef.current) return;

        setWaveletResult(result);
        setGalleryResultOperation(currentTool?.name ?? activeTool);

        return;
      }

      // SECTION 04: DIGITAL IMAGES
      if (activeSection !== '04') {
        throw new Error('This section is not available yet.');
      }

      if (activeTool === 'properties') {
        const result = await getImageProperties(imageBlob);

        if (imageVersion === imageVersionRef.current) {
          setProperties(result);
        }

        return;
      }

      if (activeTool === 'pixel') {
        const result = await getPixelInformation(
          imageBlob,
          selectedX,
          selectedY
        );

        if (imageVersion === imageVersionRef.current) {
          setPixelInfo(result);
        }

        return;
      }

      let result: string;

      switch (activeTool) {
        case 'grayscale':
          result = await processGrayscale(imageBlob);
          break;

        case 'binary':
          result = await processBinary(
            imageBlob,
            selectedThreshold
          );
          break;

        case 'resize':
          result = await processResize(
            imageBlob,
            selectedWidth,
            selectedHeight
          );
          break;

        case 'rotate':
          result = await processRotate(
            imageBlob,
            rotation
          );
          break;

        case 'display':
          result = await processDisplay(imageBlob);
          break;

        default:
          throw new Error('This tool is not available yet.');
      }

      if (imageVersion !== imageVersionRef.current) {
        URL.revokeObjectURL(result);
        return;
      }

      rememberGeneratedUrl(result);
      setProcessedImage(result);
      setGalleryResultOperation(currentTool?.name ?? activeTool);
    } catch (caughtError) {
      if (imageVersion === imageVersionRef.current) {
        setError(
          caughtError instanceof Error
            ? caughtError.message
            : 'Image processing failed.'
        );
      }
    } finally {
      processingRef.current = false;
      setProcessing(false);
    }
  }

  function handleReset() {
    imageVersionRef.current += 1;

    setProcessedImage(originalImage);
    setViewMode('editor');

    clearResults();
  }

  function handleRemoveImage() {
    imageVersionRef.current += 1;

    setMask(null);
    setOriginalImage(null);
    setProcessedImage(null);
    setOriginalDimensions(null);

    setFileName('image');
    setViewMode('editor');

    setWidth('300');
    setHeight('300');
    setThreshold('127');

    setPixelX('0');
    setPixelY('0');

    clearResults();

    sessionStorage.removeItem('dejo-selected-image');

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  const galleryProcessedImage =
    activeSection === '05'
      ? histogramImage
      : activeSection === '06'
        ? (isPipeline ? pipelineResult?.reconstructed : colorModelImage)
        : activeSection === '08'
          ? dctResult?.reconstructed
          : activeSection === '09'
            ? waveletResult?.reconstructed ??
              (activeTool === 'wavelet_haar'
                ? waveletResult?.approximation
                : null)
            : galleryResultOperation
              ? processedImage
              : null;

  async function handleSaveToGallery() {
    if (!originalImage || !galleryProcessedImage || !galleryResultOperation || savingGallery) return;
    if (!token || !user) {
      setGalleryMessage('Please sign in to save images to My Gallery.');
      return;
    }
    setSavingGallery(true);
    setGalleryMessage('');
    try {
      await saveGalleryItem(
        token,
        fileName.replace(/\.[^.]+$/, '') || 'Untitled image',
        `${currentSection?.name ?? 'Section'} / ${galleryResultOperation}`,
        originalImage,
        galleryProcessedImage,
      );
      setGalleryMessage('Saved successfully! Open My Gallery to view Before / After.');
    } catch (caught) {
      setGalleryMessage(caught instanceof Error ? caught.message : 'Could not save the image.');
    } finally {
      setSavingGallery(false);
    }
  }

  function handleDownload() {
    const downloadImage =
      activeSection === '05'
        ? histogramImage
        : activeSection === '06'
          ? (isPipeline
              ? pipelineResult?.reconstructed ?? null
              : colorModelImage)
          : activeSection === '08'
            ? dctResult?.reconstructed ?? null
            : activeSection === '09'
              ? waveletResult?.reconstructed ??
                (activeTool === 'wavelet_haar'
                  ? waveletResult?.approximation ?? null
                  : null)
              : processedImage;

    if (!downloadImage) return;

    const link = document.createElement('a');
    link.href = downloadImage;

    const baseName = fileName.replace(/\.[^.]+$/, '');

    if (activeSection === '05') {
      link.download =
        `dejo-${baseName}-${activeTool}-histogram.png`;
    } else if (activeSection === '08') {
      link.download = `dejo-${baseName}-dct-reconstructed.png`;
    } else if (activeSection === '09') {
      link.download = `dejo-${baseName}-${activeTool}-result.png`;
    } else if (isPipeline) {
      link.download =
        `dejo-${baseName}-reconstructed-rgb.png`;
    } else if (activeSection === '06') {
      link.download =
        `dejo-${baseName}-${activeTool}.png`;
    } else {
      link.download = `dejo-${baseName}.png`;
    }

    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function handleSelectSection(sectionId: string) {
    const section = imageSections.find(
      (item) => item.id === sectionId
    );

    imageVersionRef.current += 1;

    setMask(null);
    setActiveSection(sectionId);
    setProcessedImage(originalImage);
    setActiveTool(section?.tools[0]?.id ?? '');

    setViewMode('editor');
    clearResults();
  }

  function handleSelectTool(toolId: string) {
    imageVersionRef.current += 1;

    setMask(null);
    setActiveTool(toolId);
    setProcessedImage(originalImage);
    setSectionsOpen(false);

    setViewMode('editor');
    clearResults();
  }

  function toggleTheme() {
    setTheme((current) =>
      current === 'light' ? 'dark' : 'light'
    );
  }

  const canDownload =
    activeSection === '05'
      ? Boolean(histogramImage)
      : activeSection === '06'
        ? isPipeline
          ? Boolean(pipelineResult?.reconstructed)
          : Boolean(colorModelImage)
        : activeSection === '08'
          ? Boolean(dctResult?.reconstructed)
          : activeSection === '09'
            ? Boolean(
                waveletResult?.reconstructed ??
                (activeTool === 'wavelet_haar'
                  ? waveletResult?.approximation
                  : null)
              )
            : Boolean(processedImage);

  return (
    <main className="dejo-editor">
      {/* HEADER */}

      <header className="studio-header">
        <div className="studio-header-left">
          <Link to="/" className="studio-logo">
            Dejo
          </Link>

          <span className="studio-header-divider" />

          <button
            type="button"
            className={`studio-menu-button ${
              sectionsOpen ? 'is-active' : ''
            }`}
            onClick={() => setSectionsOpen((open) => !open)}
            aria-expanded={sectionsOpen}
            aria-controls="studio-sections-panel"
          >
            <span aria-hidden="true">&#9776;</span>
            <span>Sections</span>
          </button>

          <span className="studio-header-title">
            Image Editor
          </span>
        </div>

        <div className="studio-header-actions">
          <button
            type="button"
            className="studio-header-button studio-open-button"
            onClick={() => fileInputRef.current?.click()}
          >
            Open Image
          </button>

          <button
            type="button"
            className="studio-header-button"
            onClick={() => void handleSaveToGallery()}
            disabled={!originalImage || !galleryProcessedImage || !galleryResultOperation || savingGallery}
            title={!user ? 'Sign in to save to My Gallery' : 'Save both original and processed images'}
          >
            {savingGallery ? 'Saving...' : 'Save to My Gallery'}
          </button>

          <button
            type="button"
            className="studio-header-button"
            onClick={handleDownload}
            disabled={!canDownload}
          >
            Download
          </button>

          <button
            type="button"
            className="studio-icon-button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '\u263E' : '\u2600'}
          </button>

          <Link to="/" className="studio-exit-button">
            Exit
          </Link>
        </div>
      </header>

      {/* SECTIONS BACKDROP */}

      {sectionsOpen && (
        <button
          type="button"
          className="studio-panel-backdrop"
          aria-label="Close sections"
          onClick={() => setSectionsOpen(false)}
        />
      )}

      {/* SECTIONS PANEL */}

      <aside
        id="studio-sections-panel"
        className={`studio-sections-panel ${
          sectionsOpen ? 'is-open' : ''
        }`}
        aria-label="Image processing sections"
        aria-hidden={!sectionsOpen}
      >
        <div className="studio-panel-heading">
          <div>
            <span className="studio-overline">
              IMAGE TOOLS
            </span>

            <h2>Sections</h2>
          </div>

          <button
            type="button"
            className="studio-panel-close"
            onClick={() => setSectionsOpen(false)}
            aria-label="Close sections"
          >
            &times;
          </button>
        </div>

        <div className="studio-sections-list">
          {imageSections.map((section) => (
            <div
              key={section.id}
              className="studio-section-group"
            >
              <button
                type="button"
                className={`studio-section-item ${
                  activeSection === section.id
                    ? 'is-selected'
                    : ''
                }`}
                onClick={() => handleSelectSection(section.id)}
              >
                <span>{section.name}</span>

                <span aria-hidden="true">
                  {activeSection === section.id
                    ? '\u2304'
                    : '\u203A'}
                </span>
              </button>

              {activeSection === section.id && (
                <div className="studio-section-tools">
                  {section.tools.length === 0 ? (
                    <p className="studio-coming-soon">
                      Tools will be added soon.
                    </p>
                  ) : (
                    section.tools.map((tool) => (
                      <button
                        key={tool.id}
                        type="button"
                        className={`studio-tool-item ${
                          activeTool === tool.id
                            ? 'is-selected'
                            : ''
                        }`}
                        onClick={() => handleSelectTool(tool.id)}
                      >
                        {tool.name}

                        {!tool.available && (
                          <span className="studio-tool-pending">
                            Soon
                          </span>
                        )}
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* BEFORE / AFTER VIEW */}

      {viewMode === 'comparison' ? (
        <section className="studio-compare-page">
          <div className="studio-compare-heading">
            <div>
              <span className="studio-overline">
                IMAGE COMPARISON
              </span>

              <h1>Before &amp; After</h1>

              <p>
                Compare the original image with your result.
              </p>
            </div>

            <button
              type="button"
              className="studio-secondary-button"
              onClick={() => setViewMode('editor')}
            >
              Back to Editor
            </button>
          </div>

          {originalImage && comparisonImage && (
            <BeforeAfter
              originalImage={originalImage}
              processedImage={comparisonImage}
            />
          )}
        </section>
      ) : (
        <section className="studio-body">
          {/* WORKSPACE TITLE */}

          <div className="studio-workspace-heading">
            <div>
              <span className="studio-overline">
                {currentSection?.name ?? 'IMAGE EDITOR'}
              </span>

              <h1>
                {currentTool?.name ?? 'Image Workspace'}
              </h1>
            </div>
          </div>

          {/* MAIN IMAGE PREVIEW */}
          {/* Pipeline results replace the large preview. */}

          {!(isPipeline && pipelineResult) && (
            <div className="studio-image-stage">
              {previewImage && activeSection === '05' && activeTool === 'hist_interactive' ? (
                <div style={{position:'relative', display:'inline-block', maxWidth:'100%', touchAction:'none'}}>
                  <img src={previewImage} alt="Drag to select histogram region" className="studio-preview-image" style={{display:'block', width:'auto', height:'auto', maxWidth:'100%'}} draggable={false}
                    onPointerDown={e => { const r=e.currentTarget.getBoundingClientRect(); maskStart.current={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}; e.currentTarget.setPointerCapture(e.pointerId); setMask(null); }}
                    onPointerMove={e => { if (!maskStart.current || !originalDimensions) return; const r=e.currentTarget.getBoundingClientRect(); const clamp=(v:number)=>Math.max(0,Math.min(1,v)); const a=maskStart.current; const b={x:clamp((e.clientX-r.left)/r.width),y:clamp((e.clientY-r.top)/r.height)}; const x=Math.floor(Math.min(a.x,b.x)*originalDimensions.width); const y=Math.floor(Math.min(a.y,b.y)*originalDimensions.height); const width=Math.ceil(Math.max(a.x,b.x)*originalDimensions.width)-x; const height=Math.ceil(Math.max(a.y,b.y)*originalDimensions.height)-y; setMask({x,y,width,height}); }}
                    onPointerUp={() => {maskStart.current=null;}} onPointerCancel={() => {maskStart.current=null;}} />
                  {mask && originalDimensions && <div style={{position:'absolute',pointerEvents:'none',border:'2px solid #496B9B',background:'rgba(73,107,155,.15)',left:`${100*mask.x/originalDimensions.width}%`,top:`${100*mask.y/originalDimensions.height}%`,width:`${100*mask.width/originalDimensions.width}%`,height:`${100*mask.height/originalDimensions.height}%`}} />}
                </div>
              ) : previewImage ? (
                <img
                  src={previewImage}
                  alt="Image preview"
                  className="studio-preview-image"
                />
              ) : (
                <div className="studio-empty-state">
                  <span
                    className="studio-empty-icon"
                    aria-hidden="true"
                  >
                    &#9633;
                  </span>

                  <h2>Your canvas is ready</h2>

                  <p>Open an image to start editing.</p>

                  <button
                    type="button"
                    className="studio-primary-button"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Choose Image
                  </button>
                </div>
              )}
            </div>
          )}

          {/* RGB RECONSTRUCTION PIPELINE */}

          {isPipeline && pipelineResult && originalImage && (
            <section
              className="studio-result-panel"
              aria-label="RGB Reconstruction Pipeline"
            >
              <span className="studio-overline">
                SECTION 06 — COLOR RECONSTRUCTION
              </span>

              <h2
                style={{
                  margin: '12px 0 8px',
                  fontSize: '25px',
                }}
              >
                RGB Reconstruction Pipeline
              </h2>

              <p
                className="studio-result-note"
                style={{ marginBottom: '25px' }}
              >
                Follow the complete color conversion process
                using the instructor&apos;s RGB to CMYK
                conversion and RGB reconstruction formulas.
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns:
                    'repeat(auto-fit, minmax(230px, 1fr))',
                  gap: '18px',
                  alignItems: 'stretch',
                }}
              >
                {/* STEP 01 */}

                <article style={pipelineCardStyle}>
                  <span style={pipelineLabelStyle}>
                    STEP 01 — INPUT
                  </span>

                  <h3 style={pipelineTitleStyle}>
                    Original RGB
                  </h3>

                  <img
                    src={originalImage}
                    alt="Step 1: Original RGB image"
                    style={pipelineImageStyle}
                  />

                  <p style={pipelineDescriptionStyle}>
                    The original image before conversion.
                    RGB uses Red, Green, and Blue channels.
                  </p>
                </article>

                {/* STEP 02 */}

                <article style={pipelineCardStyle}>
                  <span style={pipelineLabelStyle}>
                    STEP 02 — CONVERSION
                  </span>

                  <h3 style={pipelineTitleStyle}>
                    CMYK Channels
                  </h3>

                  <img
                    src={pipelineResult.cmyk}
                    alt="Step 2: Cyan, Magenta, Yellow, and Black ink separations"
                    style={pipelineImageStyle}
                  />

                  <p style={pipelineDescriptionStyle}>
                    The RGB image is converted to CMYK,
                    then separated into Cyan, Magenta,
                    Yellow, and Black ink channels.
                  </p>
                </article>

                {/* STEP 03 */}

                <article style={pipelineCardStyle}>
                  <span style={pipelineLabelStyle}>
                    STEP 03 — OUTPUT
                  </span>

                  <h3 style={pipelineTitleStyle}>
                    Reconstructed RGB
                  </h3>

                  <img
                    src={pipelineResult.reconstructed}
                    alt="Step 3: RGB image reconstructed from CMYK"
                    style={pipelineImageStyle}
                  />

                  <p style={pipelineDescriptionStyle}>
                    The RGB image is reconstructed from
                    CMYK using the instructor&apos;s formula.
                    It should closely match the original.
                  </p>
                </article>
              </div>

              {/* PROCESS SUMMARY */}

              <div
                style={{
                  marginTop: '22px',
                  padding: '17px 20px',
                  borderRadius: '12px',
                  background: 'rgba(73, 107, 155, 0.09)',
                  border: '1px solid rgba(73, 107, 155, 0.18)',
                  textAlign: 'center',
                }}
              >
                <strong
                  style={{
                    display: 'block',
                    fontSize: '14px',
                    letterSpacing: '0.4px',
                  }}
                >
                  RGB → CMYK → RGB
                </strong>

                <p
                  style={{
                    margin: '8px 0 0',
                    fontSize: '13px',
                    lineHeight: 1.7,
                  }}
                >
                  The final image is expected to look similar
                  to the original because reconstruction
                  restores the RGB values from CMYK.
                </p>
              </div>
            </section>
          )}

          {/* SECTION 07 SETTINGS */}
          {originalImage && activeSection === '07' && (
            <section className="studio-tool-settings">
              <div className="studio-settings-heading">
                <span className="studio-overline">IMAGE QUANTIZATION</span>
                <h3>{currentTool?.name}</h3>
                <p>{currentTool?.description}</p>
              </div>
              <p className="studio-settings-note">
                Uses NumPy linspace, digitize, and vectorize from Session 07.
                Click Apply to compare the original and quantized images.
              </p>
            </section>
          )}

          {/* SECTION 08 SETTINGS */}
          {originalImage && activeSection === '08' && (
            <section className="studio-tool-settings">
              <div className="studio-settings-heading">
                <span className="studio-overline">DISCRETE COSINE TRANSFORM</span>
                <h3>{currentTool?.name}</h3>
                <p>{currentTool?.description}</p>
              </div>

              <div className="studio-settings-content">
                <div className="studio-settings-fields">
                  <label>
                    DCT Threshold

                    <input
                      type="number"
                      min="0"
                      step="any"
                      value={dctThreshold}
                      onChange={(event) => setDctThreshold(event.target.value)}
                    />
                  </label>
                </div>

                <p className="studio-settings-note">
                  Uses 8×8 block-based DCT, coefficient thresholding,
                  and inverse DCT reconstruction. Default threshold: 10.
                </p>
              </div>
            </section>
          )}

          {/* SECTION 09 SETTINGS */}
          {originalImage && activeSection === '09' && (
            <section className="studio-tool-settings">
              <div className="studio-settings-heading">
                <span className="studio-overline">WAVELET TRANSFORM</span>
                <h3>{currentTool?.name}</h3>
                <p>{currentTool?.description}</p>
              </div>

              <p className="studio-settings-note">
                {activeTool === 'wavelet_haar'
                  ? 'Haar transform is applied to the uploaded image.'
                  : activeTool === 'wavelet_multilevel'
                    ? 'Three-level db5 wavelet decomposition and reconstruction.'
                    : 'Single-level db5 wavelet decomposition and reconstruction.'}
              </p>
            </section>
          )}

          {/* SECTION 04 SETTINGS */}

          {originalImage && activeSection === '04' && (
            <section className="studio-tool-settings">
              <div className="studio-settings-heading">
                <span className="studio-overline">
                  TOOL SETTINGS
                </span>

                <h3>{currentTool?.name}</h3>
                <p>{currentTool?.description}</p>
              </div>

              {activeTool === 'resize' && (
                <div className="studio-settings-content">
                  {originalDimensions && (
                    <p className="studio-original-size">
                      Original: {originalDimensions.width} ×{' '}
                      {originalDimensions.height} px
                    </p>
                  )}

                  <div className="studio-settings-fields">
                    <label>
                      Width (px)

                      <input
                        type="number"
                        min="1"
                        max="10000"
                        value={width}
                        onChange={(event) =>
                          setWidth(event.target.value)
                        }
                      />
                    </label>

                    <label>
                      Height (px)

                      <input
                        type="number"
                        min="1"
                        max="10000"
                        value={height}
                        onChange={(event) =>
                          setHeight(event.target.value)
                        }
                      />
                    </label>
                  </div>
                </div>
              )}

              {activeTool === 'binary' && (
                <div className="studio-settings-content">
                  <div className="studio-settings-fields">
                    <label>
                      Threshold (0-255)

                      <input
                        type="number"
                        min="0"
                        max="255"
                        value={threshold}
                        onChange={(event) =>
                          setThreshold(event.target.value)
                        }
                      />
                    </label>
                    <label className="studio-threshold-slider">
                      Adjust Threshold
                      <input
                        type="range"
                        min="0"
                        max="255"
                        step="1"
                        value={threshold.trim() === '' ? 127 : Math.min(255, Math.max(0, Number(threshold) || 0))}
                        onChange={(event) => setThreshold(event.target.value)}
                      />
                      <span className="studio-threshold-scale" aria-hidden="true">
                        <span>0</span>
                        <span>255</span>
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {activeTool === 'rotate' && (
                <div className="studio-settings-content">
                  <div className="studio-settings-fields">
                    <label>
                      Rotation

                      <select
                        value={rotation}
                        onChange={(event) =>
                          setRotation(
                            event.target.value as RotationDirection
                          )
                        }
                      >
                        <option value="clockwise">
                          90° Clockwise
                        </option>

                        <option value="180">
                          180°
                        </option>

                        <option value="counterclockwise">
                          90° Counterclockwise
                        </option>
                      </select>
                    </label>
                  </div>
                </div>
              )}

              {activeTool === 'pixel' && (
                <div className="studio-settings-content">
                  {originalDimensions && (
                    <p className="studio-original-size">
                      X: 0-{originalDimensions.width - 1}
                      {' · '}
                      Y: 0-{originalDimensions.height - 1}
                    </p>
                  )}

                  <div className="studio-settings-fields">
                    <label>
                      X Coordinate

                      <input
                        type="number"
                        min="0"
                        value={pixelX}
                        onChange={(event) =>
                          setPixelX(event.target.value)
                        }
                      />
                    </label>

                    <label>
                      Y Coordinate

                      <input
                        type="number"
                        min="0"
                        value={pixelY}
                        onChange={(event) =>
                          setPixelY(event.target.value)
                        }
                      />
                    </label>
                  </div>
                </div>
              )}

              {activeTool === 'grayscale' && (
                <p className="studio-settings-note">
                  No additional settings required.
                </p>
              )}

              {activeTool === 'properties' && (
                <p className="studio-settings-note">
                  Click Apply to inspect the original image.
                </p>
              )}

              {activeTool === 'display' && (
                <p className="studio-settings-note">
                  Click Apply to display the original image.
                </p>
              )}
            </section>
          )}

          {analysisNote && <section className="studio-result-panel"><h3>{currentTool?.name}</h3><pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{analysisNote}</pre></section>}
          {activeSection === '05' && activeTool === 'hist_interactive' && <p className="studio-settings-note">Drag over the image to select a region. {mask ? `${mask.width} × ${mask.height} pixels` : 'No region selected.'}</p>}
          {/* SECTION 05 SETTINGS */}

          {originalImage && activeSection === '05' && (
            <section className="studio-tool-settings">
              <div className="studio-settings-heading">
                <span className="studio-overline">
                  IMAGE HISTOGRAM
                </span>

                <h3>{currentTool?.name}</h3>
                <p>{currentTool?.description}</p>
              </div>

              <div className="studio-settings-content">
                <p className="studio-settings-note">
                  This tool analyzes pixel intensities
                  without changing the original image.
                  Click Apply to generate the result.
                </p>
              </div>
            </section>
          )}

          {/* SECTION 06 SETTINGS */}

          {activeSection === '06' &&
            (originalImage || canConvertPixelWithoutImage) && (
              <section className="studio-tool-settings">
                <div className="studio-settings-heading">
                  <span className="studio-overline">
                    COLOR MODELS
                  </span>

                  <h3>{currentTool?.name}</h3>
                  <p>{currentTool?.description}</p>
                </div>

                {activeTool === 'pixel_cmyk' ? (
                  <div className="studio-settings-content">
                    <div className="studio-settings-fields">
                      <label>Choose RGB color<input type="color" value={'#'+[rgbRed,rgbGreen,rgbBlue].map(v=>Math.max(0,Math.min(255,Math.round(Number(v)||0))).toString(16).padStart(2,'0')).join('')} onChange={e=>{const v=e.target.value;setRgbRed(String(parseInt(v.slice(1,3),16)));setRgbGreen(String(parseInt(v.slice(3,5),16)));setRgbBlue(String(parseInt(v.slice(5,7),16)));}} /></label>
                      <label>
                        Red (0–255)

                        <input
                          type="number"
                          min="0"
                          max="255"
                          value={rgbRed}
                          onChange={(event) =>
                            setRgbRed(event.target.value)
                          }
                        />
                      </label>

                      <label>
                        Green (0–255)

                        <input
                          type="number"
                          min="0"
                          max="255"
                          value={rgbGreen}
                          onChange={(event) =>
                            setRgbGreen(event.target.value)
                          }
                        />
                      </label>

                      <label>
                        Blue (0–255)

                        <input
                          type="number"
                          min="0"
                          max="255"
                          value={rgbBlue}
                          onChange={(event) =>
                            setRgbBlue(event.target.value)
                          }
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <p className="studio-settings-note">
                    {isPipeline
                      ? 'Click Apply to display all three stages: Original RGB, CMYK Channels, and Reconstructed RGB.'
                      : 'Click Apply to generate the color-model result using the Section 06 formulas.'}
                  </p>
                )}
              </section>
            )}

          {/* SECTION 08: DCT RESULTS */}
          {dctResult && activeSection === '08' && (
            <section className="studio-result-panel">
              <span className="studio-overline">SECTION 08 RESULT</span>
              <h3>DCT / IDCT Reconstruction</h3>

              <div className="studio-result-grid">
                <div>
                  <span>Image Width</span>
                  <strong>{dctResult.width} px</strong>
                </div>

                <div>
                  <span>Image Height</span>
                  <strong>{dctResult.height} px</strong>
                </div>

                <div>
                  <span>Zeros Before</span>
                  <strong>{dctResult.zerosBefore}</strong>
                </div>

                <div>
                  <span>Zeros After</span>
                  <strong>{dctResult.zerosAfter}</strong>
                </div>

                <div>
                  <span>Threshold</span>
                  <strong>{dctResult.threshold}</strong>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '18px',
                  marginTop: '22px',
                }}
              >
                {[
                  { title: 'Original Grayscale', src: dctResult.original },
                  { title: 'DCT Visualization (Log)', src: dctResult.dctVisualization },
                  { title: 'After IDCT', src: dctResult.reconstructed },
                ].map((item) => (
                  <article key={item.title} style={pipelineCardStyle}>
                    <h3 style={pipelineTitleStyle}>{item.title}</h3>
                    <img
                      src={item.src}
                      alt={item.title}
                      style={pipelineImageStyle}
                    />
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* SECTION 09: WAVELET RESULTS */}
          {waveletResult && activeSection === '09' && (
            <section className="studio-result-panel">
              <span className="studio-overline">SECTION 09 RESULT</span>

              <h3>{currentTool?.name}</h3>

              {waveletResult.original && (
                <article style={{ ...pipelineCardStyle, marginBottom: '18px' }}>
                  <h3 style={pipelineTitleStyle}>Original Grayscale</h3>
                  <img
                    src={waveletResult.original}
                    alt="Original grayscale"
                    style={pipelineImageStyle}
                  />
                </article>
              )}

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '18px',
                }}
              >
                {[
                  { title: 'Approximation (cA)', src: waveletResult.approximation },
                  { title: 'Horizontal (cH)', src: waveletResult.horizontal },
                  { title: 'Vertical (cV)', src: waveletResult.vertical },
                  { title: 'Diagonal (cD)', src: waveletResult.diagonal },
                ].map((item) => (
                  <article key={item.title} style={pipelineCardStyle}>
                    <h3 style={pipelineTitleStyle}>{item.title}</h3>
                    <img
                      src={item.src}
                      alt={item.title}
                      style={pipelineImageStyle}
                    />
                  </article>
                ))}
              </div>

              {waveletResult.reconstructed && (
                <article style={{ ...pipelineCardStyle, marginTop: '18px' }}>
                  <h3 style={pipelineTitleStyle}>Reconstructed Image</h3>
                  <img
                    src={waveletResult.reconstructed}
                    alt="Wavelet reconstructed"
                    style={pipelineImageStyle}
                  />
                </article>
              )}

              {activeTool === 'wavelet_haar' && (
                <p className="studio-result-note">
                  Haar Approximation (cA) is used as the output image for
                  comparison and saving. Haar coefficient bands are displayed above.
                </p>
              )}
            </section>
          )}

          {/* SECTION 06: CMY / CMYK RESULTS */}

          {colorModelImage &&
            activeSection === '06' &&
            !isPipeline && (
              <section className="studio-result-panel">
                <span className="studio-overline">
                  SECTION 06 RESULT
                </span>

                <h3>{currentTool?.name}</h3>

                <div
                  style={{
                    padding: '18px',
                    border: '1px solid #A9C4E8',
                    borderRadius: '10px',
                    background: '#FFFFFF',
                  }}
                >
                  <img
                    src={colorModelImage}
                    alt={`${currentTool?.name} result`}
                    style={{
                      display: 'block',
                      width: '100%',
                      maxHeight: '520px',
                      objectFit: 'contain',
                    }}
                  />
                </div>

                <p className="studio-result-note">
                  {activeTool === 'cmyk'
                    ? 'Four CMYK ink separations. Darker areas represent more ink.'
                    : activeTool === 'cmyk_combined'
                      ? 'Combined 4-channel CMYK preview (Preview Trap: displayed as RGBA where K acts as Alpha).'
                      : 'CMY negative generated using the instructor’s Section 06 formulas.'}
                </p>
              </section>
            )}

          {/* SECTION 06: SINGLE PIXEL RESULT */}

          {pixelCMYK &&
            activeSection === '06' &&
            activeTool === 'pixel_cmyk' && (
              <section className="studio-result-panel">
                <span className="studio-overline">
                  SECTION 06 RESULT
                </span>

                <h3>Single-Pixel RGB to CMYK</h3>

                <p className="studio-result-note">
                  RGB ({pixelCMYK.rgb.r},{' '}
                  {pixelCMYK.rgb.g},{' '}
                  {pixelCMYK.rgb.b})
                </p>

                <div className="studio-result-grid">
                  {(['c', 'm', 'y', 'k'] as const).map(
                    (channel) => (
                      <div key={channel}>
                        <span>
                          {(
                            {
                              c: 'Cyan',
                              m: 'Magenta',
                              y: 'Yellow',
                              k: 'Black',
                            } as const
                          )[channel]}
                        </span>

                        <strong>
                          {pixelCMYK.cmyk[channel].toFixed(4)}
                        </strong>
                      </div>
                    )
                  )}
                </div>
              </section>
            )}

          {/* SECTION 05: HISTOGRAM RESULT */}

          {histogramImage && activeSection === '05' && (
            <section className="studio-result-panel">
              <span className="studio-overline">
                SECTION 05 RESULT
              </span>

              <h3>{currentTool?.name}</h3>

              <div
                style={{
                  padding: '18px',
                  border: '1px solid #A9C4E8',
                  borderRadius: '10px',
                  background: '#FFFFFF',
                }}
              >
                <img
                  src={histogramImage}
                  alt={`${currentTool?.name} result`}
                  style={{
                    display: 'block',
                    width: '100%',
                    maxHeight: '520px',
                    objectFit: 'contain',
                  }}
                />
              </div>

              <p className="studio-result-note">
                Histogram generated from the original image
                using the Section 05 algorithms.
              </p>
            </section>
          )}

          {/* SECTION 05: PIXEL COUNT VERIFICATION */}

          {histogramVerification && activeSection === '05' && (
            <section className="studio-result-panel">
              <span className="studio-overline">
                SECTION 05 VERIFICATION
              </span>

              <h3>Histogram Pixel Count</h3>

              <div className="studio-result-grid">
                <div>
                  <span>Histogram Pixels</span>

                  <strong>
                    {histogramVerification.histogram_pixels}
                  </strong>
                </div>

                <div>
                  <span>Image Pixels</span>

                  <strong>
                    {histogramVerification.image_pixels}
                  </strong>
                </div>

                <div>
                  <span>Verification</span>

                  <strong>
                    {histogramVerification.match
                      ? 'MATCH'
                      : 'NOT MATCHED'}
                  </strong>
                </div>
              </div>

              <p className="studio-result-note">
                The sum of histogram frequencies should
                equal image height multiplied by image width.
              </p>
            </section>
          )}

          {/* SECTION 04: IMAGE PROPERTIES */}

          {properties &&
            activeTool === 'properties' &&
            activeSection === '04' && (
              <section className="studio-result-panel">
                <span className="studio-overline">
                  IMAGE INFORMATION
                </span>

                <h3>Image Properties</h3>

                <div className="studio-result-grid">
                  <div>
                    <span>Shape</span>

                    <strong>
                      ({properties.shape.join(', ')})
                    </strong>
                  </div>

                  <div>
                    <span>Width</span>
                    <strong>{properties.width} px</strong>
                  </div>

                  <div>
                    <span>Height</span>
                    <strong>{properties.height} px</strong>
                  </div>

                  <div>
                    <span>Channels</span>
                    <strong>{properties.channels}</strong>
                  </div>

                  <div>
                    <span>Data Type</span>
                    <strong>{properties.dtype}</strong>
                  </div>

                  <div>
                    <span>Total Values</span>
                    <strong>{properties.size}</strong>
                  </div>
                </div>

                <p className="studio-result-note">
                  First pixel (0, 0):{' '}
                  {properties.first_pixel.blue !== undefined
                    ? `B: ${properties.first_pixel.blue}, G: ${properties.first_pixel.green}, R: ${properties.first_pixel.red}`
                    : `Value: ${properties.first_pixel.value}`}
                </p>
              </section>
            )}

          {/* SECTION 04: PIXEL INFORMATION */}

          {pixelInfo &&
            activeTool === 'pixel' &&
            activeSection === '04' && (
              <section className="studio-result-panel">
                <span className="studio-overline">
                  PIXEL INFORMATION
                </span>

                <h3>
                  Pixel ({pixelInfo.x}, {pixelInfo.y})
                </h3>

                <div className="studio-result-grid">
                  {pixelInfo.blue !== undefined ? (
                    <>
                      <div>
                        <span>Blue</span>
                        <strong>{pixelInfo.blue}</strong>
                      </div>

                      <div>
                        <span>Green</span>
                        <strong>{pixelInfo.green}</strong>
                      </div>

                      <div>
                        <span>Red</span>
                        <strong>{pixelInfo.red}</strong>
                      </div>
                    </>
                  ) : (
                    <div>
                      <span>Pixel Value</span>
                      <strong>{pixelInfo.value}</strong>
                    </div>
                  )}
                </div>
              </section>
            )}

          {/* BOTTOM TOOLBAR */}

          <div className="studio-bottom-bar">
            <div className="studio-selected-tool">
              <span className="studio-overline">
                SELECTED TOOL
              </span>

              <strong>
                {currentSection?.name} /{' '}
                {currentTool?.name ?? 'No tool selected'}
              </strong>

              <p>
                {currentTool?.description ??
                  'Open Sections to choose an image tool.'}
              </p>
            </div>

            <div className="studio-bottom-actions">
              <button
                type="button"
                className="studio-secondary-button"
                onClick={handleReset}
                disabled={!originalImage}
              >
                Reset
              </button>

              <button
                type="button"
                className="studio-secondary-button"
                onClick={handleRemoveImage}
                disabled={!originalImage}
              >
                Remove Image
              </button>

              {((activeSection === '04' ||
                activeSection === '07' ||
                activeSection === '08' ||
                activeSection === '09' ||
                isSection06ImageTool) && Boolean(galleryResultOperation)) && (
                <button
                  type="button"
                  className="studio-secondary-button"
                  onClick={() => setViewMode('comparison')}
                  disabled={
                    !originalImage || !comparisonImage
                  }
                >
                  Before / After
                </button>
              )}

              <button
                type="button"
                className="studio-primary-button"
                onClick={handleApply}
                disabled={
                  (!originalImage &&
                    !canConvertPixelWithoutImage) ||
                  !currentTool?.available ||
                  processing
                }
              >
                {processing
                  ? 'Processing...'
                  : `Apply ${currentTool?.name ?? 'Tool'}`}
              </button>
            </div>
          </div>

          {galleryMessage && (
            <p className="studio-error" role="status">{galleryMessage}</p>
          )}

          {error && (
            <p className="studio-error" role="alert">
              {error}
            </p>
          )}
        </section>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleUpload}
      />
    </main>
  );
}

export default Editor;