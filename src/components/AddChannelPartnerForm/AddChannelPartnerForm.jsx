// import { useState } from "react";
// import api from "../../utils/axiosConfig";
// import { toast } from "react-toastify";
// import styles from "./AddChannelPartnerForm.module.css";

// const AddChannelPartnerForm = () => {
//   const [loading, setLoading] = useState(false);
//   const [form, setForm] = useState({
//     userName: "",
//     email: "",
//     password: "",
//     partnerName: "",
//     phone: "",
//     address: "",
//     commissionPercent: 0,
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const payload = {
//         name: form.userName, // user’s name
//         email: form.email,
//         password: form.password,
//         role: "ChannelPartner",
//         channelPartnerData: {
//           name: form.partnerName, // partner company name
//           contact: { phone: form.phone },
//           address: form.address,
//           commissionPercent: form.commissionPercent,
//         },
//       };

//       const res = await api.post("/users/create", payload);
//       toast.success("Channel Partner created successfully");
//       console.log("✅ Partner Created:", res.data);
//     } catch (error) {
//       console.error("❌ Error creating partner:", error);
//       toast.error(error.response?.data?.message || "Error creating partner");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className={styles.form}>
//       <h2 className={styles.heading}>Add Channel Partner</h2>

//       <input
//         name="userName"
//         placeholder="User Name"
//         onChange={handleChange}
//         className={styles.input}
//       />
//       <input
//         name="email"
//         type="email"
//         placeholder="Email"
//         onChange={handleChange}
//         className={styles.input}
//       />
//       <input
//         name="password"
//         type="password"
//         placeholder="Password"
//         onChange={handleChange}
//         className={styles.input}
//       />
//       <input
//         name="partnerName"
//         placeholder="Channel Partner Name"
//         onChange={handleChange}
//         className={styles.input}
//       />
//       <input
//         name="phone"
//         placeholder="Phone Number"
//         onChange={handleChange}
//         className={styles.input}
//       />
//       <input
//         name="address"
//         placeholder="Address"
//         onChange={handleChange}
//         className={styles.input}
//       />
//       <input
//         type="number"
//         name="commissionPercent"
//         placeholder="Commission %"
//         onChange={handleChange}
//         className={styles.input}
//       />

//       <button type="submit" className={styles.submitButton} disabled={loading}>
//         {loading ? "Creating..." : "Create Channel Partner"}
//       </button>
//     </form>
//   );
// };

// export default AddChannelPartnerForm;
// src/components/AddChannelPartnerForm.jsx
import { useState } from "react";
import {
  Users,
  User,
  Mail,
  Lock,
  Building,
  Phone,
  MapPin,
  Percent,
  Save,
} from "lucide-react";
import api from "../../utils/axiosConfig";
import { toast } from "react-toastify";
import styles from "./AddChannelPartnerForm.module.css";

const AddChannelPartnerForm = () => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    userName: "",
    email: "",
    password: "",
    partnerName: "",
    phone: "",
    address: "",
    commissionPercent: 0,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        name: form.userName,
        email: form.email,
        password: form.password,
        role: "ChannelPartner",
        channelPartnerData: {
          name: form.userName,
          contact: { phone: form.phone },
          address: form.address,
          commissionPercent: parseFloat(form.commissionPercent),
        },
      };
      console.log(payload);
      const res = await api.post("/users", payload);
      // toast.success("🎉 Channel Partner created successfully!");

      // Reset form
      setForm({
        userName: "",
        email: "",
        password: "",
        partnerName: "",
        phone: "",
        address: "",
        commissionPercent: 0,
      });

      console.log("✅ Partner Created:", res.data);
      toast.success("🎉 Channel Partner created successfully!");
    } catch (error) {
      console.error("❌ Error creating partner:", error);
      toast.error(error.response?.data?.message || "Error creating partner");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* <div className={styles.header}>
        <Users className={styles.headerIcon} />
        <div>
          <h2 className={styles.title}>Add Channel Partner</h2>
          <p className={styles.subtitle}>
            Create a new channel partner for your referral network
          </p>
        </div>
      </div> */}

      <form onSubmit={handleSubmit} className={styles.form}>
        {/* User Account Section */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <User size={18} />
            User Account
          </h3>
          <div className={styles.allInputs}>
            <div className={styles.inputGrid}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>
                  <User size={16} />
                  <span>User Name *</span>
                </label>
                <input
                  name="userName"
                  value={form.userName}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="Enter user's full name"
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>
                  <Mail size={16} />
                  <span>Email Address *</span>
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="Enter email address"
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>
                  <Lock size={16} />
                  <span>Password *</span>
                </label>
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="Set secure password"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Partner Details Section */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>
            <Building size={18} />
            Partner Details
          </h3>
          <div className={styles.inputGrid}>
            {/* <div className={styles.inputGroup}>
              <label className={styles.label}>
                <Building size={16} />
                <span>Partner Name *</span>
              </label>
              <input
                name="partnerName"
                // value={form.partnerName}
                // value={form.name}
                onChange={handleChange}
                className={styles.input}
                placeholder="Enter company/organization name"
                required
                disabled={true}
              />
            </div> */}

            <div className={styles.inputGroup}>
              <label className={styles.label}>
                <Phone size={16} />
                <span>Phone Number *</span>
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className={styles.input}
                placeholder="Enter contact number"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>
                <MapPin size={16} />
                <span>Address *</span>
              </label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                className={styles.input}
                placeholder="Enter complete address"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>
                <Percent size={16} />
                <span>Commission Percentage</span>
              </label>
              <div className={styles.commissionWrapper}>
                <input
                  type="number"
                  name="commissionPercent"
                  value={form.commissionPercent}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="0"
                  min="0"
                  max="100"
                  step="0.1"
                />
                <span className={styles.percentSymbol}>%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Commission Preview */}
        {form.commissionPercent > 0 && (
          <div className={styles.commissionPreview}>
            <div className={styles.previewCard}>
              <Percent className={styles.previewIcon} />
              <div>
                <h4>Commission Rate</h4>
                <p>{form.commissionPercent}% per successful enrollment</p>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className={styles.submitSection}>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading ? (
              <div className={styles.loadingSpinner}></div>
            ) : (
              <>
                <Save size={18} />
                <span>Create Channel Partner</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddChannelPartnerForm;
