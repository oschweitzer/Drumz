import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DrumElement } from "./DrumElement";

const play = vi.fn();
const useSound = vi.fn((_url: string) => [play]);
vi.mock("use-sound", () => ({ default: (url: string) => useSound(url) }));

function renderKick() {
  render(<DrumElement triggerKey="v" drumElementName="Kick" audioFile="/sounds/kick.wav" />);
  return screen.getByRole("button", { name: "Kick" });
}

describe("DrumElement", () => {
  beforeEach(() => {
    play.mockClear();
    useSound.mockClear();
  });

  it("loads its own sample", () => {
    renderKick();
    expect(useSound).toHaveBeenCalledWith("/sounds/kick.wav");
  });

  it("plays when clicked", async () => {
    const pad = renderKick();
    await userEvent.click(pad);
    expect(play).toHaveBeenCalledTimes(1);
  });

  it("plays and lights up on its key, then releases on key up", () => {
    const pad = renderKick();

    fireEvent.keyDown(window, { key: "v" });
    expect(play).toHaveBeenCalledTimes(1);
    expect(pad).toHaveClass("active");

    fireEvent.keyUp(window, { key: "v" });
    expect(pad).not.toHaveClass("active");
  });

  it("ignores the case of the key (caps lock)", () => {
    renderKick();
    fireEvent.keyDown(window, { key: "V" });
    expect(play).toHaveBeenCalledTimes(1);
  });

  it("ignores other keys", () => {
    const pad = renderKick();
    fireEvent.keyDown(window, { key: "d" });
    expect(play).not.toHaveBeenCalled();
    expect(pad).not.toHaveClass("active");
  });

  it("stops listening to the keyboard once unmounted", () => {
    const { unmount } = render(
      <DrumElement triggerKey="v" drumElementName="Kick" audioFile="/sounds/kick.wav" />,
    );
    unmount();
    fireEvent.keyDown(window, { key: "v" });
    expect(play).not.toHaveBeenCalled();
  });
});
