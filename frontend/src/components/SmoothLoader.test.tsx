// Runtime validation coverage for the accessible animated loading indicator.
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SmoothLoader } from './SmoothLoader';

describe('SmoothLoader', () => {
  it('renders an accessible loading status', () => {
    const markup = renderToStaticMarkup(<SmoothLoader />);

    expect(markup).toContain('role="status"');
    expect(markup).toContain('aria-label="Loading"');
  });

  it('supports a custom indicator size', () => {
    const markup = renderToStaticMarkup(<SmoothLoader size={20} />);

    expect(markup).toContain('width:20px;height:20px');
  });
});
