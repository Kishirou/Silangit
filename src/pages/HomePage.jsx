import React, { useState } from 'react';
import { Carousel, Container, Row, Col, Modal } from 'react-bootstrap';
import { galerihomepage, kelasTerbaru } from '../data/index';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; 

const Homepage = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const navigate = useNavigate();

  const handleSelect = (selectedIndex) => {
    setActiveIndex(selectedIndex);
  };

  const handlePrev = () => {
    const newIndex = activeIndex === 0 ? kelasTerbaru.length - 1 : activeIndex - 1;
    setActiveIndex(newIndex);
  };

  const handleNext = () => {
    const newIndex = activeIndex === kelasTerbaru.length - 1 ? 0 : activeIndex + 1;
    setActiveIndex(newIndex);
  };

  // Gallery modal functions
  const handleImageClick = (image) => {
    setSelectedImage(image);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedImage(null);
  };

  const handlePrevious = () => {
    const galleryData = galerihomepage.slice(0, 3); // Only first 3 items shown on homepage
    const currentIndex = galleryData.findIndex(item => item.id === selectedImage.id);
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : galleryData.length - 1;
    setSelectedImage(galleryData[previousIndex]);
  };

  const handleNextImage = () => {
    const galleryData = galerihomepage.slice(0, 3); // Only first 3 items shown on homepage
    const currentIndex = galleryData.findIndex(item => item.id === selectedImage.id);
    const nextIndex = currentIndex < galleryData.length - 1 ? currentIndex + 1 : 0;
    setSelectedImage(galleryData[nextIndex]);
  };

  const navigateToGallery = () => {
    navigate('/galeri');
  };

  return (
    <div className="homepage">
      {/* Video Section */}
      <header className="header">
        <video autoPlay loop muted className="header-video">
          <source src="/src/assets/video/MVI_4256.MP4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <h1 className="header-title">EKOWISATA SEKAR LANGIT</h1>
      </header>

      {/* Carousel Section */}
      <div className="carousel-container my-3">
        <h2 className="text-center fw-bold">INFOGRAFIS EDUKASI SEKARLANGIT</h2>
        <div className="carousel-wrapper">
          {/* Left Arrow */}
          <button 
            className="carousel-control-prev"
            onClick={handlePrev}
            type="button"
          >
            <ChevronLeft size={20} color="white" />
          </button>

          {/* Carousel */}
          <Carousel 
            activeIndex={activeIndex} 
            onSelect={handleSelect}
            controls={false} 
            indicators={true}
            interval={null} 
          >
            {kelasTerbaru.map((kelas) => (
              <Carousel.Item key={kelas.id}>
                <img className="d-block w-100" src={kelas.image} alt={kelas.title} />
              </Carousel.Item>
            ))}
          </Carousel>

          {/* Right Arrow */}
          <button 
            className="carousel-control-next"
            onClick={handleNext}
            type="button"
          >
            <ChevronRight size={20} color="white" />
          </button>
        </div>
      </div>

      {/* Gallery Section - Wide layout with larger images */}
      <div className="gallery-section my-0">
        <Container fluid className="px-5">
          <Row>
            <Col>
              <h2 className="fw-bold text-center mb-5">GALERI</h2>
            </Col>
          </Row>
          <Row className="g-4 justify-content-center">
            {galerihomepage.slice(0, 3).map((item) => {
              return (
                <Col key={item.id} xl={4} lg={4} md={6} sm={12} className="galeri-card">
                  <div 
                    className="card-wrapper clickable-galeri-card"
                    onClick={() => handleImageClick(item)}
                    style={{ 
                      height: '600px',
                      borderRadius: '20px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      boxShadow: '0 12px 35px rgba(0,0,0,0.15)',
                      transition: 'all 0.3s ease',
                      maxWidth: '450px',
                      margin: '0 auto',
                      width: '100%'
                    }}
                  >
                    <div className="image-container" style={{ height: '100%', position: 'relative' }}>
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-100 h-100"
                        style={{ 
                          objectFit: 'cover',
                          transition: 'transform 0.3s ease'
                        }}
                      />
                      <div className="image-overlay" style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0,0,0,0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: 0,
                        transition: 'opacity 0.3s ease'
                      }}>
                        <div className="overlay-content" style={{ 
                          color: 'white', 
                          textAlign: 'center',
                          fontSize: '1.3rem'
                        }}>
                          <i className="fas fa-search-plus" style={{ fontSize: '2.5rem', marginBottom: '12px' }}></i>
                          <div>Lihat Gambar</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Col>
              );
            })}
          </Row>
          <Row>
            <Col className="text-center">
              <button 
                className="btn btn-outline-danger mt-5"
                onClick={navigateToGallery}
                style={{
                  padding: '15px 50px',
                  fontSize: '1.2rem',
                  fontWeight: '700',
                  borderRadius: '30px',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '2px'
                }}
              >
                LIHAT SELENGKAPNYA
              </button>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Fixed Modal for image gallery */}
      <Modal 
        show={showModal} 
        onHide={handleCloseModal} 
        size="xl" 
        centered
        className="image-modal"
      >
        <Modal.Header closeButton className="border-0 modal-header-custom">
          <Modal.Title className="modal-title-custom">
            {selectedImage?.title || 'Gallery Image'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0 modal-body-custom">
          <div className="modal-image-container">
            {/* Previous Button */}
            <button 
              className="nav-btn prev-btn"
              onClick={handlePrevious}
              aria-label="Previous Image"
            >
              <ChevronLeft size={24} />
            </button>
            
            {/* Image */}
            {selectedImage && (
              <img 
                src={selectedImage.image} 
                alt={selectedImage.title}
                className="modal-image"
              />
            )}
            
            {/* Next Button */}
            <button 
              className="nav-btn next-btn"
              onClick={handleNextImage}
              aria-label="Next Image"
            >
              <ChevronRight size={24} />
            </button>
          </div>
          
          {/* Image Info */}
          {selectedImage && (
            <div className="modal-info">
              <Container fluid>
                <Row>
                  <Col md={8}>
                    <h4 className="modal-info-title">{selectedImage.title}</h4>
                    <p className="modal-info-description">
                      {selectedImage.description || 'Galeri Ekowisata Sekar Langit'}
                    </p>
                  </Col>
                  <Col md={4} className="text-md-end">
                    <p className="modal-info-meta">
                      <strong>Tanggal:</strong> {selectedImage.date || 'N/A'}
                    </p>
                    <p className="modal-info-meta">
                      <strong>Kategori:</strong> {selectedImage.category || 'Galeri'}
                    </p>
                    <p className="modal-info-meta">
                      <strong>Lokasi:</strong> {selectedImage.location || 'Sekar Langit'}
                    </p>
                  </Col>
                </Row>
              </Container>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Homepage;