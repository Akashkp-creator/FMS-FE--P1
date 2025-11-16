import { motion } from "framer-motion";
import { Target, Eye, Users } from "lucide-react"; // 👈 nice icons
import styles from "./AboutSection.module.css";
// import aboutImg from "../assets/about-team.jpg"; // replace as needed

const AboutSection = () => {
  return (
    <section className={styles.aboutSection} id="about">
      <motion.div
        className={styles.aboutContent}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* <div className={styles.textContent}>
          <h2 className={styles.title}>About Our Platform</h2>
          <p className={styles.subtitle}>
            Empowering education through technology and collaboration.
          </p>

          <p className={styles.description}>
            Our platform connects <strong>Students</strong>,{" "}
            <strong>Trainers</strong>, and <strong>Franchises</strong> under one
            unified ecosystem. We believe in transparent growth, efficient
            communication, and real-time progress tracking.
          </p>

          <p className={styles.description}>
            With advanced role-based access and automated workflows, we simplify
            operations—from lead generation to student enrollment and revenue
            management—so every partner can focus on creating value.
          </p>

          <div className={styles.stats}>
            <div className={styles.statBox}>
              <h3>50+</h3>
              <p>Active Franchises</p>
            </div>
            <div className={styles.statBox}>
              <h3>10K+</h3>
              <p>Students Enrolled</p>
            </div>
            <div className={styles.statBox}>
              <h3>500+</h3>
              <p>Trainers Onboarded</p>
            </div>
          </div>
        </div> */}
        <section className={styles.aboutSection}>
          <div className={styles.aboutContainer}>
            <h2 className={styles.aboutTitle}>About Our Platform</h2>
            <p className={styles.aboutSubtitle}>
              Empowering education through technology and collaboration.
            </p>

            <p className={styles.aboutDescription}>
              Our platform connects <strong>Students</strong>,{" "}
              <strong>Trainers</strong>, and <strong>Franchises</strong> under
              one unified ecosystem. We believe in transparent growth, efficient
              communication, and real-time progress tracking.
              <br />
              <br />
              With advanced role-based access and automated workflows, we
              simplify operations—from lead generation to student enrollment and
              revenue management—so every partner can focus on creating value.
            </p>

            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <h3 className={styles.statNumber}>50+</h3>
                <p className={styles.statLabel}>Active Franchises</p>
              </div>
              <div className={styles.statCard}>
                <h3 className={styles.statNumber}>10K+</h3>
                <p className={styles.statLabel}>Students Enrolled</p>
              </div>
              <div className={styles.statCard}>
                <h3 className={styles.statNumber}>500+</h3>
                <p className={styles.statLabel}>Trainers Onboarded</p>
              </div>
            </div>
          </div>
        </section>
        <motion.div
          className={styles.imageContainer}
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {/* <img src={aboutImg} alt="Our Team" className={styles.image} /> */}
        </motion.div>
      </motion.div>

      {/* 💡 Mission & Vision Section */}
      <motion.div
        className={styles.missionVisionSection}
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h2 className={styles.subHeading}>Our Mission & Vision</h2>
        <p className={styles.missionIntro}>
          We are committed to creating an ecosystem where education meets
          innovation — ensuring that learning, management, and growth happen
          seamlessly together.
        </p>

        <div className={styles.missionCards}>
          <div className={styles.card}>
            <Target className={styles.icon} />
            <h3>Our Mission</h3>
            <p>
              To empower franchises, trainers, and students through digital
              transformation — enabling better collaboration, transparency, and
              measurable success.
            </p>
          </div>

          <div className={styles.card}>
            <Eye className={styles.icon} />
            <h3>Our Vision</h3>
            <p>
              To be the leading education technology ecosystem that bridges the
              gap between learning and real-world growth, powered by smart data
              and meaningful connections.
            </p>
          </div>

          <div className={styles.card}>
            <Users className={styles.icon} />
            <h3>Our Values</h3>
            <p>
              Integrity, collaboration, and excellence drive everything we do.
              We believe success grows when people grow together.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
