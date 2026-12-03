import { StateData } from './types';

export const statesFixture: StateData[] = [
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
