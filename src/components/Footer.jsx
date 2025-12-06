export default function Footer({ language, onPrint, onMovie }) {
  return (
    <footer className="app-footer">
      <div className="footer-links">
        <button onClick={onPrint}>{language === 'de' ? '🖨️ Drucken' : '🖨️ Print'}</button>
        <button onClick={onMovie}>{language === 'de' ? '🎬 Film erstellen' : '🎬 Create Movie'}</button>
      </div>
      <div className="disclaimer">
        <p>© 2025 Pizza Baker AI. {language === 'de' ? 'Nur zur Unterhaltung.' : 'For entertainment only.'}</p>
      </div>

      <style>{`
        .app-footer {
          padding: var(--space-sm) var(--space-lg);
          background-color: var(--color-surface);
          border-top: 1px solid var(--color-border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 60px;
        }
        .footer-links button {
          margin-right: var(--space-md);
          color: var(--color-text);
          font-size: 0.9rem;
        }
        .footer-links button:hover {
          color: var(--color-primary);
        }
        .disclaimer {
          font-size: 0.8rem;
          opacity: 0.6;
        }
      `}</style>
    </footer>
  )
}
