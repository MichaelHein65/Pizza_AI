import { useEffect, useState, useRef } from 'react'

export default function DialogBox({ language, stepData, onNext, onUserMessage }) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const messagesEndRef = useRef(null)
  const lastAddedTextRef = useRef(null) // Track last added text to prevent duplicates

  const text = stepData.text[language]

  // Update history when step changes (with duplicate prevention)
  useEffect(() => {
    // Prevent adding the same text twice (React Strict Mode / double-render)
    if (lastAddedTextRef.current === text) return;
    lastAddedTextRef.current = text;
    setHistory(prev => [...prev, { sender: 'ai', text: text }])
  }, [text])

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  const [voices, setVoices] = useState([])

  // Load voices securely
  useEffect(() => {
    const loadVoices = () => {
      const vs = window.speechSynthesis.getVoices()
      if (vs.length > 0) {
        setVoices(vs)
      }
    }

    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices

    return () => {
      window.speechSynthesis.onvoiceschanged = null
    }
  }, [])

  const speak = (txt) => {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(txt)
    utterance.lang = language === 'de' ? 'de-DE' : 'en-US'

    // Use manually selected voice or fallback logic
    const voiceToUse = voices.find(v => v.voiceURI === selectedVoiceURI)
    if (voiceToUse) {
      utterance.voice = voiceToUse
    } else {
      // Fallback Logic (just in case selector logic failed)
      const targetLang = language === 'de' ? 'de' : 'en'
      let preferredVoice = voices.find(v => v.name.includes('Google') && v.lang.startsWith(targetLang))
      if (preferredVoice) utterance.voice = preferredVoice
    }

    // Adjust pitch/rate for less robotic feel
    utterance.pitch = 1.0
    utterance.rate = 1.0

    window.speechSynthesis.speak(utterance)
  }

  // Debug/Manual Voice Selection
  const [selectedVoiceURI, setSelectedVoiceURI] = useState(null)

  // When voices load, try to auto-select Google
  useEffect(() => {
    if (voices.length > 0 && !selectedVoiceURI) {
      const targetLang = language === 'de' ? 'de' : 'en'
      const bestVoice = voices.find(v => v.name.includes('Google') && v.lang.startsWith(targetLang))
        || voices.find(v => v.lang.startsWith(targetLang));
      if (bestVoice) setSelectedVoiceURI(bestVoice.voiceURI);
    }
  }, [voices, language, selectedVoiceURI])

  const [isThinking, setIsThinking] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim() || isThinking) return

    const userText = input
    setHistory(prev => [...prev, { sender: 'user', text: userText }])
    setInput('')
    setIsThinking(true)

    try {
      // Get AI response
      const responseText = await onUserMessage(userText)
      if (responseText) {
        setHistory(prev => [...prev, { sender: 'ai', text: responseText }])
        speak(responseText)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setIsThinking(false)
    }
  }

  return (
    <div className="dialog-box">
      <h2>{language === 'de' ? '🍕 Dein Pizza-Coach' : '🍕 Your Pizza Coach'}</h2>

      <div className="chat-content">
        {history.map((msg, i) => (
          <div key={i} className={`message-bubble ${msg.sender}`}>
            <p>{msg.text}</p>
          </div>
        ))}
        {isThinking && (
          <div className="message-bubble ai thinking">
            <p>{language === 'de' ? '...' : '...'}</p>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="controls">
        <form onSubmit={handleSubmit} className="chat-input-form">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={language === 'de' ? 'Schreibe etwas...' : 'Type something...'}
          />
          <button type="submit">➤</button>
        </form>

        <div className="action-buttons">
          <button className="btn-secondary" onClick={() => speak(history[history.length - 1]?.text || text)}>
            🔊
          </button>
          <button className="btn-primary" onClick={onNext}>
            {language === 'de' ? 'Weiter' : 'Next'} →
          </button>
        </div>
      </div>

      <style>{`
        .dialog-box {
          flex: 1;
          padding: var(--space-lg);
          background-color: var(--color-bg);
          border-right: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
          max-height: 100%;
        }
        .chat-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
          overflow-y: auto;
          margin-bottom: var(--space-md);
          padding-right: var(--space-sm);
        }
        .message-bubble {
          padding: var(--space-sm) var(--space-md);
          border-radius: var(--radius-lg);
          max-width: 85%;
          line-height: 1.4;
          box-shadow: 0 1px 2px rgba(0,0,0,0.1);
        }
        .message-bubble.ai {
          background: var(--color-surface);
          border-bottom-left-radius: 0;
          align-self: flex-start;
          border: 1px solid var(--color-border);
        }
        .message-bubble.user {
          background: var(--color-primary);
          color: white;
          border-bottom-right-radius: 0;
          align-self: flex-end;
        }
        
        .controls {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }
        .chat-input-form {
          display: flex;
          gap: var(--space-xs);
        }
        input {
          flex: 1;
          padding: var(--space-sm);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          font-family: inherit;
        }
        .action-buttons {
          display: flex;
          gap: var(--space-md);
        }
        button {
          padding: var(--space-sm) var(--space-md);
          border-radius: var(--radius-md);
          font-weight: 600;
          cursor: pointer;
        }
        .btn-primary {
          background-color: var(--color-primary); // Red for primary action
          color: white;
          flex: 1;
        }
        .btn-secondary {
          background-color: var(--color-surface);
          border: 1px solid var(--color-border);
        }
        /* Scrollbar styling */
        .chat-content::-webkit-scrollbar {
          width: 6px;
        }
        .chat-content::-webkit-scrollbar-thumb {
          background-color: #ccc;
          border-radius: 3px;
        }
        .thinking p {
            animation: pulse 1.5s infinite;
        }
        @keyframes pulse {
            0% { opacity: 0.5; }
            50% { opacity: 1; }
            100% { opacity: 0.5; }
        }
        .voice-controls {
            display: flex;
            gap: 10px;
            align-items: center;
        }
        .voice-select {
            flex: 1;
            padding: 8px;
            border-radius: 20px;
            border: 1px solid #ddd;
            font-size: 0.8rem;
            max-width: 150px;
        }
      `}</style>
    </div>
  )
}
