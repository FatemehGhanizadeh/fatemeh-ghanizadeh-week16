import React, { useContext, useEffect, useReducer } from "react";
import { v4 as uuidv4 } from "uuid";
import styles from "./Form.module.css";
import inputs from "../Constants/inputs";
import { ContactContext } from "../Context/ContactProvider";
import { formReducer, initialState } from "../Reducers/formReducer";

function Form() {
  const [formState, formDispatch] = useReducer(formReducer, initialState);
  const { contact, message, isFormValid } = formState;
  const { state, dispatch } = useContext(ContactContext);
  const { isEdit, editId, contacts } = state;

  useEffect(() => {
    if (isEdit && editId) {
      const contactToEdit = contacts.find((contact) => contact.id === editId);
      if (contactToEdit) {
        formDispatch({ type: "SET_FORM", payload: contactToEdit });
      }
    }
  }, [isEdit, editId, contacts]);

  const changeHandler = (event) => {
    const { name, value } = event.target;
    formDispatch({ type: "CHANGE_INPUT", payload: { name, value } });
  };

  const closeFormHandler = () => {
    formDispatch({ type: "RESET_FORM" });
    dispatch({ type: "TOGGLE_FORM", payload: false });
    dispatch({ type: "SET_EDIT", payload: null });
  };

  const addHandler = () => {
    const newContact = { ...contact, id: uuidv4() };

    const updatedContacts = [...contacts, newContact];

    localStorage.setItem("contacts", JSON.stringify(updatedContacts));

    dispatch({ type: "ADD", payload: newContact });

    dispatch({ type: "SET_ALERT", payload: "Contact added successfully" });
    setTimeout(() => dispatch({ type: "SET_ALERT", payload: "" }), 3000);

    closeFormHandler();
  };

  const editHandler = () => {
    const updatedContacts = contacts.map((c) =>
      c.id === editId ? contact : c
    );

    localStorage.setItem("contacts", JSON.stringify(updatedContacts));

    dispatch({
      type: "UPDATE",
      payload: { id: editId, updatedContact: contact },
    });

    dispatch({ type: "SET_ALERT", payload: "Contact updated successfully" });
    setTimeout(() => dispatch({ type: "SET_ALERT", payload: "" }), 3000);

    closeFormHandler();
  };

  return (
    <div
      className={`${styles.formContainer} ${
        state.isFormOpen ? styles.open : styles.closed
      }`}
      onClick={closeFormHandler}
    >
      <div className={styles.form} onClick={(e) => e.stopPropagation()}>
        {inputs.map((input, index) => (
          <div key={index} className={styles.inputContainer}>
            <input
              name={input.name}
              type={input.type}
              placeholder={input.placeholder}
              value={contact[input.name]}
              onChange={changeHandler}
            />
            <div className={styles.messageContainer}>
              {message[`${input.name}Message`] || ""}
            </div>
          </div>
        ))}
        <button
          disabled={!isFormValid}
          onClick={() =>
            dispatch({
              type: "SET_MODAL",
              payload: {
                onConfirm: isEdit ? editHandler : addHandler,
                isOpen: true,
                message: isEdit
                  ? "Are you sure you want to update this contact?"
                  : "Are you sure you want to add this contact?",
              },
            })
          }
        >
          {isEdit ? "Update Contact" : "Add Contact"}
        </button>
      </div>
    </div>
  );
}

export default Form;
