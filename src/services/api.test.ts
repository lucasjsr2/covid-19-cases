import { afterEach, describe, expect, spyOn, test } from 'bun:test';
import axios from 'axios';
import { fetchCovidData } from './api';
import { statesFixture } from '../test-fixtures';

describe('fetchCovidData', () => {
  afterEach(() => {
    (axios.get as unknown as { mockRestore?: () => void }).mockRestore?.();
  });

  test('requests the v2 report and returns the inner data array', async () => {
    const get = spyOn(axios, 'get').mockResolvedValue({ data: { data: statesFixture } });

    const result = await fetchCovidData();

    expect(get).toHaveBeenCalledTimes(1);
    expect(get.mock.calls[0][0]).toBe('https://covid19-brazil-api.now.sh/api/report/v2');
    expect(result).toEqual(statesFixture);
  });

  test('propagates request errors', async () => {
    spyOn(axios, 'get').mockRejectedValue(new Error('network down'));

    await expect(fetchCovidData()).rejects.toThrow('network down');
  });
});
