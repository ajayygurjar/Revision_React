import React from "react";

export const WithAuth = (WrappedComponent) => {
  return ({ auth, ...props }) => {
    if (!auth) {
      return <h3>Please login to view this content.</h3>;
    }
    return <WrappedComponent {...props} />;
  };
};


// 1. What the code does
// HOC (WithAuth):
// WithAuth is a Higher-Order Component that wraps another component (here, Dashboard).
// It takes a WrappedComponent and returns a new component that: Checks the auth prop.
// If auth is false, it shows a message: "Please login to view this content."
// If auth is true, it renders the WrappedComponent (Dashboard in this case).

// Dashboard Component:
// Simple component that displays: "Welcome to the Dashboard!".

// App Component:
// Manages authentication state using useState.
// auth starts as false.
// Clicking Login sets auth to true → Dashboard is shown.
// Clicking Logout sets auth to false → login message is shown.
// ProtectedDashboard is the HOC-wrapped Dashboard, which reacts to the auth prop.

// 2. Why we use HOC here
// To reuse authentication logic across multiple components.
// Instead of writing if(auth) in every component, we just wrap them with WithAuth.
// Makes code cleaner, more modular, and maintainable.
// 3. Key points to mention in an interview (30–40 seconds)
// “This example demonstrates a Higher-Order Component (WithAuth) for authentication. 
// The HOC takes a component and returns a new component that checks an auth prop.
// In the App component, I manage the auth state using useState.
//  Clicking Login or Logout updates the state, which causes the HOC to either render the protected
//   component (Dashboard) or show a login message.
// Using HOCs like this allows us to reuse authentication logic for multiple components 
// without duplicating code.”

// 4. Optional improvement to mention
// Instead of manually passing auth, the HOC could read auth from localStorage or
//  context so the parent doesn’t have to pass it every time.
// This demonstrates React best practices and shows you understand state management vs persistent storage.