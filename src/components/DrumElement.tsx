"use client";

import { useEffect, useRef } from "react";
import useSound from "use-sound";
import "./DrumElement.css";

type Props = {
  triggerKey: string;
  drumElementName: string;
  audioFile: string;
};

export function DrumElement({ triggerKey, drumElementName, audioFile }: Props) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [play] = useSound(audioFile);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === triggerKey) {
        play();
        buttonRef.current?.classList.add("active");
      }
    };
    const handleKeyUp = () => {
      buttonRef.current?.classList.remove("active");
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [triggerKey, play]);

  return (
    <button ref={buttonRef} type="button" onClick={() => play()} className="DrumElement">
      {drumElementName}
    </button>
  );
}
