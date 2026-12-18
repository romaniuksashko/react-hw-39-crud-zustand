import usePhonebookStore from "../../store/phonebookStore";
import Loader from "../Loader/Loader";
import ContactsItem from "../ContactsItem/ContactsItem";
import style from "./ContactsList.module.css";

import { useEffect } from "react";

function ContactsList({ setIsEditing }) {
  const contacts = usePhonebookStore((state) => state.contacts);
  const isLoading = usePhonebookStore((state) => state.isLoading);
  const error = usePhonebookStore((state) => state.error);
  const loadContacts = usePhonebookStore((state) => state.loadContacts);

  useEffect(() => {
    loadContacts()
  }, [loadContacts])  
  
  const filter = usePhonebookStore((state) => state.filter);
  const category = usePhonebookStore((state) => state.category)

  let categorizedContacts = contacts

  if (category === "favourite") {
    categorizedContacts = contacts.filter((contact) => contact.isFavourite)
  } else if (category === "unfavourite") {
    categorizedContacts = contacts.filter((contact) => !contact.isFavourite);
  } else {
    categorizedContacts = contacts
  }

  const filteredContacts = categorizedContacts.filter((contact) => contact.name.toLowerCase().includes(filter.toLowerCase()))

  return (
    <>
      <p className={style.count}>Contacts count: {categorizedContacts.length}</p>
      <div className={style.status}>
        {isLoading && <Loader />}
        {error && <p className={style.error}>Error occured: {error}</p>}        
      </div>

      {!isLoading && !error && <table className={style.table}>
        <thead>
          <tr>
            <th className={style.table__header}>
              <p className={style.table__text}>Favourite</p>
            </th>
            <th className={style.table__header}>
              <p className={style.table__text}>Name</p>
            </th>
            <th className={style.table__header}>
              <p className={style.table__text}>Number</p>
            </th>
            <th colSpan={2} className={style.table__header}>
              <p className={style.table__text}>Actions</p>
            </th>            
          </tr>
        </thead>
        <tbody>
          {filteredContacts.map((contact) => (
            <ContactsItem
              key={contact.id}
              contact={contact}
              setIsEditing={setIsEditing}
            />
          ))}
        </tbody>
      </table>}
    </>
  );
}

export default ContactsList;
