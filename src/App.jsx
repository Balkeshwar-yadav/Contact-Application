import { useState } from 'react'
import Header from './Components/Header'
import AddContact from './Components/AddContact'
import ContactList from './Components/ContactList'
crypto.randomUUID()

import './App.css'

function App() {
  const [contact, setContact] = useState([])

  const addContact = (data)=>{
    setContact([...contact, {id: crypto.randomUUID(),data}]);
  }

  const removeContact = (id) => {
  const updatedList = contact.filter((c) => c.id !== id);
  setContact(updatedList);
};
  return (
    <>
    <div >
      <Header/>
      <AddContact addContact={addContact}/>
      <ContactList contact={contact} removeContact={removeContact}/>
    </div>
    </>
  )
}

export default App
