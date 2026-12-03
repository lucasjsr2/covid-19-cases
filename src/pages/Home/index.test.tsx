import { afterEach, describe, expect, spyOn, test } from 'bun:test';
import { render, screen } from '@testing-library/react';
import * as api from '../../services/api';
import { CovidProvider } from '../../contexts/data';
import Home from '.';
import { statesFixture } from '../../test-fixtures';

const renderHome = () =>
  render(
    <CovidProvider>
      <Home />
    </CovidProvider>
  );

describe('Home', () => {
  afterEach(() => {
    (api.fetchCovidData as unknown as { mockRestore?: () => void }).mockRestore?.();
  });

  test('shows the header and, once loaded, the selector and the stats', async () => {
    spyOn(api, 'fetchCovidData').mockResolvedValue(statesFixture);

    renderHome();

    expect(screen.getByRole('heading', { name: 'COVID-19 Brasil' })).toBeTruthy();
    expect(await screen.findByRole('button', { name: 'Estado: Acre' })).toBeTruthy();
    expect(screen.getByText('160.000')).toBeTruthy();
  });

  test('shows the error message and hides the stats when loading fails', async () => {
    spyOn(api, 'fetchCovidData').mockRejectedValue(new Error('offline'));

    renderHome();

    expect(
      await screen.findByText('Falha ao carregar dados. Tente novamente mais tarde.')
    ).toBeTruthy();
    expect(screen.queryByText('Confirmados')).toBeNull();
  });
});
