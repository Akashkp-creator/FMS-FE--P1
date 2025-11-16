// import api from "../utils/axios";
// import { store } from "../app/store";
// import {
//   setLeads,
//   setError,
//   setLoading,
// } from "../features/leadSlice/leadSlice";
// import api from "./axiosConfig";

// export async function leadLoader(store) {
//   store.dispatch(setLoading(true));
//   try {
//     const res = await api.get("/leads");
//     store.dispatch(setLeads(res.data));
//     return res.data; // optional (for route-level access too)
//   } catch (err) {
//     store.dispatch(
//       setError(err.response?.data?.message || "Failed to fetch leads")
//     );
//     throw err;
//   }
// }

// export const leadLoader = (store) => async () => {
//   store.dispatch(setLoading(true));
//   try {
//     const res = await api.get("/leads");
//     store.dispatch(setLeads(res.data));
//     return res.data;
//   } catch (err) {
//     store.dispatch(
//       setError(err.response?.data?.message || "Failed to fetch leads")
//     );
//     throw err;
//   }
// };
// src/utils/leadLoader.js
import api from "./axiosConfig";
import {
  setLeads,
  setError,
  setLoading,
} from "../features/leadSlice/leadSlice";

export const installmentLoader =
  (store) =>
  async ({ request }) => {
    const params = Object.fromEntries([
      ...new URL(request.url).searchParams.entries(),
    ]);
    console.log(params);

    store.dispatch(setLoading(true));
    try {
      const { data } = await api.get("/installment/pending-installments", {
        params,
      });
      store.dispatch(setLeads(data.data)); // data.data because API returns { data, meta }
      //   console.log(data);
      return { data: data.data, meta: data.meta, params };
      //   store.dispatch(setLeads(data)); // ✅ save in Redux
      //   return { data, params, meta }; // ✅ available via useLoaderData()
    } catch (err) {
      store.dispatch(
        setError(err.response?.data?.message || "Failed to fetch leads")
      );
      throw err;
    }
  };
