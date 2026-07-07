import { test, expect, describe } from "vitest";
import { render, screen } from "@testing-library/react";

import Main from "./Main";

describe("Main component", () => {
  test("display the text", () => {
    render(<Main />);
    expect(screen.getByText("One does not simply")).toBeInTheDocument();
    expect(screen.getByText("Walk into Mordor")).toBeInTheDocument();
  });

  test("display the image", () => {
    render(<Main />);
    expect(screen.getByRole("img").src).toBe(
      "https://i.imgflip.com/1bij.jpg",
    );
  });

  test("display the labels for top and bottom text", ()=>{
    render(<Main />);
    expect(screen.getByText("Top Text")).toBeInTheDocument()
    expect(screen.getByText("Bottom Text")).toBeInTheDocument()
  })

  test("display the placeholder texts", () => {
    render(<Main />);
    expect(
      screen.getByPlaceholderText("One does not simply"),
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Walk into Mordor")).toBeInTheDocument();
  });

  test("display the button text", () => {
    render(<Main />);
    expect(screen.getByRole("button").textContent).toBe("Get a new meme image 🖼")
  })
});
