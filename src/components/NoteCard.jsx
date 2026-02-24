import React, { useContext } from "react";
import { NotesContext } from "../context/NotesContext";

/**
 * NoteCard
 * Displays single note item
 */

export default function NoteCard({ note }) {
    const { dispatch } = useContext(NotesContext);

    return (
        <div className="note-card">
            <p>{note.text}</p>
            <button 
                aria-label="Delete Note"
                onClick={() => dispatch({ type: "DELETE", payload: note.id })}
            >
                Delete
            </button>
        </div>
    );
}