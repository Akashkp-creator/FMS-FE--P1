// import Filter from "../../components/LeadPageComponents/Filter";
// import LeadTable from "../../components/LeadPageComponents/LeadTable";

// const LeadList = () => {
//   return (
//     <div>
//       <Filter />
//       <LeadTable />
//     </div>
//   );
// };
// export default LeadList;

import Filter from "../../components/LeadPageComponents/Filter";
import LeadTable from "../../components/LeadPageComponents/LeadTable";
import Pagination from "../../components/LeadPageComponents/Pagination";
import styles from "./LeadList.module.css";

const LeadList = () => {
  return (
    <div className={styles.leadListContainer}>
      {/* Background with gradient */}
      <div className={styles.backgroundGradient}></div>

      {/* Content */}
      <div className={styles.content}>
        <Filter />
        <LeadTable />
        <Pagination />
      </div>
    </div>
  );
};

export default LeadList;
