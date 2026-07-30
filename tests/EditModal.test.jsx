import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import EditModal from '../src/components/EditModal';

describe('EditModal', () => {
  it('calls onSave with normalized data', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();

    render(
      <EditModal
        item={{ id: '1', originalUrl: 'old.com', alias: 'old' }}
        onClose={() => {}}
        onSave={onSave}
        clearError={() => {}}
      />
    );

    const input = screen.getByLabelText(/original url/i);
    await user.clear(input);
    await user.type(input, 'https://example.com');
    await user.click(screen.getByRole('button', { name: /save changes/i }));

    expect(onSave).toHaveBeenCalledWith('1', 'https://example.com', 'old');
  });
});
