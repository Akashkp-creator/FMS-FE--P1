import InstallmentFilter from "../../components/Installment/InstallmentFilter";
import styles from "./Installment.module.css";

const Installment = () => {
  return (
    <div className={styles.leadListContainer}>
      {/* Background with gradient */}
      <div className={styles.backgroundGradient}></div>

      {/* Content */}
      <div className={styles.content}>
        <InstallmentFilter />
        {/* <LeadTable />
        <Pagination /> */}
      </div>
    </div>
  );
};
export default Installment;
