import { afterEach, describe, expect, spyOn, test } from 'bun:test';
import { act, render, screen } from '@testing-library/react';
import * as api from '../../services/api';
import { CovidProvider } from '../../contexts/data';
import Cards from '.';
import { statesFixture } from '../../test-fixtures';

describe('Cards', () => {
  afterEach(() => {
    (api.fetchCovidData as unknown as { mockRestore?: () => void }).mockRestore?.();
  });

  test('shows the four stats of the selected state in pt-BR format', async () => {
    spyOn(api, 'fetchCovidData').mockResolvedValue(statesFixture);

    render(
      <CovidProvider>
        <Cards />
      </CovidProvider>
    );

    expect(await screen.findByText('160.000')).toBeTruthy();
    expect(screen.getByText('2.000')).toBeTruthy();
    expect(screen.getByText('50')).toBeTruthy();
    expect(screen.getByText('10')).toBeTruthy();
    for (const label of ['Confirmados', 'Mortes', 'Suspeitos', 'Recuperados']) {
      expect(screen.getByText(label)).toBeTruthy();
    }
    expect(screen.getByText('Atualizado em 10/05/2023')).toBeTruthy();
  });

  test('renders nothing when the selected state is missing from the data', async () => {
    spyOn(api, 'fetchCovidData').mockResolvedValue(statesFixture.filter((s) => s.state !== 'Acre'));

    const { container } = render(
      <CovidProvider>
        <Cards />
      </CovidProvider>
    );

    await act(async () => {});
    expect(container.querySelector('.stats-container')).toBeNull();
  });
});
