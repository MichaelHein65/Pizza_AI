import { useState, useEffect, useRef, useCallback } from 'react'

export default function SplitPane({ children }) {
    const [leftWidth, setLeftWidth] = useState(50) // Percentage
    const containerRef = useRef(null)
    const isDragging = useRef(false)

    const updateWidth = useCallback((clientX) => {
        if (!isDragging.current || !containerRef.current) return
        const containerRect = containerRef.current.getBoundingClientRect()
        const newLeftWidth = ((clientX - containerRect.left) / containerRect.width) * 100
        // Limit range (min 20%, max 80%)
        if (newLeftWidth > 20 && newLeftWidth < 80) {
            setLeftWidth(newLeftWidth)
        }
    }, [])

    const handleMouseDown = (e) => {
        isDragging.current = true
        document.addEventListener('mousemove', handleMouseMove)
        document.addEventListener('mouseup', handleMouseUp)
        document.body.style.userSelect = 'none'
    }

    const handleMouseMove = useCallback((e) => {
        updateWidth(e.clientX)
    }, [updateWidth])

    const handleMouseUp = useCallback(() => {
        isDragging.current = false
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
        document.body.style.userSelect = ''
    }, [handleMouseMove])

    // Touch support for mobile
    const handleTouchStart = (e) => {
        isDragging.current = true
        document.addEventListener('touchmove', handleTouchMove, { passive: false })
        document.addEventListener('touchend', handleTouchEnd)
    }

    const handleTouchMove = useCallback((e) => {
        e.preventDefault() // Prevent scrolling while dragging
        if (e.touches.length > 0) {
            updateWidth(e.touches[0].clientX)
        }
    }, [updateWidth])

    const handleTouchEnd = useCallback(() => {
        isDragging.current = false
        document.removeEventListener('touchmove', handleTouchMove)
        document.removeEventListener('touchend', handleTouchEnd)
    }, [handleTouchMove])

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            document.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseup', handleMouseUp)
            document.removeEventListener('touchmove', handleTouchMove)
            document.removeEventListener('touchend', handleTouchEnd)
        }
    }, [handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd])

    return (
        <div className="split-pane" ref={containerRef}>
            <div className="pane left" style={{ width: `${leftWidth}%` }}>
                {children[0]}
            </div>

            <div className="resizer" onMouseDown={handleMouseDown} onTouchStart={handleTouchStart}>
                <div className="handle-icon">⋮</div>
            </div>

            <div className="pane right" style={{ width: `${100 - leftWidth}%` }}>
                {children[1]}
            </div>

            <style>{`
            .split-pane {
                display: flex;
                width: 100%;
                height: 100%;
                overflow: hidden;
            }
            .pane {
                height: 100%;
                overflow: hidden;
            }
            .resizer {
                width: 10px;
                background: var(--color-border);
                cursor: col-resize;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.2s;
                z-index: 10;
            }
            .resizer:hover, .resizer:active {
                background: var(--color-primary);
            }
            .handle-icon {
                color: var(--color-text);
                font-weight: bold;
                pointer-events: none;
            }
            .resizer:hover .handle-icon {
                color: white;
            }
            `}</style>
        </div>
    )
}
