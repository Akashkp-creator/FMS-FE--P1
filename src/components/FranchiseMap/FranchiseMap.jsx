// src/components/FranchiseMap.jsx
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import api from "../../utils/axiosConfig";
import styles from "./FranchiseMap.module.css";

// Custom marker icon (default Leaflet icon fix)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const FranchiseMap = () => {
  const [franchises, setFranchises] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFranchises = async () => {
      try {
        const res = await api.get("/franchises/locations");
        setFranchises(res.data);
        // console.log(res);
      } catch (error) {
        console.error("Error fetching franchise locations:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFranchises();
  }, []);

  if (loading) return <p className={styles.loading}>Loading map...</p>;

  return (
    <div>
      <h1 className={styles.welcome}>Our Franchise Network</h1>
      {/* 🎯 PLACE THE CAPTION HERE 🎯 */}
      <p className={styles.caption}>
        Click a marker on the map to view the specific Franchise details,
        including address and contact information. 📍
      </p>
      <div className={styles.mapContainer}>
        {/* 🎯 PLACE THE CAPTION HERE 🎯 */}

        <MapContainer
          center={[20.5937, 78.9629]}
          zoom={5}
          scrollWheelZoom={true}
          className={styles.map}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {franchises.map(
            (franchise) =>
              franchise.location?.coordinates && (
                <Marker
                  key={franchise._id}
                  position={[
                    franchise.location.coordinates[1], // lat
                    franchise.location.coordinates[0], // lng
                  ]}
                >
                  <Popup>
                    <div className={styles.popup}>
                      <h3>{franchise.name}</h3>
                      <p>
                        <strong>Address:</strong> {franchise.address || "N/A"}
                      </p>
                      <p>
                        <strong>Contact:</strong> {franchise.contact || "N/A"}
                      </p>
                      <p></p>
                    </div>
                  </Popup>
                </Marker>
              )
          )}
        </MapContainer>
      </div>
    </div>
  );
};

export default FranchiseMap;

// src/components/FranchiseMap.jsx
// import { useEffect, useState } from "react";
// import { MapContainer, TileLayer, Marker } from "react-leaflet";
// import L from "leaflet";
// import api from "../../utils/axiosConfig";
// import { motion, AnimatePresence } from "framer-motion";
// import styles from "./FranchiseMap.module.css";

// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
//   iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
//   shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
// });

// const FranchiseMap = () => {
//   const [franchises, setFranchises] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedFranchise, setSelectedFranchise] = useState(null);

//   useEffect(() => {
//     const fetchFranchises = async () => {
//       try {
//         const res = await api.get("/franchises/locations");
//         setFranchises(res.data);
//       } catch (error) {
//         console.error("Error fetching franchise locations:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchFranchises();
//   }, []);

//   if (loading) return <p className={styles.loading}>Loading map...</p>;

//   return (
//     <div className={styles.mapContainer}>
//       <MapContainer
//         center={[20.5937, 78.9629]}
//         zoom={5}
//         scrollWheelZoom
//         className={styles.map}
//       >
//         <TileLayer
//           attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />

//         {franchises.map(
//           (franchise) =>
//             franchise.location?.coordinates && (
//               <Marker
//                 key={franchise._id}
//                 position={[
//                   franchise.location.coordinates[1], // lat
//                   franchise.location.coordinates[0], // lng
//                 ]}
//                 eventHandlers={{
//                   click: () => setSelectedFranchise(franchise),
//                 }}
//               />
//             )
//         )}
//       </MapContainer>

//       {/* AnimatePresence ensures smooth in/out transitions */}
//       <AnimatePresence>
//         {selectedFranchise && (
//           <>
//             <motion.div
//               className={styles.backdrop}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setSelectedFranchise(null)}
//             />

//             <motion.div
//               className={styles.detailsModal}
//               initial={{ x: "100%" }}
//               animate={{ x: 0 }}
//               exit={{ x: "100%" }}
//               transition={{ type: "spring", stiffness: 90, damping: 15 }}
//             >
//               <button
//                 className={styles.closeBtn}
//                 onClick={() => setSelectedFranchise(null)}
//               >
//                 ✕
//               </button>

//               <h2>{selectedFranchise.name}</h2>
//               <div className={styles.detailRow}>
//                 <strong>Address:</strong> {selectedFranchise.address || "N/A"}
//               </div>
//               <div className={styles.detailRow}>
//                 <strong>Contact:</strong> {selectedFranchise.contact || "N/A"}
//               </div>
//               <div className={styles.detailRow}>
//                 <strong>Revenue Share:</strong>{" "}
//                 {selectedFranchise.revenueSharePercent || 0}%
//               </div>
//               <div className={styles.detailRow}>
//                 <strong>Status:</strong>{" "}
//                 {selectedFranchise.isActive ? "🟢 Active" : "🔴 Inactive"}
//               </div>
//               <div className={styles.detailRow}>
//                 <strong>Created At:</strong>{" "}
//                 {new Date(selectedFranchise.createdAt).toLocaleDateString()}
//               </div>

//               <button className={styles.viewBtn}>View Full Details</button>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default FranchiseMap;
// ===========if you have franchise Details page can also navigate use below code
// import { useNavigate } from "react-router-dom";
// // inside component
// const navigate = useNavigate();
// // inside viewBtn click:
// onClick={() => navigate(`/franchises/${selectedFranchise._id}`)}
