export default function Header({ language, setLanguage }) {
  const toggleLanguage = () => {
    setLanguage(prev => prev === 'de' ? 'en' : 'de')
  }

  return (
    <header className="app-header">
      <div className="brand">
        <h1>🍕 Pizza Baker AI</h1>
        <p className="subtitle">{language === 'de' ? 'Dein interaktiver Pizza-Guide' : 'Your interactive pizza guide'}</p>
      </div>
      <button className="lang-switch" onClick={toggleLanguage}>
        {language === 'de' ? '🇩🇪 DE' : '🇺🇸 EN'}
      </button>

      <style>{`
        .app-header {
          padding: var(--space-md) var(--space-lg);
          background-color: var(--color-surface);
          border-bottom: 3px solid var(--color-primary);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 90px;
          z-index: 10;
          position: relative;
        }
        .brand h1 {
          font-size: 2rem;
          font-weight: 900;
          color: var(--color-primary);
          margin-bottom: 0.2rem;
          text-transform: uppercase;
          letter-spacing: -0.5px;
        }
        .subtitle {
          font-size: 0.875rem;
          color: var(--color-text);
          opacity: 0.8;
        }
        .lang-switch {
          padding: var(--space-xs) var(--space-sm);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          font-weight: bold;
          transition: background 0.2s;
        }
        .lang-switch:hover {
          background-color: var(--color-surface-dim);
        }
      `}</style>
    </header>
  )
}
