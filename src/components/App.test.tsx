import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { App } from "./App";

vi.mock("use-sound", () => ({ default: () => [vi.fn()] }));

const PADS = ["Hi Hat", "Crash", "Ride", "Snare", "Hi Tom", "Middle Tom", "Low Tom", "Kick"];

describe("App", () => {
  it("shows the title and a Start button, without drums or footer", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "DrumZ" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Start" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Kick" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Display help" })).not.toBeInTheDocument();
  });

  it("mounts the eight drum pads and the help footer after Start", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "Start" }));

    for (const name of PADS) {
      expect(screen.getByRole("button", { name })).toBeInTheDocument();
    }
    expect(screen.queryByRole("button", { name: "Start" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Display help" })).toBeInTheDocument();
  });

  it("toggles the keyboard shortcuts help", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "Start" }));

    await userEvent.click(screen.getByRole("button", { name: "Display help" }));
    expect(screen.getByText("Keyboard shortcuts")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Reduce help" }));
    expect(screen.queryByText("Keyboard shortcuts")).not.toBeInTheDocument();
  });
});
