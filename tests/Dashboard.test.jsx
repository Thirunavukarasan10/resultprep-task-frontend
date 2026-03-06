import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Dashboard from "../src/pages/Dashboard.jsx";

jest.mock("../src/services/api.js", () => ({
  getTasks: jest.fn(() => Promise.resolve({ data: [] })),
  createTask: jest.fn(),
  updateTask: jest.fn(),
  deleteTask: jest.fn(),
}));

function renderWithRouter(ui) {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
}

describe("Dashboard page", () => {
  test("renders dashboard heading and empty state", async () => {
    renderWithRouter(<Dashboard />);

    expect(
      screen.getByRole("heading", { name: /good to see you here/i })
    ).toBeInTheDocument();

    const emptyText = await screen.findByText(/no tasks yet/i);
    expect(emptyText).toBeInTheDocument();
  });
});

