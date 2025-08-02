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
  const context=useContext(ContactContext);
  console.log(context)
  const{state:{alert,modal:{isOpen}},dispatch}=context
 useEffect(()=>{
     const fetchContacts=async()=>
     {
       try
       {
         const res=await fetch("http://localhost:3001/contacts");
         const data= await res.json();
         dispatch({type:"INIT_CONTACTS",payload:data})
       }
       catch(error)
       {
          console.error("Failed to fetch contacts:", error);
       }
     }
 
     fetchContacts();
   },[dispatch])

 


  return (
    <div className={styles.container}>
      <ContactActions />
      <Form />
      <ContactsList/>
      {isOpen&&<Modal/>}
     { alert && <Alert />}
    </div>
  );
}

export default Contacts;
