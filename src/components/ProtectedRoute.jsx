// // src / components / ProtectedRoute.jsx;
// import React from "react";
// import { Navigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// // import Navbar from "./Navbar/Navbar";
// // import Footer from "../Footer";

// const ProtectedRoute = ({ allowedRoles, element }) => {
//   const { isAuthenticated, user } = useSelector((state) => state.auth);

//   if (!isAuthenticated) {
//     return <Navigate to="/" replace />;
//   }
//   // console.log(user.role);
//   if (!allowedRoles.includes(user?.role)) {
//     return <Navigate to="/unauthorized" replace />;
//   }

//   return (
//     <>
//       {/* <Navbar /> */}
//       {element}
//       {/* <Footer /> */}
//     </>
//   );
// };

// export default ProtectedRoute;
import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ allowedRoles, children }) => {
  const location = useLocation();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
