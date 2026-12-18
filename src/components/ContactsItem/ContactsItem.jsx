import usePhonebookStore from "../../store/phonebookStore";
import style from "./ContactsItem.module.css";

function ContactsItem({ contact, setIsEditing }) {
  const deleteContact = usePhonebookStore((state) => state.deleteContact);
  const setFavourite = usePhonebookStore((state) => state.setFavourite);

  return (
    <tr key={contact.id} className={style.item}>
      <td className={style.item__row}>
        <svg
          className={
            contact.isFavourite
              ? style.item__star__activated
              : style.item__star__deactivated
          }
          onClick={() => setFavourite(contact.id, contact)}
        >
          <use href="/react-hw-39-crud-zustand/icons.svg#star"></use>
        </svg>
      </td>
      <td className={style.item__row}>
        <h3 className={style.item__name}>{contact.name}</h3>
      </td>
      <td className={style.item__row}>
        <p className={style.item__number}>{contact.number}</p>
      </td>
      <td className={style.item__row}>
        <button
          type="button"
          onClick={() => setIsEditing(contact)}
          className={style.item__edit}
        >
          Edit
        </button>
      </td>
      <td className={style.item__row}>
        <button
          type="button"
          onClick={() => deleteContact(contact.id)}
          className={style.item__delete}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default ContactsItem;
