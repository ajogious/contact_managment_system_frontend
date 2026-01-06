"use client";

import { useEffect, useState } from "react";
import { Contact, getContacts } from "@/services/contactService";

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getContacts()
      .then((response) => {
        setContacts(response.data);
      })
      .catch((error) => {
        console.error("Error fetching contacts:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p>Loading contacts...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-6 text-3xl font-bold">Contact Management System</h1>

      {contacts.length === 0 ? (
        <p>No contacts found.</p>
      ) : (
        <div className="grid gap-4">
          {contacts.map((contact) => (
            <div key={contact.id} className="rounded-lg bg-white p-4 shadow">
              <h2 className="text-xl font-semibold">{contact.name}</h2>
              <p className="text-gray-600">{contact.email}</p>

              <div className="mt-3">
                <p className="font-medium">Phone Numbers:</p>
                <ul className="list-inside list-disc">
                  {contact.phoneNumbers.map((phone) => (
                    <li key={phone.id}>
                      {phone.number} ({phone.type})
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
