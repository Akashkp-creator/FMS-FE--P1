// import React from "react";
// import { RouterProvider } from "react-router-dom";
// import "leaflet/dist/leaflet.css";

// // import { ToastContainer } from "react-toastify";
// import { router } from "./router";
// // import "react-toastify/dist/ReactToastify.css";
// import "./App.css";
// import store from "./features/store";
// import { Provider } from "react-redux";
// import Loading from "./components/Loading/Loading";

// function App() {
//   return (
//     <Provider store={store}>
//       <div className="App">
//         {/* ✅ RouterProvider wraps everything */}
//         {/* <RouterProvider router={router} /> */}
//         <RouterProvider
//           router={router}
//           fallbackElement={<Loading message="Please wait..." />}
//         />
//       </div>
//     </Provider>
//   );
// }

// export default App;
// comment name correction
import { RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./features/store";
import { router } from "./router";
import Loading from "./components/Loading/Loading";
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <RouterProvider
        router={router}
        fallbackElement={<Loading message="Please wait..." />}
      />
    </Provider>
  );
}

export default App;
