// export default AddStudent;
// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// // import { setLoading, setError } from "../../features/leads/leadSlice";
// // import api from "../../utils/api"; // ✅ your axios instance (adjust path)
// import styles from "./AddStudent.module.css";
// import {
//   addSingleLead,
//   setError,
//   setLoading,
// } from "../../features/leadSlice/leadSlice";
// import api from "../../utils/axiosConfig";
// const MAX_INSTALLMENTS = 2; // Define the limit

// const AddStudent = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const { leads, loading } = useSelector((state) => state.leads);
//   const [installments, setInstallments] = useState([
//     { amount: "", dueDate: "" },
//   ]);
//   const handleInstallmentChange = (index, e) => {
//     const { name, value } = e.target;
//     const updated = [...installments];
//     updated[index][name] = value;
//     setInstallments(updated);
//   };

//   const addInstallment = () => {
//     // 🎯 FIX: Check the current limit before adding
//     if (installments.length >= MAX_INSTALLMENTS) {
//       alert(`Only ${MAX_INSTALLMENTS} installments are allowed.`);
//       return;
//     }
//     setInstallments([...installments, { amount: "", dueDate: "" }]);
//   };
//   const removeInstallment = (index) => {
//     const updated = installments.filter((_, i) => i !== index);
//     setInstallments(updated);
//   };

//   const [lead, setLead] = useState(null);
//   const [form, setForm] = useState({
//     course: "",
//     qualification: "",
//     totalFee: "",
//     paymentAmount: "",
//     paymentMethod: "Cash",
//   });

//   // ✅ Try to get lead from Redux first
//   useEffect(() => {
//     const existingLead = leads.find((l) => l._id === id);

//     if (existingLead) {
//       setLead(existingLead);
//       setForm((prev) => ({
//         ...prev,
//         course: existingLead.course || "",
//         qualification: existingLead.qualification || "",
//       }));
//       dispatch(setLoading(false));
//     } else {
//       // ✅ Fetch from API if not found in Redux
//       const fetchLead = async () => {
//         dispatch(setLoading(true));
//         try {
//           const { data } = await api.get(`/leads/${id}`);
//           setLead(data);
//           setForm((prev) => ({
//             ...prev,
//             course: data.course || "",
//             qualification: data.qualification || "",
//           }));
//           dispatch(addSingleLead(data));
//         } catch (error) {
//           console.error("Error fetching lead:", error);
//           dispatch(setError("Failed to load lead"));
//         } finally {
//           dispatch(setLoading(false));
//         }
//       };
//       fetchLead();
//     }
//   }, [id, leads, dispatch]);

//   // ✅ Form input changes
//   //   const handleChange = (e) => {
//   //     const { name, value } = e.target;
//   //     setForm((prev) => ({ ...prev, [name]: value }));
//   //   };
//   // ✅ Handle form input changes (with validation)
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     let val = value;

//     // prevent negative values
//     if (name === "totalFee" || name === "paymentAmount") {
//       if (Number(val) < 0) val = 0;
//     }

//     setForm((prev) => ({ ...prev, [name]: val }));
//   };

//   //   const handleSubmit = async (e) => {
//   //     e.preventDefault();

//   //     const total = Number(form.totalFee);
//   //     const payment = Number(form.paymentAmount);

//   //     const validInstallments = installments.filter(
//   //       (inst) => inst.amount !== "" && inst.dueDate !== ""
//   //     );

//   //     const totalInstallments = validInstallments.reduce(
//   //       (sum, inst) => sum + Number(inst.amount || 0),
//   //       0
//   //     );

//   //     // 🎯 Validation: Check if initial payment + installments exceeds the total fee
//   //     if (total < 0 || payment < 0) return alert("Amounts cannot be negative.");
//   //     if (payment > total)
//   //       return alert("Initial payment amount cannot exceed total fee.");
//   //     if (totalInstallments > total)
//   //       return alert("Sum of installments cannot exceed total fee.");
//   //     if (totalInstallments + payment > total)
//   //       return alert(
//   //         "Total of initial payment and all installments cannot exceed total fee."
//   //       );

//   //     try {
//   //       await api.put(`/student/${id}/convert`, {
//   //         ...form,
//   //         installments,
//   //       });
//   //       alert("Lead successfully converted to student!");
//   //       navigate("/franchise/my-lead-list");
//   //     } catch (error) {
//   //       console.error("Error converting lead:", error);
//   //       alert(error.response?.data?.message || "Error enrolling student");
//   //     }
//   //   };
//   //   const handleSubmit = async (e) => {
//   //     e.preventDefault();

