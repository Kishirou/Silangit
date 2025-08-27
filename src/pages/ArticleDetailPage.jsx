import { useState, useEffect } from "react";
import { Container, Row, Col, Button, Spinner, Alert } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { getArticleById } from "../utils/dataManager";

const ArticleDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [artikel, setArtikel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      loadArticle();
    } else {
      setError("ID artikel tidak valid");
      setLoading(false);
    }
  }, [id]);

  const loadArticle = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Loading article with ID:', id);
      const articleData = await getArticleById(parseInt(id));
      console.log('Article data received:', articleData);
      
      if (articleData) {
        setArtikel(articleData);
      } else {
        setError("Artikel tidak ditemukan");
      }
    } catch (error) {
      console.error('Error loading article:', error);
      setError("Gagal memuat artikel");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="article-detail min-vh-100" style={{ backgroundColor: 'var(--primary-color)', paddingTop: '100px' }}>
        <Container>
          <Row>
            <Col className="text-center py-5">
              <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} />
              <p className="mt-3 text-muted">Memuat artikel...</p>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  // Show error if article not found
  if (error || !artikel) {
    return (
      <div className="article-detail min-vh-100" style={{ backgroundColor: 'var(--primary-color)', paddingTop: '100px' }}>
        <Container>
          <Row>
            <Col className="text-center py-5">
              <div className="bg-white rounded p-5 shadow">
                <i className="fas fa-exclamation-triangle fa-4x text-warning mb-4"></i>
                <h1>Artikel Tidak Ditemukan</h1>
                <p className="lead">
                  {error || "Maaf, artikel yang Anda cari tidak dapat ditemukan atau mungkin telah dihapus."}
                </p>
                <div className="mt-4">
                  <Button variant="primary" onClick={() => navigate('/Informasi')} className="me-2">
                    <i className="fas fa-arrow-left me-2"></i>
                    Kembali ke Halaman Informasi
                  </Button>
                  <Button variant="outline-secondary" onClick={loadArticle}>
                    <i className="fas fa-sync-alt me-2"></i>
                    Coba Lagi
                  </Button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  return (
    <div className="article-detail">
      <div className="article-content-page" style={{ backgroundColor: 'var(--primary-color)', minHeight: '100vh', paddingTop: '100px', paddingBottom: '100px' }}>
        <Container>
          {/* Back Button */}
          <Row className="mb-4">
            <Col>
              <Button 
                variant="outline-secondary" 
                onClick={() => navigate('/Informasi')}
                className="d-flex align-items-center"
              >
                <i className="fas fa-arrow-left me-2"></i>
                Kembali ke Informasi
              </Button>
            </Col>
          </Row>
          
          {/* Article Header */}
          <Row className="mb-4">
            <Col>
              <div className="bg-white rounded p-4 shadow mb-4">
                <h1 className="fw-bold mb-3" style={{ color: '#333' }}>
                  {artikel.title}
                </h1>
                <div className="article-meta d-flex flex-wrap justify-content-between align-items-center">
                  <div className="mb-2">
                    <span className="text-muted me-3">
                      <i className="fas fa-calendar-alt me-2"></i>
                      {artikel.date}
                    </span>
                    <span className="fw-bold me-3">
                      <i className="fas fa-user me-2"></i>
                      {artikel.author}
                    </span>
                    <span className="text-muted">
                      <i className="fas fa-hashtag me-2"></i>
                      ID: {artikel.id}
                    </span>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
          
          {/* Article Image */}
          <Row className="mb-4">
            <Col>
              <div className="text-center">
                <img 
                  src={artikel.image} 
                  alt={artikel.title}
                  className="img-fluid rounded shadow"
                  style={{ maxHeight: '500px', objectFit: 'cover', width: '100%' }}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800x400/cccccc/666666?text=Gambar+Tidak+Tersedia';
                  }}
                />
              </div>
            </Col>
          </Row>
          
          {/* Article Content */}
          <Row>
            <Col>
              <div className="article-body bg-white rounded p-4 shadow">
                {artikel.content && artikel.content.trim() ? (
                  // Display actual content if available
                  <div 
                    style={{ lineHeight: '1.8', fontSize: '16px', color: '#333' }}
                  >
                    {artikel.content.split('\n').map((paragraph, index) => (
                      paragraph.trim() ? (
                        <p key={index} className="mb-3">
                          {paragraph}
                        </p>
                      ) : null
                    ))}
                  </div>
                ) : (
                  // Default sample content if no content is provided
                  <div style={{ lineHeight: '1.8', fontSize: '16px', color: '#333' }}>
                    <p className="lead mb-4">
                      Artikel ini berisi informasi penting mengenai {artikel.title.toLowerCase()}.
                    </p>
                    
                    <p>
                      Ekowisata Sekar Langit merupakan destinasi wisata alam yang menawarkan keindahan luar biasa. 
                      Dengan pemandangan yang menakjubkan dan udara yang segar, tempat ini menjadi pilihan sempurna 
                      untuk mereka yang ingin menikmati keindahan alam sambil belajar tentang pelestarian lingkungan.
                    </p>
                    
                    <h3 className="mt-4 mb-3" style={{ color: '#2c5530' }}>
                      Keunikan dan Daya Tarik
                    </h3>
                    
                    <p>
                      Air terjun Sekar Langit memiliki ketinggian yang menakjubkan dengan debit air yang konsisten 
                      sepanjang tahun. Suara gemericik air yang jatuh dari ketinggian menciptakan suasana yang menenangkan 
                      dan menyegarkan. Pengunjung dapat menikmati berbagai aktivitas seperti trekking, fotografi alam, 
                      dan berenang di kolam alami yang terbentuk di bawah air terjun.
                    </p>
                    
                    <p>
                      Keanekaragaman flora dan fauna di sekitar area wisata menambah daya tarik tersendiri. 
                      Berbagai jenis tanaman tropis dan burung-burung endemik dapat dijumpai selama perjalanan 
                      menuju air terjun, memberikan pengalaman ekowisata yang lengkap dan edukatif.
                    </p>
                    
                    <blockquote className="blockquote mt-4 mb-4 p-3 border-start border-success border-4" 
                               style={{ backgroundColor: '#f8f9fa', fontStyle: 'italic' }}>
                      <p className="mb-0">
                        "Ekowisata Sekar Langit tidak hanya menawarkan keindahan alam, tetapi juga komitmen dalam 
                        pelestarian lingkungan dan pemberdayaan masyarakat lokal."
                      </p>
                    </blockquote>
                    
                    <h3 className="mt-4 mb-3" style={{ color: '#2c5530' }}>
                      Fasilitas dan Aksesibilitas
                    </h3>
                    
                    <p>
                      Pengelola wisata telah menyediakan berbagai fasilitas untuk kenyamanan pengunjung, 
                      termasuk jalur pendakian yang aman, area parkir, toilet, musholla, dan warung makan 
                      yang menyajikan kuliner lokal. Akses menuju lokasi wisata juga telah diperbaiki dengan 
                      jalan yang dapat dilalui kendaraan roda empat.
                    </p>
                    
                    <p>
                      Dengan komitmen terhadap prinsip ekowisata, pengelolaan Sekar Langit selalu mengutamakan 
                      kelestarian alam dan kesejahteraan masyarakat sekitar. Setiap kunjungan Anda turut berkontribusi 
                      dalam upaya pelestarian lingkungan dan pengembangan ekonomi lokal.
                    </p>
                  </div>
                )}
              </div>
            </Col>
          </Row>
          
          {/* Navigation Buttons */}
          <Row className="mt-4">
            <Col className="d-flex justify-content-between">
              <Button 
                variant="outline-primary" 
                onClick={() => navigate('/Informasi')}
              >
                <i className="fas fa-list me-2"></i>
                Lihat Artikel Lainnya
              </Button>
              <Button 
                variant="primary"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <i className="fas fa-arrow-up me-2"></i>
                Kembali ke Atas
              </Button>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default ArticleDetailPage;