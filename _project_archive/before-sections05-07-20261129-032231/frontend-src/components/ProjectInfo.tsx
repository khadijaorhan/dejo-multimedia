import { useState } from 'react';
import '../styles/projectInfo.css';

export default function ProjectInfo() {
  const [open, setOpen] = useState(false);

  return (
    <aside className="dejo-project-info">
      {open && (
        <section className="dejo-project-info-panel" aria-label="About Dejo" id="dejo-project-info-panel">
          <div className="dejo-project-info-header">
            <strong>About Dejo</strong>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close project information">×</button>
          </div>
          <p>Dejo is a web application for exploring digital image processing through practical tools and visual comparisons.</p>
          <p><strong>Editor:</strong> Apply image-processing operations and compare Before and After.</p>
          <p><strong>Pipeline Studio:</strong> Build a sequence of processing steps with history and Undo/Redo.</p>
          <p><strong>My Gallery:</strong> Keep your saved work private until you decide to publish.</p>
          <p><strong>Community:</strong> Discover published images and like posts.</p>
          <p><strong>Art Collection:</strong> Explore selected artworks.</p>
        </section>
      )}
      <button
        type="button"
        className="dejo-project-info-button"
        aria-label={open ? 'Close project information' : 'About the Dejo project'}
        aria-expanded={open}
        aria-controls="dejo-project-info-panel"
        onClick={() => setOpen((previous) => !previous)}
        title="About Dejo"
      >ⓘ</button>
    </aside>
  );
}
