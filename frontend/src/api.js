const BASE_URL = import.meta.env.VITE_BASE_URL || "http://localhost:3000";

const request = async (path, body) => {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
  } catch (networkError) {
    console.error("Error fetching data:", networkError);
  }
  const contentType = res.headers.get("Content-Type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error(
      `Server returned an unexpected response (HTTP ${res.status}). Check your API URL and that the route is registered correctly.`,
    );
  }
  const data = await res.json();
  if (!res.ok) {
    throw new Error(
      data.message || "An error occurred while processing the request.",
    );
  }
  return data;
};
export const authApi = {
  login: (email, password) => request("/auth/login", { email, password }),
  signup: (firstName, lastName, email, password, confirmPassword) =>
    request("/auth/signup", {
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
    }),
};
export const tokenStorage = {
  set: (token) => localStorage.setItem("token", token),
  get: () => localStorage.getItem("token"),
   remove: () => localStorage.removeItem("token"), // ← add this if missing
};
