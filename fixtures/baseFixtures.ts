import { test as base } from '@playwright/test';
import { createBookingPayload } from '../utils/bookingData';

type TestFixtures = {
  authToken: string;
  createdBookingId: number;
};

export const test = base.extend<TestFixtures>({
  authToken: async ({ request }, use) => {
    const response = await request.post('/auth', {
      data: { username: 'admin', password: 'password123' },
    });
    const body = await response.json();
    await use(body.token);
  },

  createdBookingId: async ({ request }, use) => {
    const response = await request.post('/booking', {
      data: createBookingPayload(),
    });
    const body = await response.json();
    const bookingId: number = body.bookingid;

    await use(bookingId);

    await request.delete(`/booking/${bookingId}`, {
      headers: { Authorization: 'Basic YWRtaW46cGFzc3dvcmQxMjM=' },
    });
  },
});

export { expect } from '@playwright/test';
