const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function getUsers() {
  const response = await fetch(`${BASE_URL}/redeemer`);
  if (!response.ok) throw new Error("Failed to fetch users");
  const data = await response.json();
  return Array.isArray(data) ? data : [];
}
export async function getUser(id) {
  const response = await fetch(`${BASE_URL}/redeemer/${id}`);
  if (!response.ok) throw new Error(`Failed to fetch user with id ${id}`);
  const data = await response.json();
  return data || null;
}
export async function updateUser(id, payload) {
  const res = await fetch(`${BASE_URL}/redeemer/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error(`Failed to update user with id ${id}`);
  return res.json();
}
