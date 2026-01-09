export const API_URL = '/admin/admin_api';

export async function apiGet(url) {
  const response = await fetch(API_URL + url, {
    credentials: 'include',
  });
  return await response.json();
}

export async function apiPost(url, data) {
  const response = await fetch(API_URL + url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(data),
  });
  return await response.json();
}

export async function apiPostForm(url, formData) {
  const response = await fetch(API_URL + url, {
    method: 'POST',
    body: formData,
    credentials: 'include',
  });

  return await response.json();
}
