import axios from "axios";
import type { Contact, Group } from "@/types/models";

const API = axios.create({
  // Use NEXT_PUBLIC_API_URL to allow running frontend on another host or network.
  // Example: NEXT_PUBLIC_API_URL="http://192.168.1.5:8000/api" or "/api" for same-origin.
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://192.168.1.3:8000/api",

});

// Contacts
export const getContacts = (search?: string) =>
  API.get<Contact[]>("/contacts", { params: { search } });

export const getContact = (id: number) => API.get<Contact>(`/contacts/${id}`);
export const createContact = (data: Contact) => API.post<Contact>("/contacts", data);
export const updateContact = (id: number, data: Contact) =>
  API.put<Contact>(`/contacts/${id}`, data);
export const deleteContact = (id: number) => API.delete(`/contacts/${id}`);

// Groups
export const getGroups = () => API.get<Group[]>('/groups');

// Email
export const sendEmail = (payload: { to: string; subject: string; message: string }) =>
  API.post('/send-email', payload);

// Import/Export
export const exportContacts = () =>
  API.get("/contacts-export", { responseType: "blob" });

export const importContacts = (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  return API.post("/contacts-import", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};
