import { test, expect } from '../fixtures/baseFixtures';
import { createBookingPayload } from '../utils/bookingData';
import { BookingListSchema, BookingSchema, BookingResponseSchema } from '../utils/schemas';

test.describe('Booking - Read', () => {
  test('GET /booking returns list of booking IDs', async ({ request }) => {
    const response = await request.get('/booking');
    expect(response.status()).toBe(200);
    const body = await response.json();
    const result = BookingListSchema.safeParse(body);
    expect(result.success, result.error?.message).toBe(true);
    expect(body.length).toBeGreaterThan(0);
  });

  test('GET /booking/:id returns booking details', async ({ request, createdBookingId }) => {
    const response = await request.get(`/booking/${createdBookingId}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    const result = BookingSchema.safeParse(body);
    expect(result.success, result.error?.message).toBe(true);
  });

  test('GET /booking/:id returns 404 for non-existent booking', async ({ request }) => {
    const response = await request.get('/booking/999999999');
    expect(response.status()).toBe(404);
  });

  test('GET /booking filters by firstname', async ({ request, createdBookingId }) => {
    const response = await request.get('/booking', {
      params: { firstname: 'John' },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    const result = BookingListSchema.safeParse(body);
    expect(result.success, result.error?.message).toBe(true);
    const ids = body.map((b: { bookingid: number }) => b.bookingid);
    expect(ids).toContain(createdBookingId);
  });
});

test.describe('Booking - Create', () => {
  test('POST /booking creates a new booking', async ({ request }) => {
    const payload = createBookingPayload();
    const response = await request.post('/booking', { data: payload });
    expect(response.status()).toBe(200);
    const body = await response.json();
    const result = BookingResponseSchema.safeParse(body);
    expect(result.success, result.error?.message).toBe(true);
    expect(body.booking.firstname).toBe(payload.firstname);
    expect(body.booking.lastname).toBe(payload.lastname);
    expect(body.booking.totalprice).toBe(payload.totalprice);
    expect(body.booking.depositpaid).toBe(payload.depositpaid);

    await request.delete(`/booking/${body.bookingid}`, {
      headers: { Authorization: 'Basic YWRtaW46cGFzc3dvcmQxMjM=' },
    });
  });

  test('POST /booking creates booking with minimum required fields', async ({ request }) => {
    const payload = createBookingPayload({ additionalneeds: undefined });
    const response = await request.post('/booking', { data: payload });
    expect(response.status()).toBe(200);
    const body = await response.json();
    const result = BookingResponseSchema.safeParse(body);
    expect(result.success, result.error?.message).toBe(true);

    await request.delete(`/booking/${body.bookingid}`, {
      headers: { Authorization: 'Basic YWRtaW46cGFzc3dvcmQxMjM=' },
    });
  });
});

test.describe('Booking - Update', () => {
  test('PUT /booking/:id fully updates a booking', async ({ request, createdBookingId, authToken }) => {
    const updated = createBookingPayload({ firstname: 'Jane', lastname: 'Smith', totalprice: 300 });
    const response = await request.put(`/booking/${createdBookingId}`, {
      data: updated,
      headers: { Cookie: `token=${authToken}` },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    const result = BookingSchema.safeParse(body);
    expect(result.success, result.error?.message).toBe(true);
    expect(body.firstname).toBe('Jane');
    expect(body.lastname).toBe('Smith');
    expect(body.totalprice).toBe(300);
  });

  test('PUT /booking/:id returns 403 without auth', async ({ request, createdBookingId }) => {
    const response = await request.put(`/booking/${createdBookingId}`, {
      data: createBookingPayload({ firstname: 'Unauthorized' }),
    });
    expect(response.status()).toBe(403);
  });

  test('PATCH /booking/:id partially updates a booking', async ({ request, createdBookingId, authToken }) => {
    const response = await request.patch(`/booking/${createdBookingId}`, {
      data: { firstname: 'Patched' },
      headers: { Cookie: `token=${authToken}` },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    const result = BookingSchema.safeParse(body);
    expect(result.success, result.error?.message).toBe(true);
    expect(body.firstname).toBe('Patched');
  });

  test('PATCH /booking/:id returns 403 without auth', async ({ request, createdBookingId }) => {
    const response = await request.patch(`/booking/${createdBookingId}`, {
      data: { firstname: 'Unauthorized' },
    });
    expect(response.status()).toBe(403);
  });
});

test.describe('Booking - Delete', () => {
  test('DELETE /booking/:id deletes a booking', async ({ request, authToken }) => {
    const createResponse = await request.post('/booking', {
      data: createBookingPayload(),
    });
    const { bookingid } = await createResponse.json();

    const deleteResponse = await request.delete(`/booking/${bookingid}`, {
      headers: { Cookie: `token=${authToken}` },
    });
    expect(deleteResponse.status()).toBe(201);

    const getResponse = await request.get(`/booking/${bookingid}`);
    expect(getResponse.status()).toBe(404);
  });

  test('DELETE /booking/:id returns 403 without auth', async ({ request, createdBookingId }) => {
    const response = await request.delete(`/booking/${createdBookingId}`);
    expect(response.status()).toBe(403);
  });
});
