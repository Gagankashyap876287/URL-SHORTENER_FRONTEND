import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import UrlForm from '../src/components/UrlForm';

describe('UrlForm', () => {
  it('submits a normalized URL and alias', async () => {
    const user = userEvent.setup();
    const onUrlCreated = vi.fn();

    render(<UrlForm onUrlCreated={onUrlCreated} clearError={() => {}} />);

    await user.type(screen.getByPlaceholderText(/https:\/\/www\.example\.com/i), 'example.com');
    await user.type(screen.getByPlaceholderText(/my-custom-alias/i), 'demo');
    await user.click(screen.getByRole('button', { name: /shorten url/i }));

    expect(onUrlCreated).toHaveBeenCalledWith('https://example.com', 'demo');
  });

  it('shows an error for invalid URL input', async () => {
    const user = userEvent.setup();

    render(<UrlForm onUrlCreated={() => {}} clearError={() => {}} />);

    await user.type(screen.getByPlaceholderText(/https:\/\/www\.example\.com/i), 'not-a-url');
    await user.click(screen.getByRole('button', { name: /shorten url/i }));

    expect(screen.getByText(/please enter a valid url/i)).toBeInTheDocument();
  });
});
