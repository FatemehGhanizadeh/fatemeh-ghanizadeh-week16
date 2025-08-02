import React, { useContext } from 'react'
import styles from './ContactsList.module.css'
import ContactItem from './ContactItem';
import { ContactContext } from '../Context/ContactProvider'

function ContactsList() {

  const{state}=useContext(ContactContext);
  const{contacts,search}=state;


  return (
   <div className={styles.container}>
      <h3>Contact List</h3>
      {contacts.length ? (
        <ul className={styles.contacts}>
          {contacts.filter( (contact) =>
              (contact.name).includes(search) ||
              (contact.lastName ).includes(search) ||
              (contact.email ).includes(search)).map((contact) => (
            <ContactItem contact={contact} key={contact.id}/>
          ))}
        </ul>
      ) : (
        <p className={styles.message}>No Contact Yet!</p>
      )}
    </div>
  )
}

export default ContactsList