import { test as base } from '@playwright/test';

export const API_URL = 'https://covid19-brazil-api.now.sh/api/report/v2';

export const states = [
  {
    uid: 35,
    uf: 'SP',
    state: 'São Paulo',
    cases: 6500000,
    deaths: 180000,
    suspects: 1200,
    refuses: 300,
    datetime: '2023-05-10T12:00:00.000Z',
  },
  {
    uid: 12,
    uf: 'AC',
    state: 'Acre',
    cases: 160000,
    deaths: 2000,
    suspects: 50,
    refuses: 10,
    datetime: '2023-05-10T12:00:00.000Z',
  },
  {
    uid: 41,
    uf: 'PR',
    state: 'Paraná',
    cases: 2900000,
    deaths: 46000,
    suspects: 400,
    refuses: 120,
    datetime: '2023-05-10T12:00:00.000Z',
  },
];

// Every test gets the real app with the external API answered locally,
// so runs are deterministic and work offline.
export const test = base.extend<{ apiFails: boolean }>({
  apiFails: [false, { option: true }],
  page: async ({ page, apiFails }, use) => {
    await page.route(API_URL, (route) =>
      apiFails
        ? route.fulfill({ status: 500, body: 'error' })
        : route.fulfill({ json: { data: states } })
    );
    await use(page);
  },
});

export { expect } from '@playwright/test';
