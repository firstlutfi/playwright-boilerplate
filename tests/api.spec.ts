
import { test, expect } from '@playwright/test';
import { UsersApi } from '../src/api/users.api';

test.describe('Users API', () => {
  test('GET user returns user details', async ({ request }) => {
    const usersApi = new UsersApi(request);

    const response = await usersApi.getUser(1);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.name).toBeTruthy();
    expect(body.email).toContain('@');
  });

  test('POST user creates a user', async ({ request }) => {
    const usersApi = new UsersApi(request);

    const payload = {
      name: 'Lutfi Test',
      username: 'lutfitest',
      email: 'lutfitest@example.com',
    };

    const response = await usersApi.createUser(payload);

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.name).toBe(payload.name);
    expect(body.username).toBe(payload.username);
    expect(body.email).toBe(payload.email);
  });

  test('GET unknown user returns empty object', async ({ request }) => {
    const usersApi = new UsersApi(request);

    const response = await usersApi.getUser(9999);

    expect(response.status()).toBe(404);
  });
});
