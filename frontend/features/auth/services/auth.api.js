import { api } from "./api";

// Normalize an axios error into a real Error carrying the server's message,
// so callers can show *why* a request failed instead of a generic string.
const toError = (err) =>
  new Error(err?.response?.data?.message || err?.message || "Request failed");

export const registerApi = async ({ username, email, password }) => {
  try {
    const data = { username, email, password };
    const reponse = await api.post("/register", data);
    return reponse.data;
  } catch (err) {
    throw toError(err);
  }
};

export const loginApi = async ({ email, password }) => {
  try {
    const data = { email, password };
    const reponse = await api.post("/login", data);
    return reponse.data;
  } catch (err) {
    throw toError(err);
  }
};

export const logoutApi = async () => {
  try {
    const reponse = await api.post("/logout");
    return reponse.data;
  } catch (err) {
    throw toError(err);
  }
};

// getme runs on app load to probe whether a session cookie exists.
// A 401 here just means "not logged in" — return null instead of throwing.
export const getmeApi = async () => {
  try {
    const respone = await api.get("/getme");
    return respone.data;
  } catch {
    return null;
  }
};
