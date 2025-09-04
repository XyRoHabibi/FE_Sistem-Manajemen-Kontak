import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api", // backend Laravel
});

// Contacts
export const getContacts = (search?: string) =>
  API.get("/contacts", { params: { search } });

export const getContact = (id: number) => API.get(`/contacts/${id}`);
export const createContact = (data: any) => API.post("/contacts", data);
export const updateContact = (id: number, data: any) =>
  API.put(`/contacts/${id}`, data);
export const deleteContact = (id: number) => API.delete(`/contacts/${id}`);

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
