import { useState, useEffect, useCallback } from 'react'

export default function MovieOverlay({ images, onClose }) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isPlaying, setIsPlaying] = useState(true)

    // Keyboard support: Escape to close, Space to pause/play, Arrow keys to navigate
    const handleKeyDown = useCallback((e) => {
        switch (e.key) {
            case 'Escape':
                onClose();
                break;
            case ' ':
                e.preventDefault();
                setIsPlaying(prev => !prev);
                break;
            case 'ArrowRight':
                setCurrentIndex(prev => Math.min(prev + 1, images.length - 1));
                break;
            case 'ArrowLeft':
                setCurrentIndex(prev => Math.max(prev - 1, 0));
                break;
            default:
                break;
        }
    }, [onClose, images.length]);

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);

    useEffect(() => {
        let interval;
        if (isPlaying) {
            interval = setInterval(() => {
                setCurrentIndex(prev => {
                    if (prev >= images.length - 1) {
                        setIsPlaying(false) // Stop at end
                        return prev
                    }
                    return prev + 1
                })
            }, 5000) // 5 seconds per slide to allow for reading and effect
        }
        return () => clearInterval(interval)
    }, [isPlaying, images.length])

    const currentSlide = images[currentIndex] || {};
    // Fallback if we have legacy string data in history (unlikely but safe)
    const imageUrl = typeof currentSlide === 'string' ? currentSlide : currentSlide.url;
    const caption = typeof currentSlide === 'string' ? '' : currentSlide.caption;
    const title = typeof currentSlide === 'string' ? '' : currentSlide.stepTitle;

    return (
        <div className="movie-overlay">
            <div className="movie-stage">
                <button className="close-btn" onClick={onClose}>×</button>

                {images.length > 0 ? (
                    <div className="slide-container" key={currentIndex}>
                        <div className="ken-burns">
                            <img src={imageUrl} alt={title} />
                        </div>
                        <div className="caption-box">
                            <h3>{title}</h3>
                            <p>{caption}</p>
                        </div>
                    </div>
                ) : (
                    <div className="no-images">Noch keine Sequenz aufgenommen!</div>
                )}

                <div className="controls">
                    <button onClick={() => { setCurrentIndex(0); setIsPlaying(true); }}>
                        ↺ Replay Sequence
                    </button>
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{ width: `${((currentIndex + 1) / images.length) * 100}%` }}
                        ></div>
                    </div>
                </div>
            </div>

            <style>{`
            .movie-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: #000;
                z-index: 2000;
                display: flex;
                flex-direction: column;
                color: white;
            }
            
            .movie-stage {
                flex: 1;
                position: relative;
                overflow: hidden;
                display: flex;
                flex-direction: column;
                justify-content: flex-end; /* Push controls to bottom */
            }

            .slide-container {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 1;
                /* Fade in effect for new slides */
                animation: fadeIn 1s ease-in-out;
            }

            .ken-burns {
                width: 100%;
                height: 100%;
                overflow: hidden;
            }

            .ken-burns img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                /* The Ken Burns Animation */
                animation: kenBurns 6s ease-out forwards;
                transform-origin: center center;
            }

            .caption-box {
                position: absolute;
                bottom: 100px; /* Above controls */
                left: 0;
                width: 100%;
                background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
                padding: 40px 20px 20px;
                text-align: center;
                text-shadow: 0 2px 4px rgba(0,0,0,0.8);
                animation: slideUp 1s ease-out;
            }

            .caption-box h3 {
                font-size: 2rem;
                margin: 0 0 10px;
                font-family: 'DM Serif Display', serif;
                color: var(--color-primary);
            }

            .caption-box p {
                font-size: 1.2rem;
                max-width: 800px;
                margin: 0 auto;
                line-height: 1.4;
                opacity: 0.9;
            }

            .controls {
                position: relative;
                z-index: 10;
                padding: 20px;
                background: black;
                display: flex;
                align-items: center;
                gap: 20px;
            }

            .close-btn {
                position: absolute;
                top: 20px;
                right: 20px;
                z-index: 20;
                background: rgba(0,0,0,0.5);
                border: none;
                color: white;
                font-size: 2.5rem;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                cursor: pointer;
                line-height: 1;
            }

            .controls button {
                padding: 10px 24px;
                background: var(--color-primary);
                border: none;
                border-radius: 4px;
                color: white;
                font-weight: bold;
                cursor: pointer;
                text-transform: uppercase;
                letter-spacing: 1px;
            }

            .progress-bar {
                flex: 1;
                height: 4px;
                background: rgba(255,255,255,0.2);
                border-radius: 2px;
                overflow: hidden;
            }

            .progress-fill {
                height: 100%;
                background: var(--color-primary);
                transition: width 0.3s ease;
            }

            @keyframes kenBurns {
                0% { transform: scale(1); }
                100% { transform: scale(1.1); }
            }

            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            @keyframes slideUp {
                from { transform: translateY(20px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            `}</style>
        </div>
    )
}