//   //     const total = Number(form.totalFee);
//   //     const payment = Number(form.paymentAmount);

//   //     // Filter out empty installment rows for accurate summation
//   //     let validInstallments = installments.filter(
//   //       (inst) => inst.amount !== "" && inst.dueDate !== ""
//   //     );

//   //     // 🎯 NEW LOGIC: If total fee is paid upfront, clear installments
//   //     if (total > 0 && total === payment) {
//   //       validInstallments = [];
//   //     }
//   //     // 🎯 NEW LOGIC: If total fee is paid upfront, alert user if they added installments
//   //     else if (total > 0 && total === payment && validInstallments.length > 0) {
//   //       // This is a redundant check since we clear validInstallments above,
//   //       // but it's a good user experience alert.
//   //       // For simplicity, stick to the clearing logic above.
//   //     }

//   //     const totalInstallments = validInstallments.reduce(
//   //       (sum, inst) => sum + Number(inst.amount || 0),
//   //       0
//   //     );

//   //     // 🎯 Validation: Check if initial payment + installments exceeds the total fee
//   //     if (total < 0 || payment < 0) return alert("Amounts cannot be negative.");
//   //     if (payment > total)
//   //       return alert("Initial payment amount cannot exceed total fee.");
//   //     if (totalInstallments > total)
//   //       return alert("Sum of installments cannot exceed total fee.");
//   //     if (totalInstallments + payment > total)
//   //       return alert(
//   //         "Total of initial payment and all installments cannot exceed total fee."
//   //       );

//   //     try {
//   //       await api.put(`/student/${id}/convert`, {
//   //         ...form,
//   //         // Send the (potentially cleared) validInstallments array
//   //         installments: validInstallments,
//   //       });
//   //       alert("Lead successfully converted to student!");
//   //       navigate("/franchise/my-lead-list");
//   //     } catch (error) {
//   //       console.error("Error converting lead:", error);
//   //       alert(error.response?.data?.message || "Error enrolling student");
//   //     }
//   //   };
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const total = Number(form.totalFee);
//     const payment = Number(form.paymentAmount);

//     let validInstallments = installments.filter(
//       (inst) => inst.amount !== "" && inst.dueDate !== ""
//     );

//     // Basic validations
//     if (total < 0 || payment < 0) return alert("Amounts cannot be negative.");
//     if (payment > total)
//       return alert("Initial payment amount cannot exceed total fee.");

//     const totalInstallments = validInstallments.reduce(
//       (sum, inst) => sum + Number(inst.amount || 0),
//       0
//     );

//     if (totalInstallments > total)
//       return alert("Sum of installments cannot exceed total fee.");
//     if (totalInstallments + payment > total)
//       return alert(
//         "Total of initial payment and all installments cannot exceed total fee."
//       );

//     // 🎯 If total fee paid upfront
//     if (total > 0 && total === payment) {
//       if (installments.length > 0) {
//         alert(
//           "Full payment received upfront, so installments are not needed. They will be ignored."
//         );
//       }
//       validInstallments = [];
//     }

//     try {
//       await api.put(`/student/${id}/convert`, {
//         ...form,
//         installments: validInstallments,
//       });
//       alert("Lead successfully converted to student!");
//       navigate("/franchise/my-lead-list");
//     } catch (error) {
//       console.error("Error converting lead:", error);
//       alert(error.response?.data?.message || "Error enrolling student");
//     }
//   };

//   if (loading) return <p>Loading lead details...</p>;
//   if (!lead) return <p>Lead not found.</p>;

//   return (
//     <div className={styles.container}>
//       <h2 className={styles.heading}>Enroll Student</h2>

//       <form onSubmit={handleSubmit} className={styles.form}>
//         {/* Lead Info */}
//         <div className={styles.section}>
//           <h3 className={styles.sectionTitle}>Lead Details</h3>
//           <div className={styles.row}>
//             <label>Name:</label>
//             <input type="text" value={lead.name} readOnly />
//           </div>
//           <div className={styles.row}>
//             <label>Contact:</label>
//             <input type="text" value={lead.contact?.phone || "—"} readOnly />
//           </div>
//         </div>

//         {/* Student Info */}
//         <div className={styles.section}>
//           <h3 className={styles.sectionTitle}>Student Details</h3>
//           <div className={styles.row}>
//             <label>Course:</label>
//             <input
//               name="course"
//               value={form.course}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className={styles.row}>
//             <label>Qualification:</label>
//             <input
//               name="qualification"
//               value={form.qualification}
//               onChange={handleChange}
//             />
//           </div>
//         </div>

