import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imageUrl, setImageUrl] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  function chooseImage(image: string) {
    setSelectedImage(image);
    window.setTimeout(() => document.getElementById('dejo-studio-choice')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 0);
    setMessage('Image selected. Choose where to open it.');
  }

  function openStudio(destination: '/editor' | '/pipeline') {
    if (!selectedImage) return;
    try {
      sessionStorage.setItem('dejo-selected-image', selectedImage);
      navigate(destination);
    } catch {
      setMessage('This image is too large for browser session storage. Try a smaller image.');
    }
  }

  function handleUpload() {
    fileInputRef.current?.click();
  }

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setMessage('Please select a valid image.');
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        chooseImage(reader.result);
      }
    };

    reader.readAsDataURL(file);
  }

  async function handlePaste() {
    try {
      const clipboardItems = await navigator.clipboard.read();

      for (const item of clipboardItems) {
        const imageType = item.types.find((type) =>
          type.startsWith('image/')
        );

        if (!imageType) continue;

        const blob = await item.getType(imageType);
        const reader = new FileReader();

        reader.onload = () => {
          if (typeof reader.result === 'string') {
            chooseImage(reader.result);
          }
        };

        reader.readAsDataURL(blob);
        return;
      }

      setMessage('No image found in clipboard.');
    } catch {
      setMessage(
        'Clipboard access was blocked. Try uploading an image.'
      );
    }
  }

  function handleImageUrl() {
    if (!imageUrl.trim()) {
      setMessage('Please enter an image URL.');
      return;
    }

    try {
      const parsedUrl = new URL(imageUrl);

      if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
        throw new Error('Invalid protocol');
      }

      chooseImage(parsedUrl.toString());
    } catch {
      setMessage('Please enter a valid image URL.');
    }
  }

  function handleTryEffect() {
    chooseImage('/images/demo.png');
  }

  return (
    <main className="workspace-home">
      {/* HERO SECTION */}

      <section className="workspace-hero">
        <div className="workspace-hero-content">
          <span className="workspace-eyebrow">
            DEJO IMAGE PROCESSING STUDIO
          </span>

          <h1>
            Your images.
            <br />
            <span>Your workspace.</span>
          </h1>

          <p>
            A focused space to explore digital image processing.
            Import an image, apply processing tools, and compare
            your results.
          </p>

          <div className="workspace-actions">
            <button
              type="button"
              className="workspace-primary-button"
              onClick={handleUpload}
            >
              + New Project
            </button>

            <Link
              to="/gallery"
              className="workspace-secondary-button"
            >
              Explore Gallery →
            </Link>
          </div>
        </div>

        {/* DEMO IMAGE WITHOUT FRAME */}

        <div className="workspace-preview">
          <img
            className="workspace-demo-image"
            src="/images/demo.png"
            alt="Dejo grayscale image processing demonstration"
          />

          <button
            type="button"
            className="workspace-demo-button"
            onClick={handleTryEffect}
          >
            Try This Image →
          </button>
        </div>
      </section>

      {/* IMAGE IMPORT SECTION */}

      <section className="import-section">
        <div className="section-heading">
          <div>
            <span className="workspace-eyebrow">
              GET STARTED
            </span>

            <h2>Start with an image</h2>

            <p>
              Choose how you want to bring an image into Dejo.
            </p>
          </div>
        </div>

        <div className="import-grid">
          <button
            type="button"
            className="import-card"
            onClick={handleUpload}
          >
            <span className="import-icon">↑</span>
            <strong>Upload Image</strong>
            <span>
              Choose a photo from your device.
            </span>
          </button>

          <button
            type="button"
            className="import-card"
            onClick={handlePaste}
          >
            <span className="import-icon">▣</span>
            <strong>Paste Image</strong>
            <span>
              Import an image from your clipboard.
            </span>
          </button>

          <Link
            to="/gallery"
            className="import-card"
          >
            <span className="import-icon">▦</span>
            <strong>Dejo Gallery</strong>
            <span>
              Explore images from our collection.
            </span>
          </Link>

          <button
            type="button"
            className="import-card"
            onClick={() =>
              setShowUrlInput((current) => !current)
            }
          >
            <span className="import-icon">↗</span>
            <strong>Image URL</strong>
            <span>
              Import an image using a direct link.
            </span>
          </button>
        </div>

        {showUrlInput && (
          <div className="url-import-panel">
            <label htmlFor="image-url">
              Image URL
            </label>

            <div className="url-import-controls">
              <input
                id="image-url"
                type="url"
                value={imageUrl}
                onChange={(event) =>
                  setImageUrl(event.target.value)
                }
                placeholder="https://example.com/photo.jpg"
              />

              <button
                type="button"
                onClick={handleImageUrl}
              >
                Open Image
              </button>
            </div>
          </div>
        )}

        {selectedImage && (
          <div id="dejo-studio-choice" className="url-import-panel" aria-label="Selected image destination">
            <p><strong>Image ready.</strong> Choose your workspace:</p>
            <div className="url-import-controls">
              <button type="button" onClick={() => openStudio('/editor')}>Try Editor →</button>
              <button type="button" onClick={() => openStudio('/pipeline')}>Try Pipeline Studio →</button>
              <button type="button" onClick={() => { setSelectedImage(null); setMessage(''); }}>Cancel</button>
            </div>
          </div>
        )}

        {message && (
          <p
            className="workspace-message"
            role="status"
          >
            {message}
          </p>
        )}
      </section>

      {/* WORKFLOW SECTION */}

      <section className="workspace-info">
        <div>
          <span className="workspace-eyebrow">
            THE WORKFLOW
          </span>

          <h2>
            Import. Process. Compare.
          </h2>
        </div>

        <p>
          Work with digital image processing tools and see the
          difference between your original image and the result.
        </p>

        <Link to="/editor">
          Open Editor →
        </Link>
      </section>

      {/* HIDDEN FILE INPUT */}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleFileChange}
      />
    </main>
  );
}

export default Home;