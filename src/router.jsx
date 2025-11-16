import { createBrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout";
import GlobalErrorBoundary from "./components/ErrorBoundary/GlobalErrorBoundary";

import WithSuspenses from "./utils/WithSuspenses";
import Home from "./pages/Home";
import AddUsers from "./pages/manager/AddUsers";
import LeadList from "./pages/Franchise/LeadList";
import AddLead from "./pages/Franchise/AddLead";
import Login from "./pages/Login";
import Unauthorized from "./components/Unauthorized/Unauthorized";
import ProtectedRoute from "./components/ProtectedRoute";
import store from "./features/store";
import { LoginAction } from "./utils/LoginActions";
import { leadLoader } from "./utils/leadLoader";
import AddStudent from "./components/AddStudent/AddStudent";
import Installment from "./pages/Franchise/Installment";
import { installmentLoader } from "./utils/InstallmentLoader";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      errorElement: <GlobalErrorBoundary />,
      children: [
        {
          index: true,
          element: (
            <WithSuspenses message="loading Home Page">
              <Home />
            </WithSuspenses>
          ),
        },
        {
          path: "/manager/add-users",
          element: (
            <WithSuspenses message="loading Add Users Page">
              <ProtectedRoute allowedRoles={["Manager"]}>
                <AddUsers />
              </ProtectedRoute>
            </WithSuspenses>
          ),
        },
        {
          path: "/franchise/my-lead-list",
          element: (
            <WithSuspenses>
              <ProtectedRoute allowedRoles={["Franchise"]}>
                <LeadList />
              </ProtectedRoute>
            </WithSuspenses>
          ),
          loader: leadLoader(store),
        },
        {
          path: "/franchise/my-lead-list/:id",
          element: (
            <WithSuspenses>
              <ProtectedRoute allowedRoles={["Franchise"]}>
                <div>
                  <AddStudent />
                </div>
              </ProtectedRoute>
            </WithSuspenses>
          ),
          // loader: leadLoader(store),
        },
        {
          path: "/franchise/add-lead",
          element: (
            <WithSuspenses>
              <ProtectedRoute allowedRoles={["Franchise"]}>
                <AddLead />
              </ProtectedRoute>
            </WithSuspenses>
          ),
        },
        {
          path: "/franchise/installment-payment/list",
          element: (
            <WithSuspenses>
              <ProtectedRoute allowedRoles={["Franchise"]}>
                <Installment />
              </ProtectedRoute>
            </WithSuspenses>
          ),
          loader: installmentLoader(store),
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
      action: LoginAction(store),
    },
    {
      path: "/unauthorized",
      element: (
        <WithSuspenses>
          <Unauthorized />
        </WithSuspenses>
      ),
    },
  ]
  // {
  //   ✅ Router-wide fallback for lazy hydration
  //   future: {
  //     v7_startTransition: true,
  //   },
  // }
);
