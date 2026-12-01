import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

vi.mock('./components/layout/ApiStatusChip', () => ({
  ApiStatusChip: () => null,
}));

vi.mock('./components/SampleDataPanel', () => ({
  SampleDataPanel: () => null,
}));

describe('App', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/');
  });

  it('renders the application title', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Survey Sanitization');
  });

  it('omits Documentation and preserves primary navigation links', () => {
    render(<App />);
    expect(screen.queryByRole('link', { name: /Documentation/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Sanitization$/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /^Planner$/i })).toHaveAttribute(
      'href',
      '/planner',
    );
    expect(screen.getByRole('link', { name: /TTS Planner/i })).toHaveAttribute(
      'href',
      '/planner-tts',
    );
    expect(screen.queryByRole('link', { name: /Kitchen TTS/i })).not.toBeInTheDocument();
    expect(screen.getAllByText('About PoC').length).toBeGreaterThan(0);
  });

  it('does not render Product Tour controls or UI', () => {
    render(<App />);

    expect(screen.queryByTestId('nav-restart-tour')).not.toBeInTheDocument();
    expect(screen.queryByTestId('onboarding-tour-card')).not.toBeInTheDocument();
    expect(screen.queryByTestId('onboarding-spotlight')).not.toBeInTheDocument();
    expect(screen.queryByText(/Product tour|Step \d+ of \d+/i)).not.toBeInTheDocument();
  });

  it('redirects the retired Documentation route to sanitization', async () => {
    window.history.pushState({}, '', '/documentation');
    render(<App />);

    await waitFor(() => {
      expect(window.location.pathname).toBe('/');
    });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Survey Sanitization',
    );
    expect(screen.queryByText('Research reports')).not.toBeInTheDocument();
  });

  it('redirects the removed Kitchen route to sanitization', async () => {
    window.history.pushState({}, '', '/tts-kitchen');
    render(<App />);

    await waitFor(() => {
      expect(window.location.pathname).toBe('/');
    });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Survey Sanitization',
    );
  });
});
