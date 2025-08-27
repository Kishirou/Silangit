import { useState, useEffect } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getArticleData } from "../utils/dataManager";

const InformasiPage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const loadedArticles = await getArticleData();
      setArticles(loadedArticles);
    } catch (error) {
      console.error('Error loading articles:', error);
      setError('Gagal memuat artikel. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleReadMore = (artikelId, artikelTitle) => {
    navigate(`/artikel/${artikelId}`, { 
      state: { title: artikelTitle } 
    });
  };

  const handleRefresh = () => {
    loadArticles();
  };

  if (loading) {
    return (
      <div className="informasi">
        <div className="info min-vh-100 d-flex align-items-center justify-content-center">
          <div className="text-center">
            <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} />
            <p className="mt-3 text-muted">Memuat artikel...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="informasi">
      <div className="info min-vh-100">
        <Container>
          <Row>
            <Col>
              <div className="text-center mb-4 position-relative">
                <h1 className="fw-bold mb-4">
                  INFORMASI
                </h1>
                <p className="mb-5">
                  Berita dan informasi terkini seputar Ekowisata Sekar Langit. 
                  Dapatkan update terbaru tentang kegiatan, acara, dan perkembangan wisata alam yang menakjubkan ini.
                </p>
                
                {/* Refresh button positioned at top right */}
                <div className="position-absolute top-0 end-0">
                  <button 
                    className="btn btn-outline-primary btn-sm"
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
            {articles.length > 0 ? (
              articles.map((artikel) => {
                return (
                  <Col key={artikel.id} className="article-card">
                    <div 
                      className="card-wrapper clickable-card"
                      onClick={() => handleReadMore(artikel.id, artikel.title)}
                    >
                      <img 
                        src={artikel.image} 
                        alt={artikel.title} 
                        className="w-100 rounded-top"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x200?text=Gambar+Tidak+Tersedia';
                        }}
                      />
                      <div className="article-content">
                        <h5 title={artikel.title}>{artikel.title}</h5>
                        <div className="ket d-flex justify-content-between align-items-center">
                          <p className="m-0 text-primary fw-bold">
                            <i className="fas fa-calendar-alt me-2"></i>
                            {artikel.date}
                          </p>
                          <p className="m-0 fw-bold">
                            <i className="fas fa-user me-2"></i>
                            {artikel.author}
                          </p>
                        </div>
                        <div className="mt-2">
                          <small className="text-muted">
                            <i className="fas fa-hashtag me-1"></i>
                            ID: {artikel.id}
                          </small>
                        </div>
                        <div className="mt-2">
                        </div>
                      </div>
                    </div>
                  </Col>
                );
              })
            ) : (
              <Col className="text-center py-5">
                <div className="empty-state">
                  <i className="fas fa-newspaper fa-4x text-muted mb-3"></i>
                  <h4 className="text-muted">Belum Ada Artikel</h4>
                  <p className="text-muted">
                    Artikel informasi akan ditampilkan di sini ketika sudah tersedia.
                  </p>
                  <button 
                    className="btn btn-primary mt-3"
                    onClick={handleRefresh}
                  >
                    <i className="fas fa-sync-alt me-2"></i>
                    Coba Muat Ulang
                  </button>
                </div>
              </Col>
            )}
          </Row>

          {articles.length > 0 && (
            <Row className="mt-4">
              <Col className="text-center">
                <div className="bg-light p-3 rounded">
                  <small className="text-muted">
                    <i className="fas fa-info-circle me-2"></i>
                    Menampilkan {articles.length} artikel terbaru.
                  </small>
                </div>
              </Col>
            </Row>
          )}
        </Container>
      </div>
    </div>    
  );
};

export default InformasiPage;