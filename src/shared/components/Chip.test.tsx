import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Chip } from './Chip';

describe('Chip', () => {
  it('announces its selected state', () => {
    render(<Chip selected>Gentil</Chip>);

    expect(screen.getByRole('button', { name: 'Gentil', pressed: true })).toBeVisible();
  });
});
