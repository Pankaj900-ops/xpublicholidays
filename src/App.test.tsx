import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders public holidays heading", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /public holidays/i })
  ).toBeInTheDocument();
});
