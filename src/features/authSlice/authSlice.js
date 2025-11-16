// // // src/store/slices/authSlice.js
// // import { createSlice } from "@reduxjs/toolkit";

// // // Get initial state from localStorage
// // const getUserFromLocalStorage = () => {
// //   try {
// //     const userData = localStorage.getItem("userData");
// //     return userData ? JSON.parse(userData) : null;
// //   } catch (error) {
// //     console.log(error);
// //     return null;
// //   }
// // };

// // const initialState = {
// //   user: getUserFromLocalStorage(),
// //   isAuthenticated: !!getUserFromLocalStorage()?.token,
// //   //   loading: true, // 🕐 Wait until checked
// // };

// // const authSlice = createSlice({
// //   name: "auth",
// //   initialState,
// //   reducers: {
// //     // finishLoading: (state) => {
// //     //   state.loading = false;
// //     // },
// //     login: (state, action) => {
// //       state.user = action.payload;
// //       state.isAuthenticated = true;
// //       //   state.loading = false;
// //       localStorage.setItem("userData", JSON.stringify(action.payload));
// //     },
// //     logout: (state) => {
// //       state.user = null;
// //       state.isAuthenticated = false;
// //       //   state.loading = false;
// //       localStorage.removeItem("userData");
// //     },
// //     updateUser: (state, action) => {
// //       state.user = { ...state.user, ...action.payload };
// //       localStorage.setItem("userData", JSON.stringify(state.user));
// //     },
// //   },
// // });

// // export const { login, logout, updateUser } = authSlice.actions;
// // export default authSlice.reducer;
// // src/store/slices/authSlice.js
// import { createSlice } from "@reduxjs/toolkit";

// // Get initial state from localStorage
// const getUserFromLocalStorage = () => {
//   try {
//     const userData = localStorage.getItem("userData");
//     return userData ? JSON.parse(userData) : null;
//   } catch (error) {
//     console.log(error);
//     return null;
//   }
// };

// const initialState = {
//   user: getUserFromLocalStorage(),
//   isAuthenticated: !!getUserFromLocalStorage()?.token,
// };
// // console.log(initialState);
// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     login: (state, action) => {
//       state.user = action.payload;
//       state.isAuthenticated = true;
//       console.log(state);
//       localStorage.setItem("userData", JSON.stringify(action.payload));
//     },
//     logout: (state) => {
//       state.user = null;
//       state.isAuthenticated = false;
//       localStorage.removeItem("userData");
//     },
//     updateUser: (state, action) => {
//       state.user = { ...state.user, ...action.payload };
//       localStorage.setItem("userData", JSON.stringify(state.user));
//     },
//   },
// });

// export const { login, logout, updateUser } = authSlice.actions;
// export default authSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";

// Helper to load user from localStorage
const getUserFromLocalStorage = () => {
  try {
    const userData = localStorage.getItem("userData");
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error("Error reading userData:", error);
    return null;
  }
};

const initialState = {
  user: getUserFromLocalStorage(),
  isAuthenticated: !!getUserFromLocalStorage(), // ✅ true if user exists
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem("userData", JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem("userData");
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem("userData", JSON.stringify(state.user));
    },
  },
});

export const { login, logout, updateUser } = authSlice.actions;
export default authSlice.reducer;
