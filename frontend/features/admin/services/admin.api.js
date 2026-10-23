import { api } from "../../api";

/**
 * Admin Authentication APIs
 */
export const adminLoginApi = async ({ username, password }) => {
  const response = await api.post("/admin/login", { username, password });
  return response.data;
};

export const adminLogoutApi = async () => {
  const response = await api.post("/admin/logout");
  return response.data;
};

export const adminGetMeApi = async () => {
  const response = await api.get("/admin/me");
  return response.data;
};

/**
 * Admin Dashboard & Stats APIs
 */
export const adminGetStatsApi = async () => {
  const response = await api.get("/admin/stats");
  return response.data;
};

/**
 * Admin User Management APIs
 */
export const adminGetUsersApi = async () => {
  const response = await api.get("/admin/users");
  return response.data;
};

export const adminUnlockUserApi = async (userId) => {
  const response = await api.patch(`/admin/users/${userId}/unlock`);
  return response.data;
};

export const adminDeleteUserApi = async (userId) => {
  const response = await api.delete(`/admin/users/${userId}`);
  return response.data;
};

/**
 * Admin Interview Reports & PDFs APIs
 */
export const adminGetReportsApi = async () => {
  const response = await api.get("/admin/reports");
  return response.data;
};

export const adminGetReportByIdApi = async (reportId) => {
  const response = await api.get(`/admin/reports/${reportId}`);
  return response.data;
};

export const adminRegenerateReportApi = async (reportId) => {
  const response = await api.post(`/admin/reports/${reportId}/regenerate`);
  return response.data;
};

export const adminDeleteReportApi = async (reportId) => {
  const response = await api.delete(`/admin/reports/${reportId}`);
  return response.data;
};
