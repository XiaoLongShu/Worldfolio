
import { useState } from "react";
import "./App.css";

const navigation = [
  { id: "library", icon: "▦", label: "World Library", group: "LIBRARY" },
  { id: "backups", icon: "◈", label: "Backups", group: "LIBRARY" },
  { id: "explorer", icon: "⌖", label: "Explorer", group: "EXPLORE" },
  { id: "notes", icon: "▤", label: "World Notes", group: "EXPLORE" },
];

function App() {
  const [activePage, setActivePage] = useState("library");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const currentPage =
    navigation.find((item) => item.id === activePage)?.label ?? "World Library";

  function handleImport() {
    setMessage(
      "World import is coming soon. Your original Minecraft saves remain untouched."
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">W</div>
          <div>
            <div className="brand-name">Worldfolio</div>
            <div className="brand-subtitle">YOUR WORLD ARCHIVE</div>
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-heading">LIBRARY</div>

          {navigation.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${
                activePage === item.id ? "active" : ""
              }`}
              onClick={() => {
                setActivePage(item.id);
                setMessage("");
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-divider" />

          <button
            className={`nav-item ${
              activePage === "settings" ? "active" : ""
            }`}
            onClick={() => {
              setActivePage("settings");
              setMessage("");
            }}
          >
            <span className="nav-icon">⚙</span>
            <span>Settings</span>
          </button>

          <div className="sidebar-footer">
            <div className="footer-mark">W</div>
            <div>
              <div className="footer-title">Worldfolio</div>
              <div className="footer-version">Version 0.1.0 · Preview</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Worldfolio</span>
            <span className="breadcrumb-separator">/</span>
            <strong>{currentPage}</strong>
          </div>

          <div className="topbar-actions">
            <div className="search-box">
              <span>⌕</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search your worlds..."
              />
              <kbd>⌘ K</kbd>
            </div>

            <button
              className="icon-button"
              aria-label="Settings"
              onClick={() => setActivePage("settings")}
            >
              ⚙
            </button>
          </div>
        </header>

        <div className="page-content">
          {activePage === "library" ? (
            <>
              <section className="welcome-section">
                <div className="welcome-copy">
                  <div className="eyebrow">
                    <span className="eyebrow-dot" />
                    YOUR PERSONAL WORLD ARCHIVE
                  </div>

                  <h1>
                    Every world
                    <br />
                    has a <em>story.</em>
                  </h1>

                  <p>
                    A place to organize, explore and preserve
                    <br className="desktop-break" />
                    the worlds you've created.
                  </p>

                  <button
                    className="primary-button"
                    onClick={handleImport}
                  >
                    <span>＋</span>
                    Import Worlds
                  </button>
                </div>

                <div className="landscape-art" aria-label="Nature landscape illustration">
                  <div className="sun" />
                  <div className="mountain mountain-back" />
                  <div className="mountain mountain-middle" />
                  <div className="mountain mountain-front" />
                  <div className="forest forest-back" />
                  <div className="forest forest-front" />
                  <div className="landscape-caption">
                    <span>01 / YOUR COLLECTION</span>
                    <span>THE WORLD IS YOURS</span>
                  </div>
                </div>
              </section>

              {message && (
                <div className="notice">
                  <span>ⓘ</span>
                  {message}
                  <button onClick={() => setMessage("")}>×</button>
                </div>
              )}

              <section className="collection-section">
                <div className="section-header">
                  <div>
                    <div className="section-eyebrow">YOUR COLLECTION</div>
                    <h2>World Library</h2>
                    <p className="section-description">
                      All your Minecraft worlds, in one place.
                    </p>
                  </div>

                  <button
                    className="secondary-button"
                    onClick={handleImport}
                  >
                    ＋ Add World
                  </button>
                </div>

                <div className="empty-state">
                  <div className="empty-illustration">
                    <div className="empty-sun" />
                    <div className="empty-hill hill-one" />
                    <div className="empty-hill hill-two" />
                    <div className="empty-tree">♠</div>
                  </div>

                  <h3>Your adventure starts here.</h3>
                  <p>
                    You haven't added any worlds yet.
                    <br />
                    Import a Minecraft world to begin building your archive.
                  </p>

                  <button
                    className="secondary-button empty-button"
                    onClick={handleImport}
                  >
                    Explore your first world <span>→</span>
                  </button>
                </div>
              </section>
            </>
          ) : (
            <section className="placeholder-page">
              <div className="placeholder-icon">
                {navigation.find((item) => item.id === activePage)?.icon ?? "⚙"}
              </div>
              <div className="eyebrow">WORLD FOLIO</div>
              <h1>{currentPage}</h1>
              <p>
                This part of Worldfolio is still being crafted.
                <br />
                Something wonderful is taking shape.
              </p>
              <button
                className="secondary-button"
                onClick={() => setActivePage("library")}
              >
                ← Back to World Library
              </button>
            </section>
          )}

          <footer className="page-footer">
            <span>WORLDFOLIO · YOUR WORLDS, YOUR STORIES.</span>
            <span>MADE FOR EXPLORERS.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
