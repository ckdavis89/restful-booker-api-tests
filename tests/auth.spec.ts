import { test, expect } from '@playwright/test';
import { AuthSuccessSchema } from '../utils/schemas';

test.describe('Auth', () => {
  test('POST /auth returns token with valid credentials', async ({ request }) => {
    const response = await request.post('/auth', {
      data: { username: 'admin', password: 'password123' },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    const result = AuthSuccessSchema.safeParse(body);
    expect(result.success, result.error?.message).toBe(true);
  });

  test('POST /auth returns bad credentials with invalid password', async ({ request }) => {
    const response = await request.post('/auth', {
      data: { username: 'admin', password: 'wrongpassword' },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.reason).toBe('Bad credentials');
  });

  test('POST /auth returns bad credentials with invalid username', async ({ request }) => {
    const response = await request.post('/auth', {
      data: { username: 'nobody', password: 'password1' },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.reason).toBe('Bad credentials');
  });
});
