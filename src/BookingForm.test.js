import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./components/BookingForm";
import { initializeTimes, updateTimes } from "./App";

const mockTimes = ["17:00", "18:00", "19:00"];

test("Renders the BookingForm heading and submit button", () => {
  render(
    <BookingForm
      availableTimes={mockTimes}
      dispatchTimes={jest.fn()}
      submitForm={jest.fn()}
    />
  );

  expect(screen.getByText("Reserve Your Table")).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /make your reservation/i })
  ).toBeDisabled();
});

test("initializeTimes returns a non-empty array of time slots", () => {
  const times = initializeTimes();
  expect(Array.isArray(times)).toBe(true);
  expect(times.length).toBeGreaterThan(0);
});

test("updateTimes returns updated times when dispatched with UPDATE_TIMES", () => {
  const updated = updateTimes([], {
    type: "UPDATE_TIMES",
    date: "2026-12-20",
  });
  expect(Array.isArray(updated)).toBe(true);
  expect(updated.length).toBeGreaterThan(0);
});

test("Shows validation error when guest count exceeds 10", () => {
  render(
    <BookingForm
      availableTimes={mockTimes}
      dispatchTimes={jest.fn()}
      submitForm={jest.fn()}
    />
  );

  const guestInput = screen.getByLabelText(/number of guests/i);
  fireEvent.change(guestInput, { target: { value: "15" } });
  fireEvent.blur(guestInput);

  expect(
    screen.getByText(/maximum 10 guests per online booking/i)
  ).toBeInTheDocument();
});

test("Enables submit button and submits valid form data", () => {
  const handleSubmit = jest.fn();

  render(
    <BookingForm
      availableTimes={mockTimes}
      dispatchTimes={jest.fn()}
      submitForm={handleSubmit}
    />
  );

  fireEvent.change(screen.getByLabelText(/full name/i), {
    target: { value: "Maya Lin" },
  });
  fireEvent.change(screen.getByLabelText(/email address/i), {
    target: { value: "maya@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/number of guests/i), {
    target: { value: "4" },
  });

  const submitBtn = screen.getByRole("button", {
    name: /make your reservation/i,
  });
  expect(submitBtn).toBeEnabled();

  fireEvent.click(submitBtn);
  expect(handleSubmit).toHaveBeenCalledTimes(1);
});
