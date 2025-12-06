import { useState, useEffect } from 'react';

export default function VisualPanel({ imageUrl, prompt }) {
  const [activeImage, setActiveImage] = useState(imageUrl);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Sync internal state with prop changes to handle loading transition
  useEffect(() => {
    if (!imageUrl) return;
    if (imageUrl === activeImage) return;

    setIsLoading(true);
    setHasError(false);
    const img = new Image();
    img.src = imageUrl;
    img.onload = () => {
      setActiveImage(imageUrl);
      setIsLoading(false);
    };
    img.onerror = () => {
      setIsLoading(false);
      setHasError(true);
      console.error('Failed to load image:', imageUrl);
    };
  }, [imageUrl]);

  return (
    <div className="visual-panel">
      {isLoading && (
        <div className="loading-overlay">
          <div className="spinner">🍕</div>
          <p>Baking...</p>
        </div>
      )}

      {hasError && !isLoading && (
        <div className="loading-overlay">
          <div className="spinner">😕</div>
          <p>Bild konnte nicht geladen werden</p>
        </div>
      )}

      {activeImage && (
        <img
          src={activeImage}
          alt={prompt}
          className={isLoading ? 'loading' : ''}
        />
      )}

      <div className="prompt-overlay">
        <small>{prompt}</small>
      </div>

      <style>{`
      .visual-panel {
        flex: 1;
        background-color: var(--color-surface-dim);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        width: 100%; /* Ensure it fills parent */
        height: 100%;
      }
        img {
  width: 100 %;
  height: 100 %;
  object - fit: cover;
  display: block;
  transition: opacity 0.5s ease;
}
img.loading {
  opacity: 0.5;
  filter: blur(10px);
}
        .loading - overlay {
  position: absolute;
  display: flex;
  flex - direction: column;
  align - items: center;
  color: var(--color - primary);
  z - index: 10;
}
        .spinner {
  font - size: 3rem;
  animation: spin 1s infinite linear;
}
@keyframes spin {
  0 % { transform: rotate(0deg); }
  100 % { transform: rotate(360deg); }
}
        .prompt - overlay {
  position: absolute;
  bottom: 10px;
  left: 10px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  padding: 4px 8px;
  border - radius: 4px;
  font - size: 0.7rem;
  pointer - events: none;
}
`}</style>
    </div>
  )
}
