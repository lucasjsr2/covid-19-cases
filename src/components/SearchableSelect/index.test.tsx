import { describe, expect, test } from 'bun:test';
import { render, screen } from '@testing-library/react';
import SearchableSelect from '.';

const options = [
  { key: 12, value: 'Acre', label: 'Acre' },
  { key: 41, value: 'Paraná', label: 'Paraná' },
  { key: 35, value: 'São Paulo', label: 'São Paulo' },
];

describe('SearchableSelect', () => {
  test('trigger shows the label and the current value', () => {
    render(
      <SearchableSelect options={options} value="Paraná" onChange={() => {}} label="Estado" />
    );

    const trigger = screen.getByRole('button', { name: 'Estado: Paraná' });
    expect(trigger.getAttribute('aria-haspopup')).toBe('dialog');
    expect(trigger.textContent).toContain('Paraná');
  });

  test('uses the default label when none is given', () => {
    render(<SearchableSelect options={options} value="Acre" onChange={() => {}} />);

    expect(screen.getByRole('button', { name: 'Selecionar: Acre' })).toBeTruthy();
  });

  // Opening the IonModal and picking an option is covered in e2e/home.spec.ts:
  // Ionic's modal web component needs a real browser.
});
