import { useState, useEffect } from "react"

import ContactsList from "./components/ContactsList/ContactsList"
import Form from "./components/Form/Form"
import Filter from "./components/Filter/Filter"
import FormButton from "./components/FormButton/FormButton"

import "./App.css"
import Sort from "./components/Sort/Sort"

function App() {
  const [isForm, setIsForm] = useState(false)
  const [isEditing, setIsEditing] = useState(null)

  return (
    <>
      <FormButton setIsForm={setIsForm} />
      <Filter />
      <Sort />
      <ContactsList setIsEditing={setIsEditing} />
      
      {(isForm || isEditing) && (
        <Form
          setIsForm={setIsForm}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
        />
      )}
    </>
  );
}

export default App
