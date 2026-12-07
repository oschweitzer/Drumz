"use client";

import { useState } from "react";
import { Drum } from "./Drum";
import { Footer } from "./Footer";

export function App() {
  // Browsers block audio until the user interacts with the page: the drum kit
  // only mounts after a click on "Start".
  const [started, setStarted] = useState(false);

  return (
    <div className="App">
      <header className="AppHeader">
        <h1 className="MainTitle">DrumZ</h1>
      </header>
      <section className="MainContent">
        {started ? (
          <Drum />
        ) : (
          <button type="button" className="Button" onClick={() => setStarted(true)}>
            Start
          </button>
        )}
      </section>
      {started && <Footer />}
    </div>
  );
}
