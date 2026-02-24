import React, { useState, useContext } from 'react';
import { NotesContext } from "../context/NotesContext";
/**
 * NoteForm
 * handles note creation
 */

export default function NoteForm() {
    const [text, setText] = useState("");
    const { dispatch } = useContext(NotesContext);

    function handleSubmit(e) {
        e.preventDefault();
        if (!text.trim()) return;

        dispatch({
            type: "ADD",
            payload: { id: Date.now(), text },
        });

        setText("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="note-input">New Note</label>
            <input 
                id="note-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                required
            />
            <button type="submit">Add</button>
        </form>
    )
}