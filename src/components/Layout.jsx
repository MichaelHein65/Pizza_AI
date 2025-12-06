export default function Layout({ children }) {
    return (
        <div className="app-layout">
            {children}
            <style>{`
        .app-layout {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        .main-content {
          flex: 1;
          display: flex;
          flex-direction: row;
          height: calc(100vh - 80px - 60px); /* Approx header/footer height */
          overflow: hidden;
        }
        @media (max-width: 768px) {
          .main-content {
            flex-direction: column;
            height: auto;
          }
        }
      `}</style>
        </div>
    )
}
