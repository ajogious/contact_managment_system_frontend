import api from "./api";

export interface PhoneNumber {
  id?: number;
  number: string;
  type: string;
}

export interface Contact {
  id?: number;
  name: string;
  email: string;
  phoneNumbers: PhoneNumber[];
}

// Get all contacts
export const getContacts = () => {
  return api.get<Contact[]>("/contacts");
};

// Get contact by id
export const getContactById = (id: number) => {
  return api.get<Contact>(`/contacts/${id}`);
};

// Create contact
export const createContact = (contact: Contact) => {
  return api.post<Contact>("/contacts", contact);
};

// Update contact
export const updateContact = (id: number, contact: Contact) => {
  return api.put<Contact>(`/contacts/${id}`, contact);
};

// Delete contact
export const deleteContact = (id: number) => {
  return api.delete(`/contacts/${id}`);
};
