import { useState } from "react"

export const NotesApp = () => {
    const [notes, setNotes] = useState<string[]>([])

    const addNote = (text: string) => {
        setNotes([...notes, text])
    }

    return (
        <div>
            <p>Заметок: {notes.length}</p>
            <button type="button" onClick={() => addNote("Новая заметка")}>
                Добавить заметку
            </button>
        </div>
    )
}