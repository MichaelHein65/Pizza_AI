import { useState, useEffect, useRef } from 'react'

export default function SplitPane({ children }) {
    const [leftWidth, setLeftWidth] = useState(50) // Percentage
    const containerRef = useRef(null)
    const isDragging = useRef(false)

    const handleMouseDown = (e) => {
        isDragging.current = true
        document.addEventListener('mousemove', handleMouseMove)
        document.addEventListener('mouseup', handleMouseUp)
        // Prevent text selection during drag
        document.body.style.userSelect = 'none'
    }

    const handleMouseMove = (e) => {
        if (!isDragging.current || !containerRef.current) return

        const containerRect = containerRef.current.getBoundingClientRect()
        const newLeftWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100

        // Limit range (min 20%, max 80%)
        if (newLeftWidth > 20 && newLeftWidth < 80) {
            setLeftWidth(newLeftWidth)
        }
    }

    const handleMouseUp = () => {
        isDragging.current = false
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
        document.body.style.userSelect = ''
    }

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            document.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseup', handleMouseUp)
        }
    }, [])

    return (
        <div className="split-pane" ref={containerRef}>
            <div className="pane left" style={{ width: `${leftWidth}%` }}>
                {children[0]}
            </div>

            <div className="resizer" onMouseDown={handleMouseDown}>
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
