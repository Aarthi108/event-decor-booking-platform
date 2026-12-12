import { SCRIPT_URL } from "../config.js";

// Sends a request that customers can make without logging in (the enquiry and its photos).
// The server's answer can be read here, so the form can show real success or error messages.
async function publicCall(payload) {
  try {
    const res = await fetch(SCRIPT_URL, { method: "POST", body: JSON.stringify(payload) });
    return await res.json();
  } catch {
    return { ok: false, success: false, error: "Could not reach the server. Check your connection and try again." };
  }
}

// Saves the enquiry row. Returns { success, id } so the photos can be linked to it.
export function sendEnquiry(params) {
  return publicCall({ action: "enquiry", ...params });
}

// Saves one reference photo for an enquiry that was just saved.
export function sendEnquiryPhoto(enquiryId, fileName, mimeType, data) {
  return publicCall({ action: "enquiryPhoto", enquiryId, fileName, mimeType, data });
}

// Sends one admin request to the server and returns its answer.
// If something goes wrong, it returns { ok: false, error: "..." } instead of throwing.
export async function adminCall(payload) {
  try {
    const res = await fetch(SCRIPT_URL, { method: "POST", body: JSON.stringify(payload) });
    return await res.json();
  } catch {
    return { ok: false, error: "Could not reach the server. Check your connection and try again." };
  }
}

export const login = (username, password) => adminCall({ action: "login", username, password });
export const logout = (token) => adminCall({ action: "logout", token });
export const listEnquiries = (token) => adminCall({ action: "list", token });
export const updateEnquiry = (token, id, fields) => adminCall({ action: "update", token, id, ...fields });
export const deleteEnquiry = (token, id) => adminCall({ action: "delete", token, id });
export const deleteEnquiries = (token, ids) => adminCall({ action: "deleteMany", token, ids });
export const saveOrder = (token, id, fields) => adminCall({ action: "saveOrder", token, id, fields });
export const uploadFile = (token, orderId, kind, fileName, mimeType, data) =>
  adminCall({ action: "uploadFile", token, orderId, kind, fileName, mimeType, data });
export const getFile = (token, fileId) => adminCall({ action: "getFile", token, fileId });
export const deleteFile = (token, orderId, fileId) => adminCall({ action: "deleteFile", token, orderId, fileId });
