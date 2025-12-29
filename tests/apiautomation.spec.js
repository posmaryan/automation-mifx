const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://reqres.in/api/users';

test.describe('Reqres Users API - Page parameter scenarios', () => {

  // 1️⃣ Valid request with page=2
  test('Valid request with page=2', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=2`);
    expect(res.status()).toBe(200); // Pastikan status 200
  });

  // 2️⃣ Validate response structure
  test('Validate response structure', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=2`);
    const body = await res.json();
    
    // Pastikan semua property ada
    expect(body).toHaveProperty('page');
    expect(body).toHaveProperty('per_page');
    expect(body).toHaveProperty('total');
    expect(body).toHaveProperty('total_pages');
    expect(body).toHaveProperty('data');
    expect(body).toHaveProperty('support');
  });

  // 3️⃣ Validate page value
  test('Validate page value', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=2`);
    const body = await res.json();
    expect(body.page).toBe(2);
  });

  // 4️⃣ Validate data is array
  test('Validate data is array', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=2`);
    const body = await res.json();
    expect(Array.isArray(body.data)).toBe(true);
  });

  // 5️⃣ Validate user object structure
  test('Validate user object structure', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=2`);
    const body = await res.json();
    const user = body.data[0];

    // Pastikan property user ada
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('email');
    expect(user).toHaveProperty('first_name');
    expect(user).toHaveProperty('last_name');
    expect(user).toHaveProperty('avatar');
  });

  // 6️⃣ Validate data type of user fields
  test('Validate data type of user fields', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=2`);
    const body = await res.json();
    const user = body.data[0];

    expect(typeof user.id).toBe('number');
    expect(typeof user.email).toBe('string');
    expect(typeof user.first_name).toBe('string');
    expect(typeof user.last_name).toBe('string');
    expect(typeof user.avatar).toBe('string');
  });

  // 7️⃣ Validate per_page value
  test('Validate per_page value', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=2`);
    const body = await res.json();
    expect(body.per_page).toBeGreaterThan(0);
  });

  // 8️⃣ Validate total_pages value
  test('Validate total_pages value', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=2`);
    const body = await res.json();
    expect(body.total_pages).toBeGreaterThan(0);
  });

  // 9️⃣ Access next page
  test('Access next page', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=3`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.page).toBe(3);
  });

  // 🔟 Access last page
  test('Access last page', async ({ request }) => {
    const firstRes = await request.get(`${BASE_URL}?page=2`);
    const firstBody = await firstRes.json();
    const lastPage = firstBody.total_pages;

    const lastRes = await request.get(`${BASE_URL}?page=${lastPage}`);
    expect(lastRes.status()).toBe(200);
    const lastBody = await lastRes.json();
    expect(lastBody.page).toBe(lastPage);
  });

  // 11️⃣ Page value zero
  test('Page value zero', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=0`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.length).toBe(0);
  });

  // 12️⃣ Negative page value
  test('Negative page value', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=-1`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.length).toBe(0);
  });

  // 13️⃣ Large page value
  test('Large page value', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=999`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.length).toBe(0);
  });

  // 14️⃣ Page as string
  test('Page as string', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=abc`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.length).toBe(0);
  });

  // 15️⃣ Page with special characters
  test('Page with special characters', async ({ request }) => {
    const res = await request.get(`${BASE_URL}?page=!@#`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.data.length).toBe(0);
  });

});