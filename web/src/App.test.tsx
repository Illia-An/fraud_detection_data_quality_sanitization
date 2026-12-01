import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';
import { resetOnboardingStoreForTests, useOnboardingStore } from './onboarding';

describe('App', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/');
    resetOnboardingStoreForTests();
    useOnboardingStore.setState({
      status: 'dismissed',
      stepId: null,
      completedStepIds: [],
      bootstrapped: true,
    });
  });

  it('renders the application title', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Survey Sanitization');
  });

  it('exposes Documentation in the side menu (How it works lives there)', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: /Documentation/i })).toBeInTheDocument();
    expect(screen.queryByText(/How it works/)).not.toBeInTheDocument();
  });

  it('exposes Planner in the side menu', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: /^Planner$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /TTS Planner/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Kitchen TTS/i })).not.toBeInTheDocument();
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
