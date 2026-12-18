const BASE_URL = "http://localhost:3000/contacts";

export const fetchContacts = async () => {
  const response = await fetch(BASE_URL);
  
  if (!response.ok) {
    throw new Error("Server error")
  }

  return await response.json()
}

export const createContact = async (newContact) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    body: JSON.stringify(newContact),
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
  })

  if (!response.ok) {
    throw new Error("Server cannot add contact")
  }

  return await response.json()
}

export const removeContact = async (contactId) => {
  const response = await fetch(`${BASE_URL}/${contactId}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Server cannot delete contact")
  }

  return contactId
}

export const toggleContact = async (contactId, contactData) => {
  const response = await fetch(`${BASE_URL}/${contactId}`, {
    method: "PATCH",
    body: JSON.stringify(contactData),
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    }
  })

  if (!response.ok) {
    throw new Error("Server cannot toggle contact")
  }

  return response.json()
}

export const updateContact = async (contactId, contactData) => {
  const response = await fetch(`${BASE_URL}/${contactId}`, {
    method: "PUT",
    body: JSON.stringify(contactData),
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    }
  })

  if (!response.ok) {
    throw new Error("Server cannot change contact")
  }

  return response.json()
}