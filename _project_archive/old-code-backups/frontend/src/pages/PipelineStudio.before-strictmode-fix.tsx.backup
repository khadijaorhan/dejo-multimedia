import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { galleryImageUrl, saveGalleryItem } from '../services/myGalleryApi';
import { executePipelineOperation, pipelineOperations, type PipelineOperation, type PipelineParameters } from '../data/pipelineOperations';
import '../styles/pipeline.css';

type PipelineStep = {
  id: number;
  operationId: string;
  label: string;
  kind: 'image' | 'analysis';
  imageUrl: string;
  resultUrl: string;
};

const initialParameters: PipelineParameters = {
  threshold: 127, width: 640, height: 480, direction: 'clockwise',
};

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Could not load image.'));
    image.src = url;
  });
}

async function exportJourney(originalUrl: string, steps: PipelineStep[]): Promise<void> {
  const entries = [
    { label: 'Original', url: originalUrl },
    ...steps.map((step, index) => ({ label: `${index + 1}. ${step.label}`, url: step.resultUrl })),
  ];
  const images = await Promise.all(entries.map((entry) => loadImage(entry.url)));
  const cardWidth = 360;
  const imageHeight = 260;
  const cardHeight = 320;
  const gap = 24;
  const padding = 36;
  const columns = Math.min(3, entries.length);
  const rows = Math.ceil(entries.length / columns);
  const canvas = document.createElement('canvas');
  canvas.width = padding * 2 + columns * cardWidth + (columns - 1) * gap;
  canvas.height = 110 + padding + rows * cardHeight + (rows - 1) * gap;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable.');
  context.fillStyle = '#f4f7fb';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#141b27';
  context.font = 'bold 30px Arial';
  context.fillText('DEJO - Processing Journey', padding, 52);
  context.font = '14px Arial';
  context.fillStyle = '#496b9b';
  context.fillText(`${steps.length} processing steps`, padding, 80);
  images.forEach((image, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const x = padding + column * (cardWidth + gap);
    const y = 110 + row * (cardHeight + gap);
    context.fillStyle = '#ffffff';
    context.fillRect(x, y, cardWidth, cardHeight);
    context.strokeStyle = '#a9c4e8';
    context.strokeRect(x, y, cardWidth, cardHeight);
    const scale = Math.min((cardWidth - 24) / image.width, (imageHeight - 20) / image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    context.drawImage(image, x + (cardWidth - width) / 2, y + 12 + (imageHeight - height) / 2, width, height);
    context.fillStyle = '#141b27';
    context.font = 'bold 15px Arial';
    context.fillText(entries[index].label.slice(0, 38), x + 14, y + cardHeight - 20);
  });
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => result ? resolve(result) : reject(new Error('Could not export journey.')), 'image/png');
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'dejo-processing-journey.png';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function PipelineStudio() {
  const { token } = useAuth();
  const [searchParams] = useSearchParams();
  const galleryId = searchParams.get('galleryId');
  const galleryVersion = searchParams.get('version') === 'original' ? 'original' : 'processed';
  const [loadingGalleryImage, setLoadingGalleryImage] = useState(false);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [steps, setSteps] = useState<PipelineStep[]>([]);
  const [cursor, setCursor] = useState(0);
  const [selectedOperation, setSelectedOperation] = useState<PipelineOperation>(pipelineOperations[0]);
  const [parameters, setParameters] = useState<PipelineParameters>(initialParameters);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [showComparison, setShowComparison] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const urlsRef = useRef<string[]>([]);
  const nextStepId = useRef(1);
  useEffect(() => {
    return () => { urlsRef.current.forEach((url) => URL.revokeObjectURL(url)); };
  }, []);

  // Accept an image selected on Home or in the public Art Collection.
  // My Gallery query parameters take priority over this handoff.
  useEffect(() => {
    if (galleryId) return;
    const incoming = sessionStorage.getItem('dejo-selected-image');
    if (!incoming) return;
    let cancelled = false;
    const importImage = async () => {
      setLoadingGalleryImage(true);
      setError('');
      try {
        // Fetching the image as a Blob makes it usable by the processing API.
        // Remote URLs must allow CORS; otherwise the browser blocks the import.
        const response = await fetch(incoming);
        if (!response.ok) throw new Error('Could not download the selected image.');
        const blob = await response.blob();
        if (!blob.type.startsWith('image/')) throw new Error('The selected link is not an image.');
        if (cancelled) return;
        sessionStorage.removeItem('dejo-selected-image');
        const url = URL.createObjectURL(blob);
        urlsRef.current.forEach((oldUrl) => URL.revokeObjectURL(oldUrl));
        urlsRef.current = [url];
        setOriginalUrl(url);
        setSteps([]);
        setCursor(0);
        nextStepId.current = 1;
        setShowComparison(false);
        setMessage('Image imported. Ready to process.');
      } catch (caught) {
        if (!cancelled) setError(caught instanceof Error ? caught.message : 'Could not import image.');
      } finally {
        if (!cancelled) setLoadingGalleryImage(false);
      }
    };
    void importImage();
    return () => { cancelled = true; };
  }, [galleryId]);

  // Gallery image URLs require authentication; fetch a fresh blob URL rather than
  // transferring a temporary object URL from the previous page.
  useEffect(() => {
    if (!galleryId) return;
    if (!token) {
      setError('Please log in to open an image from My Gallery.');
      return;
    }
    const id = Number(galleryId);
    if (!Number.isSafeInteger(id) || id <= 0) {
      setError('Invalid gallery image ID.');
      return;
    }
    let cancelled = false;
    setLoadingGalleryImage(true);
    setError('');
    void galleryImageUrl(token, id, galleryVersion)
      .then((url) => {
        if (cancelled) {
          URL.revokeObjectURL(url);
          return;
        }
        urlsRef.current.forEach((oldUrl) => URL.revokeObjectURL(oldUrl));
        urlsRef.current = [url];
        setOriginalUrl(url);
        setSteps([]);
        setCursor(0);
        nextStepId.current = 1;
        setMessage('Image loaded from My Gallery. Ready to process.');
        setShowComparison(false);
      })
      .catch((caught: unknown) => {
        if (!cancelled) setError(caught instanceof Error ? caught.message : 'Could not open gallery image.');
      })
      .finally(() => {
        if (!cancelled) setLoadingGalleryImage(false);
      });
    return () => { cancelled = true; };
  }, [token, galleryId, galleryVersion]);

  const activeSteps = steps.slice(0, cursor);
  // Only actual image-processing results become inputs for subsequent operations.
  const processingInputUrl = [...activeSteps].reverse().find((step) => step.kind === 'image')?.imageUrl ?? originalUrl;
  // The preview always displays the selected stage, including analysis charts.
  const previewUrl = cursor > 0 ? steps[cursor - 1]?.resultUrl ?? originalUrl : originalUrl;
  const selectedStep = cursor > 0 ? steps[cursor - 1] : null;
  const hasImageEdit = activeSteps.some((step) => step.kind === 'image');

  function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file || busy || loadingGalleryImage) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.');
      event.target.value = '';
      return;
    }
    urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    urlsRef.current = [];
    const url = URL.createObjectURL(file);
    urlsRef.current.push(url);
    setOriginalUrl(url);
    setSteps([]);
    setCursor(0);
    nextStepId.current = 1;
    setError('');
    setMessage('');
    setShowComparison(false);
    event.target.value = '';
  }

  function handleRemoveImage() {
    if (busy || loadingGalleryImage) return;
    urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    urlsRef.current = [];
    setOriginalUrl(null);
    setSteps([]);
    setCursor(0);
    nextStepId.current = 1;
    setShowComparison(false);
    setError('');
    setMessage('Image removed from this workspace.');
  }

  async function handleApply() {
    if (!processingInputUrl || busy || loadingGalleryImage) return;
    if (selectedOperation.id === 'binary' && (!Number.isInteger(parameters.threshold) || parameters.threshold < 0 || parameters.threshold > 255)) {
      setError('Threshold must be an integer between 0 and 255.');
      return;
    }
    if (selectedOperation.id === 'resize' && (![parameters.width, parameters.height].every((value) => Number.isInteger(value) && value > 0 && value <= 10000))) {
      setError('Width and height must be integers between 1 and 10000.');
      return;
    }
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch(processingInputUrl);
      if (!response.ok) throw new Error('Could not read the current image.');
      const image = await response.blob();
      const resultUrl = await executePipelineOperation(image, selectedOperation.id, parameters);
      const newStep: PipelineStep = {
        id: nextStepId.current++,
        operationId: selectedOperation.id,
        label: selectedOperation.name,
        kind: selectedOperation.kind,
        imageUrl: selectedOperation.kind === 'image' ? resultUrl : processingInputUrl,
        resultUrl,
      };
      // Branching after Undo discards the old Redo stages and their object URLs.
      const discarded = steps.slice(cursor);
      discarded.forEach((step) => {
        URL.revokeObjectURL(step.resultUrl);
        urlsRef.current = urlsRef.current.filter((url) => url !== step.resultUrl);
      });
      urlsRef.current.push(resultUrl);
      setSteps([...steps.slice(0, cursor), newStep]);
      setCursor(cursor + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Processing failed.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSave() {
    if (!token) { setError('Please log in before saving to My Gallery.'); return; }
    if (!originalUrl || !processingInputUrl || !hasImageEdit) {
      setError('Apply at least one image-processing operation before saving.');
      return;
    }
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await saveGalleryItem(token, 'Pipeline Creation', activeSteps.map((step) => step.label).join(' -> '), originalUrl, processingInputUrl);
      setMessage('Saved privately to My Gallery.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save to My Gallery.');
    } finally {
      setBusy(false);
    }
  }

  async function handleJourney() {
    if (!originalUrl || cursor === 0 || busy) return;
    setBusy(true);
    setError('');
    try { await exportJourney(originalUrl, activeSteps); }
    catch (err) { setError(err instanceof Error ? err.message : 'Could not export Processing Journey.'); }
    finally { setBusy(false); }
  }

  return (
    <main className="pipeline-page">
      <div className="pipeline-shell">
        <div className="pipeline-heading">
          <div>
            <span className="pipeline-eyebrow">DEJO IMAGE LAB</span>
            <h1>Pipeline Studio</h1>
            <p>Build your image-processing journey, one operation at a time.</p>
          </div>
          <Link to="/editor" className="pipeline-editor-link">Original Editor</Link>
        </div>

        <section className="pipeline-toolbar">
          <div className="pipeline-toolbar-title">Processing Tools</div>
          <div className="pipeline-tools">
            {pipelineOperations.map((operation) => (
              <button key={operation.id} type="button"
                className={selectedOperation.id === operation.id ? 'pipeline-tool active' : 'pipeline-tool'}
                onClick={() => { setSelectedOperation(operation); setShowInfo(false); }}>
                {operation.name}
              </button>
            ))}
          </div>
        </section>

        <section className="pipeline-workspace">
          <div className="pipeline-main">
            <div className="pipeline-controls">
              <label className="pipeline-upload">Upload Image
                <input type="file" accept="image/*" onChange={handleUpload} disabled={busy || loadingGalleryImage} />
              </label>
              <button type="button" onClick={handleRemoveImage} disabled={!originalUrl || busy || loadingGalleryImage}>Remove Image</button>
              <button type="button" onClick={() => setCursor((value) => Math.max(0, value - 1))} disabled={busy || loadingGalleryImage || cursor === 0}>Undo</button>
              <button type="button" onClick={() => setCursor((value) => Math.min(steps.length, value + 1))} disabled={busy || loadingGalleryImage || cursor >= steps.length}>Redo</button>
              <button type="button" onClick={() => setShowComparison((value) => !value)} disabled={!originalUrl}>Before / After</button>
            </div>

            <div className="pipeline-preview">
              {!previewUrl ? (
                <div className="pipeline-empty">
                  <strong>Your canvas is ready.</strong>
                  <span>Upload an image to start your processing pipeline.</span>
                </div>
              ) : showComparison && originalUrl ? (
                <div className="pipeline-comparison">
                  <div><span>BEFORE</span><img src={originalUrl} alt="Original image" /></div>
                  <div><span>{selectedStep?.kind === 'analysis' ? 'ANALYSIS RESULT' : 'AFTER'}</span><img src={previewUrl} alt="Selected pipeline result" /></div>
                </div>
              ) : (
                <div className="pipeline-preview-content">
                  {selectedStep && <span className="pipeline-preview-label">{cursor}. {selectedStep.label}{selectedStep.kind === 'analysis' ? ' · Analysis' : ''}</span>}
                  <img className="pipeline-current-image" src={previewUrl} alt={selectedStep ? `${selectedStep.label} result` : 'Original image'} />
                </div>
              )}
            </div>

            <div className="pipeline-parameters">
              <div><h2>{selectedOperation.name}</h2><p>{selectedOperation.description}</p></div>
              {selectedOperation.id === 'binary' && (
                <label>Threshold
                  <input type="number" min={0} max={255} value={parameters.threshold}
                    onChange={(event) => setParameters((previous) => ({ ...previous, threshold: Number(event.target.value) }))} />
                </label>
              )}
              {selectedOperation.id === 'resize' && (
                <>
                  <label>Width
                    <input type="number" min={1} max={10000} value={parameters.width}
                      onChange={(event) => setParameters((previous) => ({ ...previous, width: Number(event.target.value) }))} />
                  </label>
                  <label>Height
                    <input type="number" min={1} max={10000} value={parameters.height}
                      onChange={(event) => setParameters((previous) => ({ ...previous, height: Number(event.target.value) }))} />
                  </label>
                </>
              )}
              {selectedOperation.id === 'rotate' && (
                <label>Direction
                  <select value={parameters.direction}
                    onChange={(event) => setParameters((previous) => ({ ...previous, direction: event.target.value as PipelineParameters['direction'] }))}>
                    <option value="clockwise">Clockwise</option>
                    <option value="180">180 degrees</option>
                    <option value="counterclockwise">Counterclockwise</option>
                  </select>
                </label>
              )}
              <button type="button" className="pipeline-learn-button" onClick={() => setShowInfo((value) => !value)}>{showInfo ? 'Hide Info' : 'Learn More'}</button>
              <button type="button" className="pipeline-apply-button" disabled={!originalUrl || busy || loadingGalleryImage} onClick={() => void handleApply()}>{loadingGalleryImage ? 'Loading image...' : busy ? 'Processing...' : 'Apply Operation'}</button>
            </div>

            {showInfo && <div className="pipeline-info">
              <h3>About {selectedOperation.name}</h3>
              <p><strong>What:</strong> {selectedOperation.description}</p>
              <p><strong>How:</strong> {selectedOperation.how}</p>
              <p><strong>When:</strong> {selectedOperation.when}</p>
            </div>}
            {error && <p className="pipeline-error" role="alert">{error}</p>}
            {message && <p className="pipeline-success" role="status">{message}</p>}
            <div className="pipeline-export-actions">
              <button type="button" disabled={!originalUrl || cursor === 0 || busy || loadingGalleryImage} onClick={() => void handleJourney()}>Export Processing Journey</button>
              <button type="button" disabled={!originalUrl || !hasImageEdit || busy || loadingGalleryImage} onClick={() => void handleSave()}>Save to My Gallery</button>
            </div>
          </div>

          <aside className="pipeline-history">
            <div className="pipeline-history-heading"><h2>Processing History</h2><span>{cursor} steps</span></div>
            {originalUrl && (
              <button type="button" className={cursor === 0 ? 'pipeline-history-item selected' : 'pipeline-history-item'}
                onClick={() => setCursor(0)} disabled={busy} aria-current={cursor === 0 ? 'step' : undefined}>
                <img src={originalUrl} alt="" /><span>Original Image</span>
              </button>
            )}
            {steps.map((step, index) => (
              <button type="button" key={step.id}
                className={cursor === index + 1 ? 'pipeline-history-item selected' : 'pipeline-history-item'}
                onClick={() => setCursor(index + 1)} disabled={busy}
                aria-current={cursor === index + 1 ? 'step' : undefined}>
                <img src={step.resultUrl} alt="" />
                <span>{index + 1}. {step.label}<small>{step.kind === 'analysis' ? 'Analysis' : 'Image Processing'}</small></span>
              </button>
            ))}
            {!originalUrl && <p className="pipeline-history-empty">Your processing steps will appear here.</p>}
          </aside>
        </section>
      </div>
    </main>
  );
}

