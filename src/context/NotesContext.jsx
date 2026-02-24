import React, { createContext, useReducer, useEffect } from 'react';

export const NotesContext = createContext();

const initialState = {
    notes: [],
};

function reducer(state, action) {
    switch (action.type) {
        case "LOAD":
            return { ...state, notes: action.payload };
        case "ADD":
            return { ...state, notes: [...state.notes, action.payload] };
        case "DELETE":
            return {
                ...state,
                notes: state.notes.filter((n) => n.id !== action.payload),
            };
        default:
            return state;
    }
}

export function NotesProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        const stored = localStorage.getItem("notes");
        if (stored) dispatch ({ type: "LOAD", payload: JSON.parse(stored) });
    }, []);

    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(state.notes));
    }, [state.notes]);

    return (
        <NotesContext.Provider value={{ state, dispatch }}>
            {children}
        </NotesContext.Provider>
    );
}