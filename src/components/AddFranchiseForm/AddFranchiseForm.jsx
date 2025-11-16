// import { useState } from "react";
// import api from "../../utils/axiosConfig";
// import { toast } from "react-toastify";
// import LocationPicker from "../LocationPicker/LocationPicker";

// import { MapContainer, TileLayer } from "react-leaflet";
// // import LocationPicker from "./LocationPicker";
// import "leaflet/dist/leaflet.css";

// const AddFranchiseForm = () => {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     address: "",
//     contact: "",
//     revenueSharePercent: 0,
//     location: { lat: 0, lng: 0 },
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const payload = {
//         name: form.name,
//         email: form.email,
//         password: form.password,
//         role: "Franchise",
//         franchiseData: {
//           name: form.name,
//           address: form.address,
//           contact: form.contact,
//           revenueSharePercent: form.revenueSharePercent,
//           location: {
//             type: "Point",
//             coordinates: [form.location.lng, form.location.lat],
//           },
//         },
//       };
//       console.log(payload);
//       const res = await api.post("/users/create", payload);
//       console.log(res);
//       toast.success("Franchise created successfully");
//     } catch (error) {
//       console.error(error);
//       toast.error(error.response?.data?.message || "Error creating franchise");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input name="name" placeholder="Franchise Name" onChange={handleChange} />
//       <input name="email" placeholder="Email" onChange={handleChange} />
//       <input name="password" placeholder="Password" onChange={handleChange} />
//       <input name="address" placeholder="Address" onChange={handleChange} />
//       <input name="contact" placeholder="Contact" onChange={handleChange} />
//       <input
//         type="number"
//         name="revenueSharePercent"
//         placeholder="Revenue Share %"
//         onChange={handleChange}
//       />

//       {/* <div style={{ height: "300px", marginBottom: "1rem" }}>
//         <LocationPicker
//           onSelect={(lat, lng) => setForm({ ...form, location: { lat, lng } })}
//         />
//       </div> */}
//       <MapContainer
//         center={[20.5937, 78.9629]} // Default center (India)
//         zoom={5}
//         style={{ height: "300px", width: "100%" }}
//       >
//         <TileLayer
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           attribution="&copy; OpenStreetMap contributors"
//         />
//         <LocationPicker
//           onSelect={(lat, lng) => setForm({ ...form, location: { lat, lng } })}
//         />
//       </MapContainer>

//       <button type="submit">Create Franchise</button>
//     </form>
//   );
// };
// export default AddFranchiseForm;
import { useState } from "react";
import api from "../../utils/axiosConfig";
import { toast } from "react-toastify";
import LocationPicker from "../LocationPicker/LocationPicker";
import { MapContainer, TileLayer } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
import styles from "./AddFranchiseForm.module.css"; // Import the CSS module
// import { useNavigation } from "react-router";
import { useNavigation } from "react-router-dom";

const AddFranchiseForm = () => {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    contact: "",
    revenueSharePercent: 0,
    location: { lat: 0, lng: 0 },
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // try {
    //   const payload = {
    //     name: form.name,
    //     email: form.email,
    //     password: form.password,
    //     role: "Franchise",
    //     franchiseData: {
    //       name: form.name,
    //       address: form.address,
    //       contact: form.contact,
    //       revenueSharePercent: form.revenueSharePercent,
    //       location: {
    //         type: "Point",
    //         coordinates: [form.location.lng, form.location.lat],
    //       },
    //     },
    //   };
    //   console.log(payload);
    try {
      const payload = {
        name: form.userName, // 👈 user name
        email: form.email,
        password: form.password,
        role: "Franchise",
        franchiseData: {
          name: form.franchiseName, // 👈 franchise name
          address: form.address,
          contact: form.contact,
          revenueSharePercent: form.revenueSharePercent,
          location: {
            type: "Point",
            coordinates: [form.location.lng, form.location.lat],
          },
        },
      };

      console.log(payload);
      const res = await api.post("/users", payload);
      console.log(res);
      toast.success("Franchise created successfully");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Error creating franchise");
    }
  };

  return (
    // <form onSubmit={handleSubmit} className={styles.form}>
    //   <input
    //     name="name"
    //     placeholder="Franchise Name"
    //     onChange={handleChange}
    //     className={styles.input}
    //   />
    //   <input
    //     name="email"
    //     placeholder="Email"
    //     onChange={handleChange}
    //     className={styles.input}
    //   />
    //   <input
    //     name="password"
    //     placeholder="Password"
    //     onChange={handleChange}
    //     className={styles.input}
    //     type="password"
    //   />
    //   <input
    //     name="address"
    //     placeholder="Address"
    //     onChange={handleChange}
    //     className={styles.input}
    //   />
    //   <input
    //     name="contact"
    //     placeholder="Contact"
    //     onChange={handleChange}
    //     className={styles.input}
    //   />
    //   <div className={styles.inputGroup}>
    //     <input
    //       type="number"
    //       name="revenueSharePercent"
    //       placeholder="Revenue Share %"
    //       onChange={handleChange}
    //       className={styles.input}
    //     />
    //   </div>

    //   <div className={styles.mapContainer}>
    //     <MapContainer
    //       center={[20.5937, 78.9629]}
    //       zoom={5}
    //       style={{ height: "300px", width: "100%" }}
    //     >
    //       <TileLayer
    //         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    //         attribution="&copy; OpenStreetMap contributors"
    //       />
    //       <LocationPicker
    //         onSelect={(lat, lng) =>
    //           setForm({ ...form, location: { lat, lng } })
    //         }
    //       />
    //     </MapContainer>
    //   </div>

    //   {form.location.lat !== 0 && form.location.lng !== 0 && (
    //     <div className={styles.locationInfo}>
    //       📍 Selected Location: {form.location.lat.toFixed(4)},{" "}
    //       {form.location.lng.toFixed(4)}
    //     </div>
    //   )}

    //   <button type="submit" className={styles.submitButton}>
    //     Create Franchise
    //   </button>
    // </form>
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        name="userName"
        placeholder="Owner Name"
        onChange={handleChange}
        className={styles.input}
      />
      <input
        name="franchiseName"
        placeholder="Franchise Name"
        onChange={handleChange}
        className={styles.input}
      />
      <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
        className={styles.input}
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
        className={styles.input}
      />
      <input
        name="address"
        placeholder="Address"
        onChange={handleChange}
        className={styles.input}
      />
      <input
        name="contact"
        placeholder="Contact"
        onChange={handleChange}
        className={styles.input}
      />
      <input
        type="number"
        name="revenueSharePercent"
        placeholder="Revenue Share %"
        onChange={handleChange}
        className={styles.input}
      />

      <div className={styles.mapContainer}>
        <MapContainer
          center={[12.9782, 77.5697]}
          zoom={5.5}
          style={{ height: "300px", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          <LocationPicker
            onSelect={(lat, lng) =>
              setForm({ ...form, location: { lat, lng } })
            }
          />
        </MapContainer>
      </div>

      {form.location.lat !== 0 && form.location.lng !== 0 && (
        <div className={styles.locationInfo}>
          📍 Selected Location: {form.location.lat.toFixed(4)},{" "}
          {form.location.lng.toFixed(4)}
        </div>
      )}

      <button
        type="submit"
        className={styles.submitButton}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Creating..." : "Create Franchise"}
      </button>
    </form>
  );
};

export default AddFranchiseForm;
