// import { Form, Link } from "react-router-dom"; // Assuming React Router v6

// const Filter = () => {
//   return (
//     // 🎯 ADD mt-28 class here. Adjust '28' (which is 7rem)
//     // based on the height of your Navbar to ensure adequate clearance.
//     <Form className="bg-base-200 rounded-md px-8 py-4 grid gap-x-4 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-center mt-28">
//       {/* 1. Name Input Field */}
//       <div className="form-control">
//         <label htmlFor="name" className="label">
//           <span className="label-text text-white">Name</span>
//         </label>
//         <input
//           type="text"
//           name="name"
//           id="name"
//           placeholder="e.g., John Doe"
//           className="input input-bordered input-sm w-full"
//         />
//       </div>

//       {/* 2. Status Select Field */}
//       <div className="form-control">
//         <label htmlFor="status" className="label">
//           <span className="label-text text-white">Status</span>
//         </label>
//         <select
//           name="status"
//           id="status"
//           className="select select-bordered select-sm w-full"
//           defaultValue=""
//         >
//           <option value="">All Statuses</option>
//           <option value="New">New</option>
//           <option value="Contacted">Contacted</option>
//           <option value="Interested">Interested</option>
//           <option value="Enrolled">Enrolled</option>
//           <option value="Not Interested">Not Interested</option>
//         </select>
//       </div>

//       {/* 3. Search and Reset Buttons (occupy one grid column) */}
//       <div className="flex gap-4 self-end">
//         <button type="submit" className="btn btn-primary btn-sm">
//           Search
//         </button>
//         <Link to="/products" className="btn btn-accent btn-sm">
//           Reset
//         </Link>
//       </div>
//     </Form>
//   );
// };

// export default Filter;

import { Form, Link, useLoaderData } from "react-router-dom";
import { Search, Filter as FilterIcon, RefreshCw } from "lucide-react";
import styles from "./Filter.module.css";

const Filter = () => {
  const { params } = useLoaderData();
  return (
    <Form className={styles.filterContainer}>
      {/* Background Effects */}
      <div className={styles.backgroundEffects}>
        <div className={styles.glowCircle1}></div>
        <div className={styles.glowCircle2}></div>
      </div>

      <div className={styles.filterContent}>
        {/* Header */}
        <div className={styles.header}>
          <FilterIcon className={styles.headerIcon} />
          <h2 className={styles.title}>Filter Leads</h2>
          <p className={styles.subtitle}>
            Refine your search to find specific leads
          </p>
        </div>

        {/* Filter Grid */}
        <div className={styles.filterGrid}>
          {/* Name Input Field */}
          <div className={styles.inputGroup}>
            <label htmlFor="name" className={styles.label}>
              <span>Name</span>
            </label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="e.g., Raju"
              className={styles.input}
              defaultValue={params.name}
            />
          </div>

          {/* Status Select Field */}
          <div className={styles.inputGroup}>
            <label htmlFor="status" className={styles.label}>
              <span>Status</span>
            </label>
            <select
              name="status"
              id="status"
              className={styles.select}
              defaultValue={params.status}
            >
              <option value="">All Statuses</option>
              <option value="New">New</option>
              {/* <option value="Contacted">Contacted</option>
              <option value="Interested">Interested</option> */}
              <option value="Enrolled">Enrolled</option>
              <option value="Not Interested">Not Interested</option>
            </select>
          </div>

          {/* Course Input Field */}
          {/* <div className={styles.inputGroup}>
            <label htmlFor="course" className={styles.label}>
              <span>Course</span>
            </label>
            <input
              type="text"
              name="course"
              id="course"
              placeholder="e.g., Web Development"
              className={styles.input}
            />
          </div> */}

          {/* Source Select Field */}
          {/* <div className={styles.inputGroup}>
            <label htmlFor="source" className={styles.label}>
              <span>Source</span>
            </label>
            <select
              name="source"
              id="source"
              className={styles.select}
              defaultValue=""
            >
              <option value="">All Sources</option>
              <option value="Channel Partner">Channel Partner</option>
              <option value="Franchise Enquiry">Franchise Enquiry</option>
              <option value="Direct">Direct</option>
              <option value="Other">Other</option>
            </select>
          </div> */}

          {/* Date Range */}
          {/* <div className={styles.inputGroup}>
            <label htmlFor="dateFrom" className={styles.label}>
              <span>From Date</span>
            </label>
            <input
              type="date"
              name="dateFrom"
              id="dateFrom"
              className={styles.input}
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="dateTo" className={styles.label}>
              <span>To Date</span>
            </label>
            <input
              type="date"
              name="dateTo"
              id="dateTo"
              className={styles.input}
            />
          </div> */}
        </div>

        {/* Action Buttons */}
        <div className={styles.buttonGroup}>
          <button type="submit" className={styles.searchButton}>
            <Search size={18} />
            <span>Search Leads</span>
          </button>
          <Link to="/franchise/my-lead-list" className={styles.resetButton}>
            <RefreshCw size={18} />
            <span>Reset Filters</span>
          </Link>
        </div>
      </div>
    </Form>
  );
};

export default Filter;
