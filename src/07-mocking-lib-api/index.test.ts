// Uncomment the code below and write your tests
import axios from 'axios';
import { throttledGetDataFromApi } from './index';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

jest.mock('axios').mock('lodash', () => ({
  ...jest.requireActual<typeof import('lodash')>('lodash'),
  throttle: jest.fn((fn) => fn),
}));

describe('throttledGetDataFromApi', () => {
  const fakeData = 'fakedata';

  beforeEach(() => {
    axios.create = jest.fn(() => axios);
    (axios.get as jest.Mock).mockImplementation(() =>
      Promise.resolve({ data: fakeData }),
    );
  });

  test('should create instance with provided base url', async () => {
    await throttledGetDataFromApi('');
    expect(axios.create).toHaveBeenCalledWith({ baseURL: BASE_URL });
  });

  test('should perform request to correct provided url', async () => {
    await throttledGetDataFromApi(fakeData);
    expect(axios.get).toHaveBeenCalledWith(fakeData);
  });

  test('should return response data', async () => {
    expect(await throttledGetDataFromApi('')).toBe(fakeData);
  });
});
