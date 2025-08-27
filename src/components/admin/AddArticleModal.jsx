// src/components/admin/AddArticleModal.jsx - Updated with proper callback
import { useState } from "react";
import { Modal, Form, Button, Alert } from "react-bootstrap";
import { addNewArticle } from "../../utils/dataManager";

const AddArticleModal = ({ show, onHide, onArticleAdded }) => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    image: "",
    content: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validation
    if (!formData.title.trim()) {
      setError("Judul artikel harus diisi");
      return;
    }

    if (!formData.author.trim()) {
      setError("Nama penulis harus diisi");
      return;
    }

    if (!formData.image.trim()) {
      setError("URL gambar harus diisi");
      return;
    }

    setIsSubmitting(true);

    try {
      const newArticle = await addNewArticle({
        title: formData.title.trim(),
        author: formData.author.trim(),
        image: formData.image.trim(),
        content: formData.content.trim()
      });

      if (newArticle) {
        setSuccess("Artikel berhasil ditambahkan!");
        
        // Reset form
        setFormData({
          title: "",
          author: "",
          image: "",
          content: ""
        });

        // Call callback with article title for activity tracking
        if (onArticleAdded) {
          onArticleAdded(newArticle.title);
        }

        // Close modal after short delay
        setTimeout(() => {
          setSuccess("");
          onHide();
        }, 1500);
      } else {
        setError("Gagal menambahkan artikel. Silakan coba lagi.");
      }
    } catch (error) {
      console.error("Error adding article:", error);
      setError("Terjadi kesalahan saat menambahkan artikel.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({
        title: "",
        author: "",
        image: "",
        content: ""
      });
      setError("");
      setSuccess("");
      onHide();
    }
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <i className="fas fa-plus-circle me-2 text-primary"></i>
          Tambah Artikel Baru
        </Modal.Title>
      </Modal.Header>
      
      <Form onSubmit={handleSubmit}>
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

          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="fas fa-heading me-2"></i>
              Judul Artikel *
            </Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Masukkan judul artikel..."
              disabled={isSubmitting}
              className="form-control-custom"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="fas fa-user-edit me-2"></i>
              Penulis *
            </Form.Label>
            <Form.Control
              type="text"
              name="author"
              value={formData.author}
              onChange={handleInputChange}
              placeholder="Masukkan nama penulis..."
              disabled={isSubmitting}
              className="form-control-custom"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="fas fa-image me-2"></i>
              URL Gambar *
            </Form.Label>
            <Form.Control
              type="url"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              placeholder="https://example.com/gambar.jpg"
              disabled={isSubmitting}
              className="form-control-custom"
            />
            <Form.Text className="text-muted">
              Masukkan URL gambar yang valid (jpg, png, jpeg)
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="fas fa-align-left me-2"></i>
              Konten Artikel
            </Form.Label>
            <Form.Control
              as="textarea"
              rows={6}
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              placeholder="Tulis konten artikel di sini..."
              disabled={isSubmitting}
              className="form-control-custom"
            />
          </Form.Group>

          <div className="bg-light p-3 rounded">
            <small className="text-muted">
              <i className="fas fa-info-circle me-2"></i>
              <strong>Catatan:</strong> Field yang ditandai dengan (*) wajib diisi. 
              Artikel akan otomatis mendapat tanggal publikasi hari ini.
            </small>
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button 
            variant="secondary" 
            onClick={handleClose}
            disabled={isSubmitting}
          >
            <i className="fas fa-times me-2"></i>
            Batal
          </Button>
          <Button 
            variant="primary" 
            type="submit"
            disabled={isSubmitting}
            className="btn-login"
          >
            {isSubmitting ? (
              <>
                <i className="fas fa-spinner fa-spin me-2"></i>
                Menyimpan...
              </>
            ) : (
              <>
                <i className="fas fa-save me-2"></i>
                Simpan Artikel
              </>
            )}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default AddArticleModal;