import { DrumElement } from "./DrumElement";

type DrumPad = { name: string; audioFile: string; key: string };

const DRUMS: DrumPad[] = [
  { name: "Hi Hat", audioFile: "/sounds/hihat.wav", key: "e" },
  { name: "Crash", audioFile: "/sounds/crash.wav", key: "r" },
  { name: "Ride", audioFile: "/sounds/ride.wav", key: "y" },
  { name: "Snare", audioFile: "/sounds/snare.wav", key: "d" },
  { name: "Hi Tom", audioFile: "/sounds/hitom.wav", key: "f" },
  { name: "Middle Tom", audioFile: "/sounds/middletom.wav", key: "g" },
  { name: "Low Tom", audioFile: "/sounds/lowtom.wav", key: "h" },
  { name: "Kick", audioFile: "/sounds/kick.wav", key: "v" },
];

export function Drum() {
  return (
    <div className="Drum">
      {DRUMS.map((drum) => (
        <DrumElement
          key={drum.name}
          triggerKey={drum.key}
          drumElementName={drum.name}
          audioFile={drum.audioFile}
        />
      ))}
    </div>
  );
}