//         {/* Payment Info */}
//         <div className={styles.section}>
//           <h3 className={styles.sectionTitle}>Payment Details</h3>
//           {/* <div className={styles.row}>
//             <label>Total Fee:</label>
//             <input
//               name="totalFee"
//               type="number"
//               value={form.totalFee}
//               onChange={handleChange}
//               required
//             />
//           </div> */}
//           {/* <div className={styles.row}>
//             <label>Payment Amount:</label>
//             <input
//               name="paymentAmount"
//               type="number"
//               value={form.paymentAmount}
//               onChange={handleChange}
//               required
//             />
//           </div> */}
//           {/* <div className={styles.row}>
//             <label>Total Fee:</label>
//             <input
//               name="totalFee"
//               type="number"
//               min="0"
//               value={form.totalFee}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className={styles.row}>
//             <label>Payment Amount:</label>
//             <input
//               name="paymentAmount"
//               type="number"
//               min="0"
//               max={form.totalFee || undefined}
//               value={form.paymentAmount}
//               onChange={handleChange}
//               required
//             />
//           </div> */}
//           <div className={styles.row}>
//             <label>Total Fee:</label>
//             <input
//               name="totalFee"
//               type="number"
//               min="0"
//               value={form.totalFee}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className={styles.row}>
//             <label>Payment Amount:</label>
//             <input
//               name="paymentAmount"
//               type="number"
//               min="0"
//               max={form.totalFee || undefined}
//               value={form.paymentAmount}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           {/* ======================= */}
//           <div className={styles.installmentSection}>
//             <div className={styles.section}>
//               {/* <h3 className={styles.sectionTitle}>Installments (Optional)</h3> */}
//               <h3 className={styles.sectionTitle}>
//                 Installments (Maximum {MAX_INSTALLMENTS} installments allowed)
//               </h3>

//               {installments.map((inst, index) => (
//                 <div
//                   key={index}
//                   className={(styles.row, styles.installmentRow)}
//                 >
//                   <label>Installment {index + 1}</label>
//                   <input
//                     type="number"
//                     name="amount"
//                     min="0"
//                     placeholder="Amount"
//                     value={inst.amount}
//                     onChange={(e) => handleInstallmentChange(index, e)}
//                     required
//                   />
//                   <input
//                     type="date"
//                     name="dueDate"
//                     value={inst.dueDate}
//                     onChange={(e) => handleInstallmentChange(index, e)}
//                     required
//                   />
//                   {installments.length > 1 && (
//                     <button
//                       type="button"
//                       className={styles.removeButton}
//                       onClick={() => removeInstallment(index)}
//                     >
//                       Remove
//                     </button>
//                   )}
//                 </div>
//               ))}

//               {/* <button
//                 type="button"
//                 onClick={addInstallment}
//                 className={styles.addButton}
//               >
//                 + Add Installment
//               </button> */}
//               <button
//                 type="button"
//                 onClick={addInstallment}
//                 className={styles.addButton}
//                 // 🎯 Disable button if limit is reached
//                 disabled={installments.length >= MAX_INSTALLMENTS}
//               >
//                 + Add Installment
//               </button>
//             </div>
//           </div>

//           {/* ======================= */}

//           <div className={styles.row}>
//             <label>Payment Method:</label>
//             <select
//               name="paymentMethod"
//               value={form.paymentMethod}
//               onChange={handleChange}
//             >
//               <option value="Cash">Cash</option>
//               <option value="Card">Card</option>
//               <option value="UPI">UPI</option>
//               <option value="Bank Transfer">Bank Transfer</option>
//             </select>
//           </div>
//         </div>

//         <div className={styles.btnContainer}>
//           <button type="submit" className={styles.submitBtn}>
//             Enroll Student
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AddStudent;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import styles from "./AddStudent.module.css";
import {
  addSingleLead,
  setError,
  setLoading,
} from "../../features/leadSlice/leadSlice";
import api from "../../utils/axiosConfig";

const MAX_INSTALLMENTS = 2;

const AddStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { leads, loading } = useSelector((state) => state.leads);

  const [lead, setLead] = useState(null);
  const [installments, setInstallments] = useState([
    { amount: "", dueDate: "" },
  ]);
  const [form, setForm] = useState({
    course: "",
    qualification: "",
    totalFee: "",
    paymentAmount: "",
    paymentMethod: "Cash",
  });

  // ✅ Try to get lead from Redux first
  useEffect(() => {
    const existingLead = leads.find((l) => l._id === id);

    if (existingLead) {
      setLead(existingLead);
      setForm((prev) => ({
        ...prev,
        course: existingLead.course || "",
        qualification: existingLead.qualification || "",
      }));
      dispatch(setLoading(false));
    } else {
      // ✅ Fetch from API if not found in Redux
      const fetchLead = async () => {
        dispatch(setLoading(true));
        try {
          const { data } = await api.get(`/leads/${id}`);
          setLead(data);
          setForm((prev) => ({
            ...prev,
            course: data.course || "",
            qualification: data.qualification || "",
          }));
          dispatch(addSingleLead(data));
        } catch (error) {
          console.error("Error fetching lead:", error);
          dispatch(setError("Failed to load lead"));
        } finally {
          dispatch(setLoading(false));
        }
      };
      fetchLead();
    }
  }, [id, leads, dispatch]);

  // ✅ Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    let val = value;

    // Prevent negative values
    if (name === "totalFee" || name === "paymentAmount") {
      if (Number(val) < 0) val = 0;
    }

    setForm((prev) => ({ ...prev, [name]: val }));
  };

  // ✅ Handle installment change
  //   const handleInstallmentChange = (index, e) => {
  //     const { name, value } = e.target;
  //     const updated = [...installments];
  //     updated[index][name] = value;
  //     setInstallments(updated);
  //   };
  // ✅ Handle installment change
  const handleInstallmentChange = (index, field, value) => {
    const updated = [...installments];
    updated[index][field] = value;
    setInstallments(updated);
  };

  // ✅ Add installment
  const addInstallment = () => {
    if (installments.length >= MAX_INSTALLMENTS) {
      alert(`Only ${MAX_INSTALLMENTS} installments are allowed.`);
      return;
    }
    setInstallments([...installments, { amount: "", dueDate: "" }]);
  };

  // ✅ Remove installment
  const removeInstallment = (index) => {
    const updated = installments.filter((_, i) => i !== index);
    setInstallments(updated);
  };

  // ✅ Handle form submission
  //   const handleSubmit = async (e) => {
  //     e.preventDefault();

  //     const total = Number(form.totalFee);
  //     const payment = Number(form.paymentAmount);

  //     let validInstallments = installments.filter(
  //       (inst) => inst.amount !== "" && inst.dueDate !== ""
  //     );

  //     // 🎯 Basic validations
  //     if (total < 0 || payment < 0) return alert("Amounts cannot be negative.");
  //     if (payment > total)
  //       return alert("Initial payment amount cannot exceed total fee.");

  //     const totalInstallments = validInstallments.reduce(
  //       (sum, inst) => sum + Number(inst.amount || 0),
  //       0
  //     );

  //     if (totalInstallments > total)
  //       return alert("Sum of installments cannot exceed total fee.");
  //     if (totalInstallments + payment > total)
  //       return alert(
  //         "Total of initial payment and all installments cannot exceed total fee."
  //       );

  //     // 🎯 If total fee paid upfront
  //     if (total > 0 && total === payment) {
  //       if (installments.length > 0) {
  //         alert(
  //           "Full payment received upfront, so installments are not needed. They will be ignored."
  //         );
  //       }
  //       validInstallments = [];
  //     }

  //     try {
  //       await api.put(`/student/${id}/convert`, {
  //         ...form,
  //         installments: validInstallments,
  //       });
  //       alert("Lead successfully converted to student!");
  //       navigate("/franchise/my-lead-list");
  //     } catch (error) {
  //       console.error("Error converting lead:", error);
  //       alert(error.response?.data?.message || "Error enrolling student");
  //     }
  //   };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const total = Number(form.totalFee);
    const payment = Number(form.paymentAmount);

    // 🧩 Validation: Negative values not allowed
    if (total < 0 || payment < 0) {
      alert("Amounts cannot be negative.");
      return;
    }

    // 🧩 Validation: Payment cannot exceed total fee
    if (payment > total) {
      alert("Payment amount cannot exceed total fee.");
      return;
    }

    // ✅ Case 1: Fully paid → no installments
    if (total === payment) {
      try {
        await api.put(`/student/${id}/convert`, {
          ...form,
          installments: [], // no installments
        });
        alert("Lead successfully converted to student (fully paid)!");
        navigate("/franchise/my-lead-list");
      } catch (error) {
        console.error("Error converting lead:", error);
        alert(error.response?.data?.message || "Error enrolling student");
      }
      return;
    }

    // ✅ Case 2: Partial payment → check installments
    const validInstallments = installments.filter(
      (inst) => inst.amount !== "" && inst.dueDate !== ""
    );

    const totalInstallments = validInstallments.reduce(
      (sum, inst) => sum + Number(inst.amount || 0),
      0
    );

    // 🧩 Validation: total = payment + installments
    if (payment + totalInstallments !== total) {
      alert(
        `The sum of payment (${payment}) and installments (${totalInstallments}) must equal total fee (${total}).`
      );
      return;
    }

    try {
      await api.put(`/student/${id}/convert`, {
        ...form,
        installments: validInstallments,
      });
      alert("Lead successfully converted to student!");
      navigate("/franchise/my-lead-list");
    } catch (error) {
      console.error("Error converting lead:", error);
      alert(error.response?.data?.message || "Error enrolling student");
    }
  };

  if (loading) return <p>Loading lead details...</p>;
  if (!lead) return <p>Lead not found.</p>;

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Enroll Student</h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        {/* ========== Lead Info ========== */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Lead Details</h3>
          <div className={styles.row}>
            <label>Name:</label>
            <input type="text" value={lead.name} readOnly />
          </div>
          <div className={styles.row}>
            <label>Contact:</label>
            <input type="text" value={lead.contact?.phone || "—"} readOnly />
          </div>
        </div>

        {/* ========== Student Info ========== */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Student Details</h3>
          <div className={styles.row}>
            <label>Course:</label>
            <input
              name="course"
              value={form.course}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.row}>
            <label>Qualification:</label>
            <input
              name="qualification"
              value={form.qualification}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* ========== Payment Info ========== */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Payment Details</h3>

          <div className={styles.row}>
            <label>Total Fee:</label>
            <input
              name="totalFee"
              type="number"
              min="0"
              value={form.totalFee}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.row}>
            <label>Payment Amount:</label>
            <input
              name="paymentAmount"
              type="number"
              min="0"
              max={form.totalFee || undefined}
              value={form.paymentAmount}
              onChange={handleChange}
              required
            />
          </div>

          {/* ========== Installments Section ========== */}
          {/* <div className={styles.installmentSection}>
            <h3 className={styles.sectionTitle}>
              Installments (Maximum {MAX_INSTALLMENTS})
            </h3>

            {installments.map((inst, index) => (
              <div key={index} className={styles.installmentRow}>
                <label>Installment {index + 1}</label>
                <input
                  type="number"
                  name="amount"
                  min="0"
                  placeholder="Amount"
                  value={inst.amount}
                  onChange={(e) => handleInstallmentChange(index, e)}
                  required
                />
                <input
                  type="date"
                  name="dueDate"
                  value={inst.dueDate}
                  onChange={(e) => handleInstallmentChange(index, e)}
                  required
                />
                {installments.length > 1 && (
                  <button
                    type="button"
                    className={styles.removeButton}
                    onClick={() => removeInstallment(index)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addInstallment}
              className={styles.addButton}
              disabled={installments.length >= MAX_INSTALLMENTS}
            >
              + Add Installment
            </button>
          </div> */}
          {/* ✅ Show installments only if partial payment */}
          {Number(form.totalFee) > Number(form.paymentAmount) && (
            <div className={styles.installmentsSection}>
              {/* <h4 className={styles.subHeading}>Installments</h4> */}
              <h4 style={{ color: "white" }}>
                Installments (Max {MAX_INSTALLMENTS})
              </h4>

              {/* Add Installment Rows */}
              {installments.map((inst, index) => (
                <div key={index} className={styles.installmentRow}>
                  <div className={styles.row}>
                    <label>Amount:</label>
                    <input
                      type="number"
                      value={inst.amount}
                      onChange={(e) =>
                        handleInstallmentChange(index, "amount", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className={styles.row}>
                    <label>Due Date:</label>
                    <input
                      type="date"
                      value={inst.dueDate}
                      onChange={(e) =>
                        handleInstallmentChange(
                          index,
                          "dueDate",
                          e.target.value
                        )
                      }
                      required
                    />
                  </div>
                  <button
                    type="button"
                    className={styles.removeButton}
                    onClick={() => removeInstallment(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <button
                type="button"
                className={styles.addButton}
                onClick={addInstallment}
                disabled={installments.length >= MAX_INSTALLMENTS}
              >
                + Add Installment
              </button>
            </div>
          )}

          <div className={styles.row}>
            <label>Payment Method:</label>
            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
            >
              <option value="Cash">Cash</option>
              <option value="Card">Card</option>
              <option value="UPI">UPI</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>
        </div>

        <div className={styles.btnContainer}>
          <button type="submit" className={styles.submitBtn}>
            Enroll Student
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddStudent;
