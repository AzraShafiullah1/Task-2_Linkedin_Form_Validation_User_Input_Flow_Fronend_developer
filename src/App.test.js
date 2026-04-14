import { render, screen } from '@testing-library/react';
import App from './App';

test('renders advanced registration heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Advanced Registration/i);
  expect(headingElement).toBeInTheDocument();
});
