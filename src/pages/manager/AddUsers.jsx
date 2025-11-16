// src/pages/manager/AddUsers.jsx
import { useState } from "react";
import AddChannelPartnerForm from "../../components/AddChannelPartnerForm/AddChannelPartnerForm";
import AddFranchiseForm from "../../components/AddFranchiseForm/AddFranchiseForm";

import styles from "./AddUsers.module.css";
import { Building, Users } from "lucide-react"; // Optional icons

const AddUsers = () => {
  const [activeTab, setActiveTab] = useState("franchise");

  return (
    <div className={styles.addUsersPage}>
      {/* ---------------- HEADER ---------------- */}
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.titleSection}>
            <div className={styles.headerIcon}>
              <Building size={36} />
            </div>

            <div>
              <h1 className={styles.title}>Add Users</h1>
              <p className={styles.subtitle}>
                Create new franchise or channel partner accounts
              </p>
            </div>
          </div>

          {/* --------- ACTIVE TAB INFO -------- */}
          <div className={styles.activeTabInfo}>
            <div className={styles.tabIcon}>
              {activeTab === "franchise" ? (
                <Building size={28} />
              ) : (
                <Users size={28} />
              )}
            </div>
            <div>
              <p className={styles.activeTabTitle}>
                {activeTab === "franchise"
                  ? "Franchise Registration"
                  : "Channel Partner Registration"}
              </p>
              <p className={styles.activeTabDescription}>
                {activeTab === "franchise"
                  ? "Create a new franchise center"
                  : "Add a new channel partner"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- TABS NAVIGATION ---------------- */}
      <div className={styles.tabsContainer}>
        <div className={styles.tabs}>
          {/* Franchise Tab */}
          <div
            className={`${styles.tab} ${
              activeTab === "franchise" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("franchise")}
          >
            <div className={styles.tabIconWrapper}>
              <Building size={26} />
            </div>
            <span className={styles.tabLabel}>Franchise</span>

            {activeTab === "franchise" && (
              <div className={styles.activeIndicator}></div>
            )}
          </div>

          {/* Channel Partner Tab */}
          <div
            className={`${styles.tab} ${
              activeTab === "channel" ? styles.active : ""
            }`}
            onClick={() => setActiveTab("channel")}
          >
            <div className={styles.tabIconWrapper}>
              <Users size={26} />
            </div>
            <span className={styles.tabLabel}>Channel Partner</span>

            {activeTab === "channel" && (
              <div className={styles.activeIndicator}></div>
            )}
          </div>
        </div>
      </div>

      {/* ---------------- FORM CONTENT ---------------- */}
      <div className={styles.formContainer}>
        <div className={styles.formContent}>
          {activeTab === "franchise" && <AddFranchiseForm />}
          {activeTab === "channel" && <AddChannelPartnerForm />}
        </div>
      </div>
    </div>
  );
};

export default AddUsers;
