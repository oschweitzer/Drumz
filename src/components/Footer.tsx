"use client";

import { useState } from "react";
import { Help } from "./Help";

export function Footer() {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <footer className="Footer">
      {showHelp ? (
        <>
          <button type="button" className="HelpButton active" onClick={() => setShowHelp(false)}>
            Reduce help
          </button>
          <Help />
        </>
      ) : (
        <button type="button" className="HelpButton" onClick={() => setShowHelp(true)}>
          Display help
        </button>
      )}
    </footer>
  );
}
