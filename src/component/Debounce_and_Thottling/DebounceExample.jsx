import React, { useState, useEffect } from "react";

const DebounceExample = () => {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Debounce effect: updates debouncedQuery after 500ms of no typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    // Cleanup timeout if query changes before 500ms
    return () => clearTimeout(handler);
  }, [query]);

  return (
    <>
      <h2>Debounce Example</h2>
      <input
        type="text"
        placeholder="Type something..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p>Debounced Value: {debouncedQuery}</p>
    </>
  );
};

export default DebounceExample;



// “Debouncing is a technique to limit the rate at which a function is called.
// In React, it’s commonly used with input fields or API calls to prevent excessive calls on every keystroke. 
// We wait for the user to stop typing for a certain period before executing the function.”

// “I have an input field where the user types a search query. 
//I use useEffect with a setTimeout to update a debounced state only after the user stops typing for 500ms.
// This prevents the function from being called on every keystroke, 
//  which is useful for API calls or expensive operations. 
// The cleanup function ensures the timeout resets if the user types again within 500ms.