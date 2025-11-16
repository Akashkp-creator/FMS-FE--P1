// import React, { Suspense } from "react";
// import Loading from "../components/Loading/Loading";

// /**
//  * Wraps a component inside React.Suspense with a fallback loader.
//  * @param {React.ReactNode} Component - The component to wrap
//  */
// export const WithSuspense = (Component) => (
//
// );

// src/utils/WithSuspenses.jsx
import React, { Suspense } from "react";
import Loading from "../components/Loading/Loading";

const WithSuspenses = ({ children, message }) => (
  <Suspense fallback={<Loading message={message} />}>{children}</Suspense>
);

export default WithSuspenses;
