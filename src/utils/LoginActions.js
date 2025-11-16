import api from "./axiosConfig";
import { toast } from "react-toastify";
import { login } from "../features/authSlice/authSlice";
import { redirect } from "react-router";

export const LoginAction =
  (store) =>
  async ({ request }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);
    try {
      const response = await api.post("/auth/login", data);
      // response.data should look like: { user: {...}, message: "Login successful" }
      const { user } = response.data;

      // Store user in Redux and localStorage
      store.dispatch(login(user));
      toast.success("logged in successfully");

      //   return redirect("/manager/add-users");
      //   return response;

      // 🔹 Conditional redirects based on role
      switch (user.role) {
        case "Manager":
          return redirect("/");
        case "ChannelPartner":
          return redirect("/");
        case "Franchise":
          return redirect("/");
        case "Admin":
          return redirect("/");

        default:
          return redirect("/");
      }
    } catch (error) {
      const errorMessage =
        error?.response?.data?.error?.message ||
        "please double check your credentials";

      toast.error(errorMessage);
      return null;
    }
  };
