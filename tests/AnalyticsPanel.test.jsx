import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AnalyticsPanel from '../src/components/AnalyticsPanel';

describe('AnalyticsPanel', () => {
  it('shows empty-state text when no URL is selected', () => {
    render(<AnalyticsPanel activeUrl={null} onBackToAll={() => {}} />);

    expect(screen.getByText(/select a url from the list to view its real-time analytics breakout/i)).toBeInTheDocument();
  });

  it('renders analytics rows when data is provided', () => {
    render(
      <AnalyticsPanel
        activeUrl={{ alias: 'demo', clicks: 3, analytics: [{ date: '2024-01-01', clicks: 2 }] }}
        onBackToAll={() => {}}
      />
    );

    expect(screen.getByText(/analytics:/i)).toBeInTheDocument();
    expect(screen.getByText(/demo/i)).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });
});
