import { createContext, useEffect, useState } from "react";
import BACKEND_URL from "../src/api/url";

export const NoteContext = createContext()

export const NoteProvider = ({children}) => {
  const [notes, setNotes] = useState([])
const [loading,setLoading]= useState([true])

//fetch note
const getNotes = async()=>{
  setLoading(true);
  try {
    const response = await BACKEND_URL.get("/get-notes")
    setNotes(response.data)
  } catch (error) {
    console.error(" Error fetching Notes:  ", error);
  }finally{
    setLoading(false)

  }
}

useEffect(()=> {
  getNotes()
},[])
// create note
const createNote = async (note) => {
  const res = await BACKEND_URL.post("/create-note", note)
  setNotes([res.data,...notes])
}

//update note 

const updateNote = async (id, updateNote) => {
  const res = await BACKEND_URL.put(`/update-note/${id}`, updateNote)
  setNotes(notes.map((note)=>(note._id===id ? res.data : note)))
}

// delete note  

const deleteNote = async (id) => {
  await BACKEND_URL.delete(`/delete-note/${id}`)
  setNotes(notes.filter((note)=>(note._id!==id)))
}

  return(
   <NoteContext.Provider value = {{notes,loading,createNote,updateNote,deleteNote}}>
    {children}
    </NoteContext.Provider>
  )
}