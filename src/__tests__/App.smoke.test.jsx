import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App.jsx';

describe('App smoke test', () => {
  it('renders the application title', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /電脳忍法帖/ })).toBeInTheDocument();
  });
});
