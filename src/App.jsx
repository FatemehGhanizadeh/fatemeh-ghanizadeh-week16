import Contacts from "./Components/Contacts"
import ContactProvider, { ContactContext } from "./Context/ContactProvider"
import Header from './Components/Header'
import { useContext, useEffect } from "react"


function App() {

  return (
   <ContactProvider>
   <Header/>
   <Contacts/>
   </ContactProvider>
  )
}

export default App
