// src/pages/Galeripage.jsx - Fixed version without server status
import { useState, useEffect } from "react";
import { Container, Row, Col, Modal, Spinner, Alert } from "react-bootstrap";
import { getGalleryData } from "../utils/dataManager";

const GaleriPage = () => {
  const [galleries, setGalleries] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadGalleries();
  }, []);

  const loadGalleries = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const loadedGalleries = await getGalleryData();
      setGalleries(loadedGalleries);
    } catch (error) {
      console.error('Error loading galleries:', error);
      setError('Gagal memuat galeri. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageClick = (image) => {
    setSelectedImage(image);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedImage(null);
  };

  const handlePrevious = () => {
    const currentIndex = galleries.findIndex(item => item.id === selectedImage.id);
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : galleries.length - 1;
    setSelectedImage(galleries[previousIndex]);
  };

  const handleNext = () => {
    const currentIndex = galleries.findIndex(item => item.id === selectedImage.id);
    const nextIndex = currentIndex < galleries.length - 1 ? currentIndex + 1 : 0;
    setSelectedImage(galleries[nextIndex]);
  };

  const handleRefresh = () => {
    loadGalleries();
  };

  if (loading) {
    return (
      <div className="galeri-page">
        <div className="galeri-content min-vh-100 d-flex align-items-center justify-content-center">
          <div className="text-center">
            <Spinner animation="border" variant="success" style={{ width: '3rem', height: '3rem' }} />
            <p className="mt-3 text-muted">Memuat galeri...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="galeri-page">
      <div className="galeri-content min-vh-100">
        <Container>
          <Row>
            <Col>
              <div className="text-center mb-4 position-relative">
                <h1 className="fw-bold mb-4">
                  GALERI
                </h1>
                <p className="mb-5">
                  Kumpulan foto-foto menarik dari berbagai kegiatan dan lokasi wisata Ekowisata Sekar Langit
                </p>
                
                {/* Refresh button positioned at top right */}
                <div className="position-absolute top-0 end-0">
                  <button 
                    className="btn btn-outline-success btn-sm"
                    onClick={handleRefresh}
                    disabled={loading}
                  >
                    <i className="fas fa-sync-alt me-2"></i>
                    Refresh
                  </button>
                </div>
              </div>

              {error && (
                <Alert variant="warning" className="mb-4">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  {error}
                </Alert>
              )}
            </Col>
          </Row>

          <Row>
            {galleries.length > 0 ? (
              galleries.map((item) => {
                return (
                  <Col key={item.id} className="galeri-card">
                    <div 
                      className="card-wrapper clickable-galeri-card"
                      onClick={() => handleImageClick(item)}
                    >
                      <div className="image-container">
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-100"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/400x250?text=Gambar+Tidak+Tersedia';
                          }}
                        />
                        <div className="image-overlay">
                          <div className="overlay-content">
                            <i className="fas fa-search-plus"></i>
                            <span>Lihat Gambar</span>
                          </div>
                        </div>
                      </div>
                      <div className="galeri-info">
                        <h5 title={item.title}>{item.title}</h5>
                        <div className="meta-info d-flex justify-content-between align-items-center">
                          <p className="m-0 text-primary fw-bold">
                            <i className="fas fa-calendar-alt me-2"></i>
                            {item.date}
                          </p>
                          <p className="m-0 text-muted">
                            <i className="fas fa-tag me-2"></i>
                            {item.category}
                          </p>
                        </div>
                        <div className="mt-2">
                          <small className="text-muted">
                            <i className="fas fa-map-marker-alt me-1"></i>
                            {item.location}
                          </small>
                          <small className="text-muted ms-3">
                            <i className="fas fa-hashtag me-1"></i>
                            ID: {item.id}
                          </small>
                        </div>
                      </div>
                    </div>
                  </Col>
                );
              })
            ) : (
              <Col className="text-center py-5">
                <div className="empty-state">
                  <i className="fas fa-images fa-4x text-muted mb-3"></i>
                  <h4 className="text-muted">Belum Ada Foto</h4>
                  <p className="text-muted">
                    Foto galeri akan ditampilkan di sini ketika sudah tersedia.
                  </p>
                  <button 
                    className="btn btn-success mt-3"
                    onClick={handleRefresh}
                  >
                    <i className="fas fa-sync-alt me-2"></i>
                    Coba Muat Ulang
                  </button>
                </div>
              </Col>
            )}
          </Row>

          {galleries.length > 0 && (
            <Row className="mt-4">
              <Col className="text-center">
                <div className="bg-light p-3 rounded">
                  <small className="text-muted">
                    <i className="fas fa-info-circle me-2"></i>
                    Menampilkan {galleries.length} foto.
                  </small>
                </div>
              </Col>
            </Row>
          )}
        </Container>
      </div>

      {/* Modal untuk memperbesar gambar */}
      {selectedImage && galleries.length > 0 && (
        <Modal 
          show={showModal} 
          onHide={handleCloseModal} 
          size="xl" 
          centered
          className="image-modal"
        >
          <Modal.Header closeButton className="border-0">
            <Modal.Title>{selectedImage?.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body className="p-0">
            <div className="modal-image-container">
              {galleries.length > 1 && (
                <button 
                  className="nav-btn prev-btn"
                  onClick={handlePrevious}
                  aria-label="Previous Image"
                >
                  <i className="fas fa-chevron-left"></i>
                </button>
              )}
              
              <img 
                src={selectedImage?.image} 
                alt={selectedImage?.title}
                className="modal-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x600?text=Gambar+Tidak+Tersedia';
                }}
              />
              
              {galleries.length > 1 && (
                <button 
                  className="nav-btn next-btn"
                  onClick={handleNext}
                  aria-label="Next Image"
                >
                  <i className="fas fa-chevron-right"></i>
                </button>
              )}
            </div>
            
            {selectedImage && (
              <div className="modal-info">
                <div className="container-fluid">
                  <Row>
                    <Col md={8}>
                      <h4>{selectedImage.title}</h4>
                      <p className="text-muted mb-2">{selectedImage.description}</p>
                    </Col>
                    <Col md={4} className="text-md-end">
                      <p className="mb-1">
                        <strong>
                          <i className="fas fa-calendar-alt me-2"></i>
                          Tanggal:
                        </strong> 
                        {selectedImage.date}
                      </p>
                      <p className="mb-1">
                        <strong>
                          <i className="fas fa-tag me-2"></i>
                          Kategori:
                        </strong> 
                        {selectedImage.category}
                      </p>
                      <p className="mb-0">
                        <strong>
                          <i className="fas fa-map-marker-alt me-2"></i>
                          Lokasi:
                        </strong> 
                        {selectedImage.location}
                      </p>
                    </Col>
                  </Row>
                </div>
              </div>
            )}
          </Modal.Body>
        </Modal>
      )}
    </div>
  );
};

export default GaleriPage;