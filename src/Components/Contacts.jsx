import React, { useContext } from "react";
import styles from "./Contacts.module.css";
import { ContactContext } from "../Context/ContactProvider";
import ContactActions from "./ContactActions";
import Form from "./Form";
import Alert from "./Alert";
import Modal from "./Modal";
import ContactsList from "./ContactsList";
import { useEffect } from "react";

function Contacts() {
  const context = useContext(ContactContext);
  console.log(context);
  const {
    state: {
      alert,
      modal: { isOpen },
    },
    dispatch,
  } = context;
  
  useEffect(() => {
    const storedContacts = JSON.parse(localStorage.getItem("contacts")) || [];
    dispatch({ type: "INIT_CONTACTS", payload: storedContacts });
  }, [dispatch]);

  return (
    <div className={styles.container}>
      <ContactActions />
      <Form />
      <ContactsList />
      {isOpen && <Modal />}
      {alert && <Alert />}
    </div>
  );
}

export default Contacts;
