import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Counter from "./Counter";
import { describe, it, expect } from "vitest";

describe("test rendering of the counter component", () => {
    it("should render the counter component", () => {
        render(<Counter />);
        const counterElement = screen.getByTestId("counter");
        expect(counterElement).toBeInTheDocument();
    });

    it("should render the increment button component with enable state", () => {
        render(<Counter />);
        const incrementButtonElement = screen.getByTestId("increment-button");
        expect(incrementButtonElement).toBeInTheDocument();
        expect(incrementButtonElement).toBeEnabled();
    });

    it("should render the decrement button component with disable state", () => {
        render(<Counter />);
        const decrementButtonElement = screen.getByTestId("decrement-button");
        expect(decrementButtonElement).toBeInTheDocument();
        expect(decrementButtonElement).toBeDisabled();
    });

    it("should have the initial count as 0", () => {
        render(<Counter />);
        const counterElement = screen.getByTestId("counter");
        expect(counterElement).toHaveTextContent(0);
    });

    it("should increment the counter when increment button is clicked", () => {
        render(<Counter />);
        const incrementButtonElement = screen.getByTestId("increment-button");
        const counterElement = screen.getByTestId("counter");
        expect(counterElement).toHaveTextContent(0);
        fireEvent.click(incrementButtonElement);
        expect(counterElement).toHaveTextContent(1);
    });

    it("should decrement the counter when decrement button is clicked", () => {
        render(<Counter />);
        const incrementButtonElement = screen.getByTestId("increment-button");
        const decrementButtonElement = screen.getByTestId("decrement-button");
        const counterElement = screen.getByTestId("counter");
        expect(counterElement).toHaveTextContent(0);
        fireEvent.click(incrementButtonElement);
        expect(counterElement).toHaveTextContent(1);
        fireEvent.click(decrementButtonElement);
        expect(counterElement).toHaveTextContent(0);
    });

    it("should not decrement the counter when decrement button is clicked and counter is at 0", () => {
        render(<Counter />);
        const decrementButtonElement = screen.getByTestId("decrement-button");
        const counterElement = screen.getByTestId("counter");
        expect(counterElement).toHaveTextContent(0);
        fireEvent.click(decrementButtonElement);
        expect(counterElement).toHaveTextContent(0);
    });
});