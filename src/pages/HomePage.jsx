import React from 'react';
import { Carousel } from 'react-bootstrap';
import { kelasTerbaru } from '../data/index';

const Homepage = () => {
  return (
    <div className="homepage">
      {/* Video Section */}
      <header className="w-100 min-vh-100" style={{ color: "#fff", position: "relative" }}>
        <video autoPlay loop muted style={{ width: "100%", height: "100%", objectFit: "cover" }}>
          <source src="/src/assets/video/MVI_4256.MP4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <h1 style={{ position: "absolute", center: "20px", left: "120px", color: "#fff" }}>EKOWISATA SEKAR LANGIT</h1>
      </header>

      {/* Carousel Section */}
      <div className="carousel-container my-5">
        <h2 className="text-center">Daftar Objek Wisata di Indonesia yang Terapkan Ekowisata</h2>
        <Carousel>
          {kelasTerbaru.map((kelas) => (
            <Carousel.Item key={kelas.id}>
              <img className="d-block w-100" src={kelas.image} alt={kelas.title} />
              <Carousel.Caption>
                <h3>{kelas.title}</h3>
                <p>{kelas.desc || 'Deskripsi kelas'}</p>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>

      {/* Gallery Section */}
      <div className="gallery-section text-center my-5">
        <h2>GALERI</h2>
        <div className="row">
          {kelasTerbaru.slice(0, 3).map((kelas) => (
            <div className="col-md-4" key={kelas.id}>
              <img src={kelas.image} className="img-fluid" alt={kelas.title} />
            </div>
          ))}
        </div>
        <button className="btn btn-outline-danger mt-3">Lihat Selengkapnya</button>
      </div>
    </div>
  );
};

export default Homepage;
