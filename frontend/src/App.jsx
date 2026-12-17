import { useState, useEffect } from "react";
import api from "./api";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import RegistrationList from "./components/RegistrationList";
import RegisterModal from "./components/RegisterModal";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        const { data } = await api.get("/registrations");
        if (!ignore) {
          setRegistrations(data.data);
          setError("");
        }
      } catch {
        if (!ignore) {
          setError("Registrations load nahi ho paaye. Backend chal raha hai?");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    load();

    return () => {
      ignore = true;
    };
  }, [refreshKey]);

  // Naya registration hone par list refresh
  const refreshList = () => setRefreshKey((k) => k + 1);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar onRegister={() => setShowModal(true)} />

      <main className="flex-1">
        <Hero onRegister={() => setShowModal(true)} />
        <RegistrationList
          registrations={registrations}
          loading={loading}
          error={error}
        />
      </main>

      <Footer />

      {showModal && (
        <RegisterModal
          onClose={() => setShowModal(false)}
          onSuccess={refreshList}
        />
      )}
    </div>
  );
}

console.log("API URL:", import.meta.env.VITE_API_URL);