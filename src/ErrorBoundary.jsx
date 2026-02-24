import React from 'react';
/**
 * ErrorBoundary
 * Catches rendering errors and prevents full app crash.
 */

export default class ErrorBoundary extends React.Component {
    constructor(props){
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error){
        return { hasError: true };
    }

    componentDidCatch(error, info){
        console.error("Error Caught: ", error, info);
    }

    render(){
        if (this.state.hasError) {
            return <h2 role="alert">Something went wrong.</h2>
        }

        return this.props.children;
    }
}