import React, { createContext, useReducer } from "react";
import reducer from "./contactReducer";
export const ContactContext = createContext();

const initialState = {
  contacts: [],
  isFormOpen:false,
  alert:null,
  search: "",
  isEdit: false,
  editId: null,
  isSelected: false,
  selectedIds: [],
  modal: { isOpen: false, message: "", onConfirm: null },
};

function ContactProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <ContactContext.Provider value={{state,dispatch}}>{children}</ContactContext.Provider>;
}

export default ContactProvider;
