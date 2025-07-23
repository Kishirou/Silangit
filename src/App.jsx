import { Routes, Route } from "react-router-dom";

import NavbarComponents from "./components/NavbarComponents";
import FooterComponents from "./components/FooterComponents";

import Homepage from "./pages/HomePage";
import KelasPage from "./pages/KelasPage";
import FaqPage from "./pages/FaqPage";
import SyaratKetenPage from "./pages/SyaratKetenPage";
import ProfilWisataPage from "./pages/ProfilWisataPage"; // Ubah ini

function App() {
  return (
    <div>
      <NavbarComponents />
    
      <Routes>
        <Route path="/" Component={Homepage} />
        <Route path="/Kelas" Component={KelasPage} />
        <Route path="/FAQ" Component={FaqPage} />
        <Route path="/Syarat" Component={SyaratKetenPage} />
        <Route path="/ProfilWisata" Component={ProfilWisataPage} /> {/* Ubah ini */}
      </Routes>

      {/* <FooterComponents /> */}

    </div>
  );
}

export default App;
