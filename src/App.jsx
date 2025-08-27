import { Routes, Route } from "react-router-dom";

import NavbarComponents from "./components/NavbarComponents";
import FooterComponents from "./components/FooterComponents";
import ProtectedRoute from "./pages/ProtectedRoute";

import Homepage from "./pages/Homepage";
import InformasiPage from "./pages/Informasi";
import ProfilWisataPage from "./pages/ProfilWisataPage";
import GaleriPage from "./pages/Galeripage";
import ArticleDetailPage from "./pages/ArticleDetailPage";
import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import PeraturanDesaPage from './pages/PeraturanDesaPage';
import TentangKamiPage from "./pages/TentangKamiPage";


function App() {
  return (
    <div>
      <Routes>
        {/* Routes without navbar and footer */}
        <Route path="/login" element={<LoginPage />} />
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        
        {/* Routes with navbar and footer */}
        <Route path="/" element={
          <>
            <NavbarComponents />
            <Homepage />
            <FooterComponents />
          </>
        } />
        
        <Route path="/TentangKami" element={
          <>
            <NavbarComponents />
            <TentangKamiPage />
            <FooterComponents />
          </>
        } />
        
        <Route path="/ProfilWisata" element={
          <>
            <NavbarComponents />
            <ProfilWisataPage />
            <FooterComponents />
          </>
        } />
        
        <Route path="/Profil" element={
          <>
            <NavbarComponents />
            <ProfilWisataPage />
            <FooterComponents />
          </>
        } />
        
        <Route path="/PeraturanDesa" element={
          <>
            <NavbarComponents />
            <PeraturanDesaPage />
            <FooterComponents />
          </>
        } />
        
        <Route path="/Informasi" element={
          <>
            <NavbarComponents />
            <InformasiPage />
            <FooterComponents />
          </>
        } />
        
        <Route path="/artikel/:id" element={
          <>
            <NavbarComponents />
            <ArticleDetailPage />
            <FooterComponents />
          </>
        } />
        
        <Route path="/Galeri" element={
          <>
            <NavbarComponents />
            <GaleriPage />
            <FooterComponents />
          </>
        } />
        
        {/* Dropdown menu routes */}
        <Route path="/Struktur-Organisasi" element={
          <>
            <NavbarComponents />
            <div className="container mt-5 pt-5">
              <h1>Struktur Organisasi</h1>
              <p>Halaman Struktur Organisasi sedang dalam pengembangan.</p>
            </div>
            <FooterComponents />
          </>
        } />
        
        <Route path="/Tujuan" element={
          <>
            <NavbarComponents />
            <div className="container mt-5 pt-5">
              <h1>Tujuan Organisasi</h1>
              <p>Halaman Tujuan Organisasi sedang dalam pengembangan.</p>
            </div>
            <FooterComponents />
          </>
        } />
        
        <Route path="/Tim-Pengembang-Website" element={
          <>
            <NavbarComponents />
            <div className="container mt-5 pt-5">
              <h1>Tim Pengembang Website</h1>
              <p>Halaman Tim Pengembang Website sedang dalam pengembangan.</p>
            </div>
            <FooterComponents />
          </>
        } />
        
        {/* Peraturan routes */}
        <Route path="/peraturan-1" element={
          <>
            <NavbarComponents />
            <div className="container mt-5 pt-5">
              <h1>Peraturan 1</h1>
              <p>Konten Peraturan 1 sedang dalam pengembangan.</p>
            </div>
            <FooterComponents />
          </>
        } />
        
        <Route path="/peraturan-2" element={
          <>
            <NavbarComponents />
            <div className="container mt-5 pt-5">
              <h1>Peraturan 2</h1>
              <p>Konten Peraturan 2 sedang dalam pengembangan.</p>
            </div>
            <FooterComponents />
          </>
        } />
        
        <Route path="/peraturan-3" element={
          <>
            <NavbarComponents />
            <div className="container mt-5 pt-5">
              <h1>Peraturan 3</h1>
              <p>Konten Peraturan 3 sedang dalam pengembangan.</p>
            </div>
            <FooterComponents />
          </>
        } />
        
        <Route path="/peraturan-4" element={
          <>
            <NavbarComponents />
            <div className="container mt-5 pt-5">
              <h1>Peraturan 4</h1>
              <p>Konten Peraturan 4 sedang dalam pengembangan.</p>
            </div>
            <FooterComponents />
          </>
        } />
        
        <Route path="/peraturan-5" element={
          <>
            <NavbarComponents />
            <div className="container mt-5 pt-5">
              <h1>Peraturan 5</h1>
              <p>Konten Peraturan 5 sedang dalam pengembangan.</p>
            </div>
            <FooterComponents />
          </>
        } />
      </Routes>
    </div>
  );
}

export default App;