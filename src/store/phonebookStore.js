import { create } from "zustand";

import { fetchContacts, createContact, removeContact, toggleContact, updateContact } from "../api/phonebookAPI";

const usePhonebookStore = create((set) => {
  return {
    contacts: [],
    filter: "",
    category: "all",
    isLoading: false,
    error: null,

    loadContacts: async () => {
      set({
        isLoading: true,
        error: null,
      });
      
      try {
        const res = await fetchContacts();

        set({
          contacts: res,
          isLoading: false,
        })
      } catch (err) {
        set({
          isLoading: false,
          error: err.message,
        })
      }
    },

    addContact: async (newContact) => {
      set({
        error: null,
      });

      try {
        const res = await createContact(newContact);

        set((state) => ({
          contacts: [...state.contacts, res],
        }))
      } catch (err) {
        set({
          error: err.message,
        })
      }
    },

    deleteContact: async (contactId) => {
      set({
        error: null,
      });

      try {
        const res = await removeContact(contactId);

        set((state) => ({
          contacts: state.contacts.filter((contact) => contact.id !== res),
        }))
      } catch (err) {
        set({
          error: err.message,
        })
      }
    },

    editContact: async (editedContact) => {
      set({
        error: null,
      });

      try {
        const res = await updateContact(editedContact.id, editedContact);

        set((state) => ({
          contacts: state.contacts.map((contact) => contact.id === editedContact.id ? res : contact),
        }))
      } catch (err) {
        set({
          error: err.message,
        })
      }
    },

    setFavourite: async (contactId) => {
      const contact = usePhonebookStore.getState().contacts.find(contact => contact.id === contactId)

      if (!contact) {
        return
      }

      set({
        error: null,
      });

      try {
        const res = await toggleContact(contactId, {
          isFavourite: !contact.isFavourite
        });

        set((state) => ({
          contacts: state.contacts.map((contact) => contact.id === res ? { ...contact, isFavourite: !contact.isFavourite } : contact),
        }))
      } catch (err) {
        set({
          error: err.message,
        })
      }
    },

    setFilter: (query) => set(() => ({
      filter: query
    })),

    setCategory: (contactsCategory) => set(() => ({
      category: contactsCategory
    }))
  }
})

export default usePhonebookStore