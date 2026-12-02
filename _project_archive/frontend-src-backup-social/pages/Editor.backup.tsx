import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import BeforeAfter from '../components/BeforeAfter';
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
  verifyHistogramPixels,
  type HistogramOperation,
  type HistogramVerification,
} from '../services/histogramApi';
import { processColorModel, convertPixelToCMYK, type ColorModelOperation, type PixelCMYKResult } from '../services/colorModelsApi';

import '../styles/editor.css';
type ViewMode = 'editor' | 'comparison';
type Theme = 'light' | 'dark';
type Dimensions = {
  width: number;
  height: number;
};
function getInitialTheme(): Theme {
  return localStorage.getItem('dejo-theme') === 'dark'
    ? 'dark'
    : 'light';
}
function Editor() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const processingRef = useRef(false);
  const imageVersionRef = useRef(0);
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

  const [colorModelImage, setColorModelImage] = useState<string | null>(null);
  const [pixelCMYK, setPixelCMYK] = useState<PixelCMYKResult | null>(null);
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
  const currentSection = imageSections.find(
    (section) => section.id === activeSection
  );
  const currentTool = currentSection?.tools.find(
    (tool) => tool.id === activeTool
  );
  function clearHistogram() {
    setHistogramImage((current) => {
      if (current) {
        URL.revokeObjectURL(current);
      }
      return null;
    });
    setHistogramVerification(null);
  }
  function clearColorModels() {
    setColorModelImage(current => {
      if (current) URL.revokeObjectURL(current);
      return null;
    });
    setPixelCMYK(null);
  }

  function clearResults() {
    setProperties(null);
    setPixelInfo(null);
    clearHistogram();
    clearColorModels();
    setError('');
  }
  function handleUpload(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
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
      (!originalImage && !(activeSection === '06' && activeTool === 'pixel_cmyk')) ||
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
      if (inputs.some(value => value.trim() === '' || !Number.isInteger(Number(value)) || Number(value) < 0 || Number(value) > 255)) {
        setError('RGB values must be whole numbers between 0 and 255.');
        return;
      }
    }

    processingRef.current = true;
    setProcessing(true);
    clearResults();
    const imageVersion = imageVersionRef.current;
    try {
        const imageBlob = originalImage ? await (await fetch(originalImage)).blob() : new Blob();
      if (activeSection === '05') {
        if (activeTool === 'verify') {
          const result = await verifyHistogramPixels(imageBlob);
          if (imageVersion === imageVersionRef.current) {
            setHistogramVerification(result);
          }
          return;
        }
        const result = await generateHistogram(
          imageBlob,
          activeTool as HistogramOperation
        );
        if (imageVersion !== imageVersionRef.current) {
          URL.revokeObjectURL(result);
          return;
        }
        setHistogramImage(result);
        return;
      }
      if (activeSection === '06') {
        if (activeTool === 'pixel_cmyk') {
          const result = await convertPixelToCMYK(Number(rgbRed), Number(rgbGreen), Number(rgbBlue));
          if (imageVersion === imageVersionRef.current) setPixelCMYK(result);
          return;
        }
        const result = await processColorModel(imageBlob, activeTool as ColorModelOperation);
        if (imageVersion !== imageVersionRef.current) {
          URL.revokeObjectURL(result);
          return;
        }
        setColorModelImage(result);
        if (activeTool === 'cmy' || activeTool === 'reconstruct') setProcessedImage(result);
        return;
      }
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
      setProcessedImage(result);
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
    clearResults();
  }
  function handleRemoveImage() {
    imageVersionRef.current += 1;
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
  function handleDownload() {
    const downloadImage =
      activeSection === '05' ? histogramImage :
      activeSection === '06' ? colorModelImage : processedImage;
    if (!downloadImage) return;
    const link = document.createElement('a');
    link.href = downloadImage;
    const baseName = fileName.replace(/\\.[^.]+$/, '');
    link.download =
      activeSection === '05' && histogramImage
        ? `dejo-${baseName}-${activeTool}-histogram.png`
        : activeSection === '06' ? `dejo-${baseName}-${activeTool}.png` : `dejo-${baseName}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
  function handleSelectSection(sectionId: string) {
    const section = imageSections.find(
      (item) => item.id === sectionId
    );
    imageVersionRef.current += 1;
    setActiveSection(sectionId);
    setActiveTool(section?.tools[0]?.id ?? '');
    setViewMode('editor');
    clearResults();
  }
  function handleSelectTool(toolId: string) {
    imageVersionRef.current += 1;
    setActiveTool(toolId);
    setSectionsOpen(false);
    clearResults();
  }
  function toggleTheme() {
    setTheme((current) =>
      current === 'light' ? 'dark' : 'light'
    );
  }
  return (
    <main className="dejo-editor">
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
            onClick={() =>
              setSectionsOpen((open) => !open)
            }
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
            onClick={handleDownload}
            disabled={
              activeSection === '05' ? !histogramImage :
              activeSection === '06' ? !colorModelImage : !processedImage
            }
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
      {sectionsOpen && (
        <button
          type="button"
          className="studio-panel-backdrop"
          aria-label="Close sections"
          onClick={() => setSectionsOpen(false)}
        />
      )}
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
                onClick={() =>
                  handleSelectSection(section.id)
                }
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
                        onClick={() =>
                          handleSelectTool(tool.id)
                        }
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
          {originalImage && processedImage && (
            <BeforeAfter
              originalImage={originalImage}
              processedImage={processedImage}
            />
          )}
        </section>
      ) : (
        <section className="studio-body">
          <div className="studio-workspace-heading">
            <div>
              <span className="studio-overline">
                {currentSection?.name ?? 'IMAGE EDITOR'}
              </span>
              <h1>
                {currentTool?.name ?? 'Image Workspace'}
              </h1>
            </div>
            <span className="studio-file-name">
              {originalImage
                ? fileName
                : 'No image selected'}
            </span>
          </div>
          <div className="studio-image-stage">
            {(activeSection === '05' || (activeSection === '06' && (activeTool === 'cmyk' || activeTool === 'pixel_cmyk'))) && originalImage ? (
              <img
                src={originalImage}
                alt="Original image for histogram analysis"
                className="studio-preview-image"
              />
            ) : processedImage ? (
              <img
                src={processedImage}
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
                  This tool analyzes pixel intensities without
                  changing the original image. Click Apply to
                  generate the result.
                </p>
              </div>
            </section>
          )}
          {activeSection === '06' && (originalImage || activeTool === 'pixel_cmyk') && (
            <section className="studio-tool-settings">
              <div className="studio-settings-heading">
                <span className="studio-overline">COLOR MODELS</span>
                <h3>{currentTool?.name}</h3>
                <p>{currentTool?.description}</p>
              </div>
              {activeTool === 'pixel_cmyk' ? (
                <div className="studio-settings-content">
                  <div className="studio-settings-fields">
                    <label>Red (0–255)<input type="number" min="0" max="255" value={rgbRed} onChange={event => setRgbRed(event.target.value)} /></label>
                    <label>Green (0–255)<input type="number" min="0" max="255" value={rgbGreen} onChange={event => setRgbGreen(event.target.value)} /></label>
                    <label>Blue (0–255)<input type="number" min="0" max="255" value={rgbBlue} onChange={event => setRgbBlue(event.target.value)} /></label>
                  </div>
                </div>
              ) : (
                <p className="studio-settings-note">Click Apply to generate the color-model result using the Section 06 formulas.</p>
              )}
            </section>
          )}
          {colorModelImage && activeSection === '06' && (
            <section className="studio-result-panel">
              <span className="studio-overline">SECTION 06 RESULT</span>
              <h3>{currentTool?.name}</h3>
              <div style={{padding: '18px', border: '1px solid var(--studio-border)', borderRadius: '10px', background: '#ffffff'}}>
                <img src={colorModelImage} alt={`${currentTool?.name} result`} style={{display: 'block', width: '100%', maxHeight: '520px', objectFit: 'contain'}} />
              </div>
              <p className="studio-result-note">{activeTool === 'cmyk' ? 'Four CMYK ink separations. Darker areas represent more ink.' : 'Result generated using the instructor’s Section 06 formulas.'}</p>
            </section>
          )}
          {pixelCMYK && activeSection === '06' && activeTool === 'pixel_cmyk' && (
            <section className="studio-result-panel">
              <span className="studio-overline">SECTION 06 RESULT</span>
              <h3>Single-Pixel RGB to CMYK</h3>
              <p className="studio-result-note">RGB ({pixelCMYK.rgb.r}, {pixelCMYK.rgb.g}, {pixelCMYK.rgb.b})</p>
              <div className="studio-result-grid">
                {(['c', 'm', 'y', 'k'] as const).map(channel => (
                  <div key={channel}>
                    <span>{({c: 'Cyan', m: 'Magenta', y: 'Yellow', k: 'Black'} as const)[channel]}</span>
                    <strong>{pixelCMYK.cmyk[channel].toFixed(4)}</strong>
                  </div>
                ))}
              </div>
            </section>
          )}
          {histogramImage && activeSection === '05' && (
            <section className="studio-result-panel">
              <span className="studio-overline">
                SECTION 05 RESULT
              </span>
              <h3>{currentTool?.name}</h3>
              <div
                style={{
                  padding: '18px',
                  border: '1px solid var(--studio-border)',
                  borderRadius: '10px',
                  background: '#ffffff',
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
                The sum of histogram frequencies should equal
                image height multiplied by image width.
              </p>
            </section>
          )}
          {properties && activeTool === 'properties' && activeSection === '04' && (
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
          {pixelInfo && activeTool === 'pixel' && activeSection === '04' && (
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
              {(activeSection === '04' || (activeSection === '06' && (activeTool === 'cmy' || activeTool === 'reconstruct'))) && (
                <button
                  type="button"
                  className="studio-secondary-button"
                  onClick={() => setViewMode('comparison')}
                  disabled={!originalImage || !processedImage}
                >
                  Before / After
                </button>
              )}
              <button
                type="button"
                className="studio-primary-button"
                onClick={handleApply}
                disabled={
                  !originalImage ||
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