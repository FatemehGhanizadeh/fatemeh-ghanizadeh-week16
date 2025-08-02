import React, { useContext } from "react";
import styles from "./ContactItem.module.css";
import { ContactContext } from "../Context/ContactProvider";

function ContactItem({ contact }) {
  const {
    state: { isSelected, selectedIds, contacts },
    dispatch,
  } = useContext(ContactContext);

  const deleteHandler = (id) => {
    const updatedContacts = contacts.filter((c) => c.id !== id);

    localStorage.setItem("contacts", JSON.stringify(updatedContacts));

    dispatch({ type: "DELETE", payload: id });

    dispatch({ type: "SET_ALERT", payload: "Contact deleted successfully" });
    setTimeout(() => dispatch({ type: "SET_ALERT", payload: "" }), 3000);
  };

  const toggleSelect = (id) => {
    dispatch({ type: "TOGGLE_SELECTED_ID", payload: id });
  };

  return (
    <div>
      <li className={styles.item}>
        {isSelected && (
          <input
            type="checkbox"
            onChange={() => toggleSelect(contact.id)}
            checked={selectedIds.includes(contact.id)}
          />
        )}
        <p>
          {contact.name} {contact.lastName}
        </p>
        <p className={styles.emailP}>
          <span>📭</span>
          {contact.email}
        </p>
        <p>
          <span>📞</span>
          {contact.phone}
        </p>
        <button
          className={`${styles.btn} ${styles.delete_btn}`}
          onClick={() =>
            dispatch({
              type: "SET_MODAL",
              payload: {
                isOpen: true,
                onConfirm: () => deleteHandler(contact.id),
                message: `Are you sure you want to delete  ${contact.name}?`,
              },
            })
          }
        >
          Delete
        </button>
        <button
          className={`${styles.btn} ${styles.edit_btn}`}
          onClick={() => {
            dispatch({ type: "SET_EDIT", payload: contact.id });
            dispatch({ type: "TOGGLE_FORM", payload: true });
          }}
        >
          edit
        </button>
      </li>
    </div>
  );
}

export default ContactItem;
