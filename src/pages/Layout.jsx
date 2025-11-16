// import React from "react";
// import { Outlet } from "react-router-dom";
// import Navbar from "../components/Navbar/Navbar";
// import Footer from "../components/Footer/Footer";
// // import Navbar from "../../components/Navbar/Navbar";
// // import Footer from "../../components/Footer";
// // import AnimatedNavBar from "./AnimatedNavBar";

// const Layout = () => {
//   // console.log("hi hello", Outlet);

//   return (
//     <>
//       {/* <AnimatedNavBar /> */}
//       <Navbar />
//       <main>
//         <Outlet /> {/* ✅ This renders the page content */}
//       </main>
//       <Footer />
//     </>
//   );
// };

// export default Layout;

import React from "react";
import { Outlet, useNavigation } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import Loading from "../components/Loading/Loading"; // Your spinner/loading UI

const Layout = () => {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  // console.log(navigation);

  return (
    <>
      {isLoading && <Loading />}
      <main
        style={{
          background: "linear-gradient(135deg, #1a202c 0%, #2d3748 100%)",
        }}
      >
        <Navbar />
        <Outlet /> {/* ✅ This renders the page content */}
      </main>
      <Footer />
    </>
  );
};

export default Layout;
