import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
import TodoList from "./TodoList";

describe("Lifting State Up 6 - Todo App", () => {
  test("renders Parent Component, Child Component, and initial todo items with Complete buttons", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Parent Component" })
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { level: 2, name: "Child Component" })
    ).toBeTruthy();

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(items[0].textContent).toContain("Learn React");
    expect(items[1].textContent).toContain("Build a React app");
    expect(items[2].textContent).toContain("Deploy the React app");

    const buttons = screen.getAllByRole("button", { name: /^Complete/ });
    expect(buttons).toHaveLength(3);
  });

  test("clicking Complete updates parent todos state and removes only that item's Complete button", () => {
    render(<App />);

    fireEvent.click(
      screen.getByRole("button", { name: "Complete Learn React" })
    );

    expect(
      screen.queryByRole("button", { name: "Complete Learn React" })
    ).toBeNull();
    expect(screen.getAllByRole("button", { name: /^Complete/ })).toHaveLength(
      2
    );
    expect(screen.getByText("Learn React")).toBeTruthy();

    fireEvent.click(
      screen.getByRole("button", { name: "Complete Build a React app" })
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Complete Deploy the React app" })
    );

    expect(screen.queryAllByRole("button", { name: /^Complete/ })).toHaveLength(
      0
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  test("TodoList hides Complete button for already completed items and calls handleComplete with item id", () => {
    const handleComplete = jest.fn();
    const todos = [
      { id: 10, text: "Done task", completed: true },
      { id: 20, text: "Pending task", completed: false },
    ];

    render(<TodoList todos={todos} handleComplete={handleComplete} />);

    expect(
      screen.queryByRole("button", { name: "Complete Done task" })
    ).toBeNull();

    const pendingBtn = screen.getByRole("button", {
      name: "Complete Pending task",
    });
    expect(pendingBtn.textContent).toBe("Complete");
    fireEvent.click(pendingBtn);

    expect(handleComplete).toHaveBeenCalledTimes(1);
    expect(handleComplete).toHaveBeenCalledWith(20);
  });
});
