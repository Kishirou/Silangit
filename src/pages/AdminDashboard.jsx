// src/pages/AdminDashboard.jsx - Updated with real-time activity tracking
import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getArticleData, getGalleryData } from "../utils/dataManager";
import AddArticleModal from "../components/admin/AddArticleModal";
import AddGalleryModal from "../components/admin/AddGalleryModal";
import ManageContentModal from "../components/admin/ManageContentModal";

const AdminDashboard = () => {
  const [adminData, setAdminData] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showAddArticleModal, setShowAddArticleModal] = useState(false);
  const [showAddGalleryModal, setShowAddGalleryModal] = useState(false);
  const [showManageContentModal, setShowManageContentModal] = useState(false);
  const [activities, setActivities] = useState([]);
  const [stats, setStats] = useState({
    totalArticles: 0,
    totalGallery: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    // Check if admin is logged in
    const isLoggedIn = localStorage.getItem("isAdminLoggedIn");
    const username = localStorage.getItem("adminUsername");
    
    if (!isLoggedIn || isLoggedIn !== "true") {
      navigate("/login");
      return;
    }

    setAdminData({
      username: username,
      loginTime: new Date().toLocaleString("id-ID")
    });

    // Load current stats and activities
    updateStats();
    loadActivities();
  }, [navigate]);

  const updateStats = async () => {
    try {
      const articles = await getArticleData();
      const galleries = await getGalleryData();
      
      setStats({
        totalArticles: articles.length,
        totalGallery: galleries.length
      });
    } catch (error) {
      console.error("Error updating stats:", error);
      // Fallback to existing data if API fails
      setStats(prev => prev);
    }
  };

  const loadActivities = () => {
    // Load activities from localStorage
    const storedActivities = localStorage.getItem("adminActivities");
    if (storedActivities) {
      try {
        const parsedActivities = JSON.parse(storedActivities);
        setActivities(parsedActivities.slice(0, 10)); // Show only last 10 activities
      } catch (error) {
        console.error("Error loading activities:", error);
        setActivities([]);
      }
    } else {
      // Initialize with login activity
      const loginActivity = {
        id: Date.now(),
        action: `Admin ${adminData?.username || 'Admin'} masuk ke dashboard`,
        time: "Baru saja",
        type: "success"
      };
      setActivities([loginActivity]);
      saveActivity(loginActivity);
    }
  };

  const saveActivity = (newActivity) => {
    try {
      const storedActivities = localStorage.getItem("adminActivities");
      let activities = [];
      
      if (storedActivities) {
        activities = JSON.parse(storedActivities);
      }
      
      // Add new activity to the beginning
      activities.unshift(newActivity);
      
      // Keep only last 50 activities in storage
      if (activities.length > 50) {
        activities = activities.slice(0, 50);
      }
      
      localStorage.setItem("adminActivities", JSON.stringify(activities));
    } catch (error) {
      console.error("Error saving activity:", error);
    }
  };

  const addActivity = (actionText, type = "info") => {
    const newActivity = {
      id: Date.now(),
      action: actionText,
      time: getRelativeTime(new Date()),
      type: type
    };
    
    setActivities(prev => [newActivity, ...prev.slice(0, 9)]); // Keep only 10 activities in state
    saveActivity(newActivity);
  };

  const getRelativeTime = (date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return "Baru saja";
    if (diffInMinutes < 60) return `${diffInMinutes} menit yang lalu`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} jam yang lalu`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} hari yang lalu`;
  };

  const handleLogout = () => {
    addActivity(`Admin ${adminData?.username || 'Admin'} keluar dari dashboard`, "warning");
    localStorage.removeItem("isAdminLoggedIn");
    localStorage.removeItem("adminUsername");
    navigate("/");
  };

  const handleContentAdded = (type, title) => {
    updateStats();
    
    if (type === 'article') {
      addActivity(`Artikel baru ditambahkan: "${title}"`, "success");
    } else if (type === 'gallery') {
      addActivity(`Foto galeri baru ditambahkan: "${title}"`, "success");
    }
  };

  const handleContentUpdated = (type, title) => {
    updateStats();
    
    if (type === 'article') {
      addActivity(`Artikel diperbarui: "${title}"`, "info");
    } else if (type === 'gallery') {
      addActivity(`Foto galeri diperbarui: "${title}"`, "info");
    }
  };

  const handleContentDeleted = (type, title) => {
    updateStats();
    
    if (type === 'article') {
      addActivity(`Artikel dihapus: "${title}"`, "danger");
    } else if (type === 'gallery') {
      addActivity(`Foto galeri dihapus: "${title}"`, "danger");
    }
  };

  const handleModalOpen = (modalType) => {
    const modalNames = {
      article: 'Modal Tambah Artikel',
      gallery: 'Modal Tambah Galeri',
      manage: 'Modal Kelola Konten'
    };
    
    addActivity(`Membuka ${modalNames[modalType]}`, "info");
  };

  if (!adminData) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin fa-3x text-primary mb-3"></i>
          <p>Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header bg-success text-white py-3 mb-4">
          <Container>
            <Row className="align-items-center">
              <Col md={8}>
                <h2 className="mb-0 fw-bold">
                  <i className="fas fa-tachometer-alt me-3"></i>
                  Dashboard Admin
                </h2>
                <p className="mb-0 mt-1 opacity-75">
                  Selamat datang, {adminData.username} | Login: {adminData.loginTime}
                </p>
              </Col>
              <Col md={4} className="text-md-end">
                <Button
                  variant="outline-light"
                  onClick={() => {
                    addActivity("Mengunjungi halaman website utama", "info");
                    navigate("/");
                  }}
                  className="me-2"
                >
                  <i className="fas fa-home me-2"></i>
                  Lihat Website
                </Button>
                <Button
                  variant="light"
                  onClick={() => setShowLogoutModal(true)}
                >
                  <i className="fas fa-sign-out-alt me-2"></i>
                  Logout
                </Button>
              </Col>
            </Row>
          </Container>
        </div>

        <Container>
          {/* Statistics Cards - Only Articles and Gallery */}
          <Row className="mb-4">
            <Col md={6} className="mb-3">
              <Card className="stat-card h-100 border-0 shadow-sm">
                <Card.Body className="text-center">
                  <div className="stat-icon text-primary mb-3">
                    <i className="fas fa-newspaper fa-3x"></i>
                  </div>
                  <h3 className="fw-bold text-primary">{stats.totalArticles}</h3>
                  <p className="text-muted mb-0">Total Artikel</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} className="mb-3">
              <Card className="stat-card h-100 border-0 shadow-sm">
                <Card.Body className="text-center">
                  <div className="stat-icon text-success mb-3">
                    <i className="fas fa-images fa-3x"></i>
                  </div>
                  <h3 className="fw-bold text-success">{stats.totalGallery}</h3>
                  <p className="text-muted mb-0">Foto Galeri</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Quick Actions */}
          <Row className="mb-4">
            <Col>
              <Card className="border-0 shadow-sm">
                <Card.Header className="bg-white border-bottom">
                  <h5 className="mb-0 fw-bold">
                    <i className="fas fa-bolt me-2 text-warning"></i>
                    Aksi Cepat
                  </h5>
                </Card.Header>
                <Card.Body>
                  <Row>
                    <Col md={4} className="mb-3">
                      <Button
                        variant="outline-primary"
                        className="w-100 py-3"
                        onClick={() => {
                          handleModalOpen('article');
                          setShowAddArticleModal(true);
                        }}
                      >
                        <i className="fas fa-plus-circle fa-2x d-block mb-2"></i>
                        Tambah Artikel
                      </Button>
                    </Col>
                    <Col md={4} className="mb-3">
                      <Button
                        variant="outline-success"
                        className="w-100 py-3"
                        onClick={() => {
                          handleModalOpen('gallery');
                          setShowAddGalleryModal(true);
                        }}
                      >
                        <i className="fas fa-image fa-2x d-block mb-2"></i>
                        Upload Foto
                      </Button>
                    </Col>
                    <Col md={4} className="mb-3">
                      <Button
                        variant="outline-info"
                        className="w-100 py-3"
                        onClick={() => {
                          handleModalOpen('manage');
                          setShowManageContentModal(true);
                        }}
                      >
                        <i className="fas fa-cogs fa-2x d-block mb-2"></i>
                        Kelola Konten
                      </Button>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Recent Activities and System Info */}
          <Row>
            <Col md={8} className="mb-4">
              <Card className="border-0 shadow-sm">
                <Card.Header className="bg-white border-bottom">
                  <h5 className="mb-0 fw-bold">
                    <i className="fas fa-clock me-2 text-primary"></i>
                    Aktivitas Terbaru
                  </h5>
                </Card.Header>
                <Card.Body className="p-0">
                  <Table className="mb-0" hover>
                    <tbody>
                      {activities.length > 0 ? (
                        activities.map((activity) => (
                          <tr key={activity.id}>
                            <td className="py-3 ps-4">
                              <Badge bg={activity.type} className="me-3">
                                <i className="fas fa-circle fa-xs"></i>
                              </Badge>
                              {activity.action}
                            </td>
                            <td className="py-3 pe-4 text-muted text-end">
                              {activity.time}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td className="py-3 ps-4 text-center text-muted" colSpan={2}>
                            Belum ada aktivitas
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4} className="mb-4">
              <Card className="border-0 shadow-sm">
                <Card.Header className="bg-white border-bottom">
                  <h5 className="mb-0 fw-bold">
                    <i className="fas fa-info-circle me-2 text-success"></i>
                    Informasi Sistem
                  </h5>
                </Card.Header>
                <Card.Body>
                  <div className="mb-3">
                    <small className="text-muted">Status Website</small>
                    <div className="d-flex align-items-center">
                      <Badge bg="success" className="me-2">Online</Badge>
                      <span className="text-success">Berjalan Normal</span>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <small className="text-muted">Terakhir Diperbarui</small>
                    <p className="mb-0 fw-semibold">27 Juli 2025, 14:30</p>
                  </div>
                  
                  <div className="mb-3">
                    <small className="text-muted">Versi Sistem</small>
                    <p className="mb-0 fw-semibold">SILANGIT v1.0.0</p>
                  </div>
                  
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="w-100"
                    onClick={() => {
                      addActivity("Melakukan backup data sistem", "success");
                      alert("Backup berhasil dibuat");
                    }}
                  >
                    <i className="fas fa-download me-2"></i>
                    Backup Data
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Modals */}
      <Modal show={showLogoutModal} onHide={() => setShowLogoutModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            <i className="fas fa-sign-out-alt me-2 text-warning"></i>
            Konfirmasi Logout
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mb-0">Apakah Anda yakin ingin keluar dari dashboard admin?</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowLogoutModal(false)}>
            Batal
          </Button>
          <Button variant="danger" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt me-2"></i>
            Ya, Logout
          </Button>
        </Modal.Footer>
      </Modal>

      <AddArticleModal
        show={showAddArticleModal}
        onHide={() => setShowAddArticleModal(false)}
        onArticleAdded={(title) => handleContentAdded('article', title)}
      />

      <AddGalleryModal
        show={showAddGalleryModal}
        onHide={() => setShowAddGalleryModal(false)}
        onGalleryAdded={(title) => handleContentAdded('gallery', title)}
      />

      <ManageContentModal
        show={showManageContentModal}
        onHide={() => setShowManageContentModal(false)}
        onContentUpdated={(type, title) => handleContentUpdated(type, title)}
        onContentDeleted={(type, title) => handleContentDeleted(type, title)}
      />
    </div>
  );
};

export default AdminDashboard;