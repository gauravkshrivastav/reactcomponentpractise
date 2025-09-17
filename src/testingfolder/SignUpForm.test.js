import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import SignUpForm from "./SignUpForm";

describe("SignUpForm", () => {
  test("renders all form fields and submit button", () => {
    render(<SignUpForm />);
    expect(screen.getByLabelText(/First Name:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Last Name:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Gender:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Date of Birth:/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument();
  });

  test("allows users to fill out the form", () => {
    render(<SignUpForm />);

    fireEvent.change(screen.getByLabelText(/First Name:/i), {
      target: { value: "John" },
    });
    fireEvent.change(screen.getByLabelText(/Last Name:/i), {
      target: { value: "Doe" },
    });
    fireEvent.change(screen.getByLabelText(/Gender:/i), {
      target: { value: "Male" },
    });
    fireEvent.change(screen.getByLabelText(/Date of Birth:/i), {
      target: { value: "1990-01-01" },
    });

    expect(screen.getByLabelText(/First Name:/i).value).toBe("John");
    expect(screen.getByLabelText(/Last Name:/i).value).toBe("Doe");
    expect(screen.getByLabelText(/Gender:/i).value).toBe("Male");
    expect(screen.getByLabelText(/Date of Birth:/i).value).toBe("1990-01-01");
  });

  test("shows success message on valid form submission", () => {
    render(<SignUpForm />);

    fireEvent.change(screen.getByLabelText(/First Name:/i), {
      target: { value: "John" },
    });
    fireEvent.change(screen.getByLabelText(/Last Name:/i), {
      target: { value: "Doe" },
    });
    fireEvent.change(screen.getByLabelText(/Gender:/i), {
      target: { value: "Male" },
    });
    fireEvent.change(screen.getByLabelText(/Date of Birth:/i), {
      target: { value: "1990-01-01" },
    });

    fireEvent.click(screen.getByRole("button", { name: /submit/i }));

    expect(screen.getByText(/form submitted successfully!/i)).toBeInTheDocument();
  });

  test("does not submit the form with incomplete fields", () => {
    render(<SignUpForm />);

    fireEvent.change(screen.getByLabelText(/First Name:/i), {
      target: { value: "John" },
    });

    fireEvent.click(screen.getByRole("button", { name: /submit/i }));

    expect(screen.queryByText(/form submitted successfully!/i)).not.toBeInTheDocument();
  });
});
