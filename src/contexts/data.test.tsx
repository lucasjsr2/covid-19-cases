import { afterEach, describe, expect, spyOn, test } from 'bun:test';
import { render, screen, waitFor } from '@testing-library/react';
import * as api from '../services/api';
import { CovidProvider, useCovid } from './data';
import { statesFixture } from '../test-fixtures';

const Probe = () => {
  const { stateData, selectedState, isLoading, error } = useCovid();
  return (
    <div>
      <span data-testid="loading">{String(isLoading)}</span>
      <span data-testid="selected">{selectedState}</span>
      <span data-testid="error">{error ?? ''}</span>
      <span data-testid="order">{stateData.map((s) => s.uf).join(',')}</span>
    </div>
  );
};

describe('CovidProvider', () => {
  afterEach(() => {
    (api.fetchCovidData as unknown as { mockRestore?: () => void }).mockRestore?.();
  });

  test('starts loading with Acre selected, then exposes states sorted by name', async () => {
    spyOn(api, 'fetchCovidData').mockResolvedValue(statesFixture);

    render(
      <CovidProvider>
        <Probe />
      </CovidProvider>
    );

    expect(screen.getByTestId('loading').textContent).toBe('true');
    expect(screen.getByTestId('selected').textContent).toBe('Acre');

    await waitFor(() => expect(screen.getByTestId('loading').textContent).toBe('false'));
    expect(screen.getByTestId('order').textContent).toBe('AC,PR,SP');
    expect(screen.getByTestId('error').textContent).toBe('');
  });

  test('exposes a friendly error when the request fails', async () => {
    spyOn(api, 'fetchCovidData').mockRejectedValue(new Error('boom'));

    render(
      <CovidProvider>
        <Probe />
      </CovidProvider>
    );

    await waitFor(() => expect(screen.getByTestId('loading').textContent).toBe('false'));
    expect(screen.getByTestId('error').textContent).toBe(
      'Falha ao carregar dados. Tente novamente mais tarde.'
    );
    expect(screen.getByTestId('order').textContent).toBe('');
  });
});
