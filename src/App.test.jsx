import { test, expect, describe, beforeEach } from "vitest";
import { userEvent } from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";

import App from "./App";

describe("App component", () => {
  beforeEach(() => {
    render(<App />);
  });
  test("updates the top text", async () => {
    // Arrange
    const user = userEvent.setup();
    const topTextbox = screen.getAllByRole("textbox")[0];

    // Act
    await user.clear(topTextbox);
    await user.type(topTextbox, "A coder does not simply");

    // Assert
    expect(screen.getByText(/a coder does not simply/i)).toBeInTheDocument();
  });

  test("updates the bottom text", async () => {
    //Arrange
    const user = userEvent.setup();
    const bottomTextbox = screen.getAllByRole("textbox")[1];

    // Act
    await user.clear(bottomTextbox);
    await user.type(bottomTextbox, "Code without coffee");

    // Assert
    expect(screen.getByText(/code without coffee/i)).toBeInTheDocument();
  });

  test("display the image", async () => {
    // Arrange
    const user = userEvent.setup();
    const imageBtn = screen.getByRole("button", {
      name: /Get a new meme image/i,
    });

    // Act
    await user.click(imageBtn);

    // Assert
    const memeImg = await screen.getAllByRole("img")[1];
    expect(memeImg).toHaveAttribute(
      "src",
      "https://i.imgflip.com/1c1uej.jpg",
    );
  });
});
