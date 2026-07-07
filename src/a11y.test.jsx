import { test, expect, describe } from "vitest";

import { render, screen } from "@testing-library/react";

import App from "./App";

describe("Accessibility", () => {
  test("ensures troll face image is accessible", () => {
    render(<App />);

    expect(screen.getByAltText(/troll face/i)).toBeInTheDocument();
  });

  test("ensures the meme image is accessible", () => {
    render(<App />);

    expect(screen.getByAltText(/one does not simply/i)).toBeInTheDocument();
  });


})

