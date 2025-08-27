import { useState, useEffect } from "react";
import { Modal, Tab, Nav, Table, Button, Badge, Alert, Form, Row, Col } from "react-bootstrap";
import { 
  getArticleData, 
  getGalleryData, 
  editArticle, 
  editGallery, 
  deleteArticle, 
  deleteGallery 
} from "../../utils/dataManager";

const ManageContentModal = ({ show, onHide, onContentUpdated, onContentDeleted }) => {
  const [activeTab, setActiveTab] = useState("articles");
  const [articles, setArticles] = useState([]);
  const [galleries, setGalleries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  // Edit states
  const [editingItem, setEditingItem] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (show) {
      loadData();
    }
  }, [show]);

  const loadData = async () => {
    setLoading(true);
    setError("");
    
    try {
      const [articlesData, galleriesData] = await Promise.all([
        getArticleData(),
        getGalleryData()
      ]);
      
      setArticles(Array.isArray(articlesData) ? articlesData : []);
      setGalleries(Array.isArray(galleriesData) ? galleriesData : []);
    } catch (error) {
      console.error("Error loading data:", error);
      setError("Gagal memuat data. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item, type) => {
    setEditingItem({ ...item, type });
    setEditFormData({ ...item });
    setError("");
    setSuccess("");
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    setSuccess("");

    try {
      let updatedItem;
      const { id, type, ...updateData } = editFormData;

      if (type === 'article') {
        updatedItem = await editArticle(id, updateData);
        if (updatedItem) {
          setArticles(prev => prev.map(item => 
            item.id === id ? updatedItem : item
          ));
          if (onContentUpdated) {
            onContentUpdated('article', updatedItem.title);
          }
        }
      } else if (type === 'gallery') {
        updatedItem = await editGallery(id, updateData);
        if (updatedItem) {
          setGalleries(prev => prev.map(item => 
            item.id === id ? updatedItem : item
          ));
          if (onContentUpdated) {
            onContentUpdated('gallery', updatedItem.title);
          }
        }
      }

      if (updatedItem) {
        setSuccess(`${type === 'article' ? 'Artikel' : 'Galeri'} berhasil diperbarui!`);
        setEditingItem(null);
        setEditFormData({});
        
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError("Gagal memperbarui data. Silakan coba lagi.");
      }
    } catch (error) {
      console.error("Error updating:", error);
      setError("Terjadi kesalahan saat memperbarui data.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (item, type) => {
    if (!window.confirm(`Apakah Anda yakin ingin menghapus ${type === 'article' ? 'artikel' : 'foto galeri'} "${item.title}"?`)) {
      return;
    }

    setError("");
    setSuccess("");

    try {
      let success = false;
      
      if (type === 'article') {
        success = await deleteArticle(item.id);
        if (success) {
          setArticles(prev => prev.filter(article => article.id !== item.id));
          if (onContentDeleted) {
            onContentDeleted('article', item.title);
          }
        }
      } else if (type === 'gallery') {
        success = await deleteGallery(item.id);
        if (success) {
          setGalleries(prev => prev.filter(gallery => gallery.id !== item.id));
          if (onContentDeleted) {
            onContentDeleted('gallery', item.title);
          }
        }
      }

      if (success) {
        setSuccess(`${type === 'article' ? 'Artikel' : 'Foto galeri'} berhasil dihapus!`);
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError("Gagal menghapus data. Silakan coba lagi.");
      }
    } catch (error) {
      console.error("Error deleting:", error);
      setError("Terjadi kesalahan saat menghapus data.");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const cancelEdit = () => {
    setEditingItem(null);
    setEditFormData({});
    setError("");
    setSuccess("");
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setEditingItem(null);
      setEditFormData({});
      setError("");
      setSuccess("");
      onHide();
    }
  };

  const renderArticlesTable = () => (
    <div>
      {articles.length === 0 ? (
        <div className="text-center py-4">
          <i className="fas fa-newspaper fa-3x text-muted mb-3"></i>
          <p className="text-muted">Belum ada artikel</p>
        </div>
      ) : (
        <Table responsive hover>
          <thead>
            <tr>
              <th>Judul</th>
              <th>Penulis</th>
              <th>Tanggal</th>
              <th width="120">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article) => (
              <tr key={article.id}>
                <td>
                  <div className="d-flex align-items-center">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                      className="rounded me-3"
                    />
                    <div>
                      <strong>{article.title}</strong>
                      <br />
                      <small className="text-muted">
                        {article.content && article.content.length > 60 
                          ? `${article.content.substring(0, 60)}...` 
                          : article.content}
                      </small>
                    </div>
                  </div>
                </td>
                <td>{article.author}</td>
                <td>{article.date}</td>
                <td>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="me-1"
                    onClick={() => handleEdit(article, 'article')}
                  >
                    <i className="fas fa-edit"></i>
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDelete(article, 'article')}
                  >
                    <i className="fas fa-trash"></i>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );

  const renderGalleriesTable = () => (
    <div>
      {galleries.length === 0 ? (
        <div className="text-center py-4">
          <i className="fas fa-images fa-3x text-muted mb-3"></i>
          <p className="text-muted">Belum ada foto galeri</p>
        </div>
      ) : (
        <Table responsive hover>
          <thead>
            <tr>
              <th>Judul</th>
              <th>Kategori</th>
              <th>Lokasi</th>
              <th>Tanggal</th>
              <th width="120">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {galleries.map((gallery) => (
              <tr key={gallery.id}>
                <td>
                  <div className="d-flex align-items-center">
                    <img 
                      src={gallery.image} 
                      alt={gallery.title}
                      style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                      className="rounded me-3"
                    />
                    <div>
                      <strong>{gallery.title}</strong>
                      <br />
                      <small className="text-muted">
                        {gallery.description && gallery.description.length > 40 
                          ? `${gallery.description.substring(0, 40)}...` 
                          : gallery.description}
                      </small>
                    </div>
                  </div>
                </td>
                <td>
                  <Badge bg="info">{gallery.category}</Badge>
                </td>
                <td>{gallery.location}</td>
                <td>{gallery.date}</td>
                <td>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="me-1"
                    onClick={() => handleEdit(gallery, 'gallery')}
                  >
                    <i className="fas fa-edit"></i>
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDelete(gallery, 'gallery')}
                  >
                    <i className="fas fa-trash"></i>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );

  const renderEditForm = () => {
    if (!editingItem) return null;

    const isArticle = editingItem.type === 'article';

    return (
      <Modal show={true} onHide={cancelEdit} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>
            <i className={`fas ${isArticle ? 'fa-edit' : 'fa-image'} me-2`}></i>
            Edit {isArticle ? 'Artikel' : 'Foto Galeri'}
          </Modal.Title>
        </Modal.Header>
        
        <Form onSubmit={handleEditSubmit}>
          <Modal.Body>
            {error && (
              <Alert variant="danger" className="mb-3">
                <i className="fas fa-exclamation-triangle me-2"></i>
                {error}
              </Alert>
            )}
            
            {success && (
              <Alert variant="success" className="mb-3">
                <i className="fas fa-check-circle me-2"></i>
                {success}
              </Alert>
            )}

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Judul</Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    value={editFormData.title || ''}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">
                    {isArticle ? 'Penulis' : 'Kategori'}
                  </Form.Label>
                  {isArticle ? (
                    <Form.Control
                      type="text"
                      name="author"
                      value={editFormData.author || ''}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                    />
                  ) : (
                    <Form.Select
                      name="category"
                      value={editFormData.category || ''}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                    >
                      <option value="">Pilih kategori...</option>
                      {["Wisata Alam", "Aktivitas", "Flora", "Fauna", "Fasilitas", "Pemandangan", "Budaya", "Event"].map((cat, idx) => (
                        <option key={idx} value={cat}>{cat}</option>
                      ))}
                    </Form.Select>
                  )}
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">URL Gambar</Form.Label>
              <Form.Control
                type="url"
                name="image"
                value={editFormData.image || ''}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
            </Form.Group>

            {!isArticle && (
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Lokasi</Form.Label>
                <Form.Control
                  type="text"
                  name="location"
                  value={editFormData.location || ''}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                />
              </Form.Group>
            )}

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">
                {isArticle ? 'Konten' : 'Deskripsi'}
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={isArticle ? 6 : 4}
                name={isArticle ? 'content' : 'description'}
                value={editFormData[isArticle ? 'content' : 'description'] || ''}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
            </Form.Group>
          </Modal.Body>

          <Modal.Footer>
            <Button 
              variant="secondary" 
              onClick={cancelEdit}
              disabled={isSubmitting}
            >
              <i className="fas fa-times me-2"></i>
              Batal
            </Button>
            <Button 
              variant="primary" 
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <i className="fas fa-spinner fa-spin me-2"></i>
                  Menyimpan...
                </>
              ) : (
                <>
                  <i className="fas fa-save me-2"></i>
                  Simpan Perubahan
                </>
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    );
  };

  return (
    <>
      <Modal show={show} onHide={handleClose} size="xl" centered>
        <Modal.Header closeButton>
          <Modal.Title>
            <i className="fas fa-cogs me-2 text-info"></i>
            Kelola Konten
          </Modal.Title>
        </Modal.Header>
        
        <Modal.Body style={{ minHeight: '500px' }}>
          {error && (
            <Alert variant="danger" className="mb-3">
              <i className="fas fa-exclamation-triangle me-2"></i>
              {error}
            </Alert>
          )}
          
          {success && (
            <Alert variant="success" className="mb-3">
              <i className="fas fa-check-circle me-2"></i>
              {success}
            </Alert>
          )}

          <Tab.Container 
            activeKey={activeTab} 
            onSelect={(tab) => setActiveTab(tab)}
          >
            <Nav variant="tabs" className="mb-4">
              <Nav.Item>
                <Nav.Link eventKey="articles">
                  <i className="fas fa-newspaper me-2"></i>
                  Artikel ({articles.length})
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="galleries">
                  <i className="fas fa-images me-2"></i>
                  Galeri ({galleries.length})
                </Nav.Link>
              </Nav.Item>
            </Nav>

            <Tab.Content>
              <Tab.Pane eventKey="articles">
                {loading ? (
                  <div className="text-center py-4">
                    <i className="fas fa-spinner fa-spin fa-2x text-primary"></i>
                    <p className="mt-2">Memuat artikel...</p>
                  </div>
                ) : (
                  renderArticlesTable()
                )}
              </Tab.Pane>
              
              <Tab.Pane eventKey="galleries">
                {loading ? (
                  <div className="text-center py-4">
                    <i className="fas fa-spinner fa-spin fa-2x text-primary"></i>
                    <p className="mt-2">Memuat galeri...</p>
                  </div>
                ) : (
                  renderGalleriesTable()
                )}
              </Tab.Pane>
            </Tab.Content>
          </Tab.Container>
        </Modal.Body>

        <Modal.Footer>
          <div className="d-flex justify-content-between w-100">
            <div className="text-muted small">
              <i className="fas fa-info-circle me-2"></i>
              Total: {articles.length} artikel, {galleries.length} foto galeri
            </div>
            <Button variant="secondary" onClick={handleClose}>
              <i className="fas fa-times me-2"></i>
              Tutup
            </Button>
          </div>
        </Modal.Footer>
      </Modal>

      {/* Edit Form Modal */}
      {renderEditForm()}
    </>
  );
};

export default ManageContentModal;