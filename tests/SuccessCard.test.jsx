import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import SuccessCard from '../src/components/SuccessCard';

describe('SuccessCard', () => {
  beforeEach(() => {
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('copies the shortened URL when the copy button is clicked', async () => {
    const user = userEvent.setup();
    const clipboardWriteText = vi.spyOn(navigator.clipboard, 'writeText');

    render(<SuccessCard url="https://example.com/abc" />);

    await user.click(screen.getByRole('button', { name: /copy/i }));

    expect(clipboardWriteText).toHaveBeenCalledWith('https://example.com/abc');
  });
});
