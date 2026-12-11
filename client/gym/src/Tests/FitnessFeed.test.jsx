import React from "react";
import "@testing-library/jest-dom";
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import FitnessFeed from "../Components/FitnessFeed";


describe("FitnessFeed", () => {
  it("should render the FitnessFeed component", () => {
    render(<FitnessFeed />);

    const heading = screen.getByRole("heading", { level: 1 });

    expect(heading).toBeInTheDocument();
  });

  it("should display the welcome message", () => {
    render(<FitnessFeed />);

    const text = screen.getByText(/Welcome to GymBuddy/i);

    expect(text).toBeInTheDocument();
  });
  it("should display the workout heading", () => {
  render(<FitnessFeed />);

  const heading = screen.getByRole("heading", {
    name: /Find Your Workout/i,
  });

  expect(heading).toBeInTheDocument();
});
it("should display the muscle group selection", () => {
  render(<FitnessFeed />);

  const muscleSelect = screen.getByLabelText("Select Muscle Group");

  expect(muscleSelect).toBeInTheDocument();
});
it("should display the gender options", () => {
  render(<FitnessFeed />);

  const maleOption = screen.getByLabelText("Male");
  const femaleOption = screen.getByLabelText("Female");

  expect(maleOption).toBeInTheDocument();
  expect(femaleOption).toBeInTheDocument();
});
it("should display the show workout button", () => {
  render(<FitnessFeed />);

  const button = screen.getByRole("button", {
    name: /SHOW WORKOUT/i,
  });

  expect(button).toBeInTheDocument();
});
it("should display an error when no options are selected", () => {
  render(<FitnessFeed />);

  const button = screen.getByRole("button", {
    name: /SHOW WORKOUT/i,
  });

  fireEvent.click(button);

  const error = screen.getByText(
    "Please select a muscle and your gender."
  );

  expect(error).toBeInTheDocument();
});
it("should display the selected workout", () => {
  render(<FitnessFeed />);

  const muscleSelect = screen.getByLabelText("Select Muscle Group");
  fireEvent.change(muscleSelect, {
    target: { value: "CHEST" },
  });

  const maleOption = screen.getByLabelText("Male");
  fireEvent.click(maleOption);

  const button = screen.getByRole("button", {
    name: /SHOW WORKOUT/i,
  });
  fireEvent.click(button);

  expect(
    screen.getByRole("heading", { name: "Barbell Bench Press" })
  ).toBeInTheDocument();
});
});