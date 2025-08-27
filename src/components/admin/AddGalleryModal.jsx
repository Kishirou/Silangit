// src/components/admin/AddGalleryModal.jsx - Updated with proper callback
import { useState } from "react";
import { Modal, Form, Button, Alert } from "react-bootstrap";
import { addNewGallery } from "../../utils/dataManager";

const AddGalleryModal = ({ show, onHide, onGalleryAdded }) => {
  const [formData, setFormData] = useState({
    title: "",
    image: "",
    description: "",
    category: "",
    location: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const categoryOptions = [
    "Wisata Alam",
    "Aktivitas",
    "Flora",
    "Fauna", 
    "Fasilitas",
    "Pemandangan",
    "Budaya",
    "Event"
  ];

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
      setError("Judul foto harus diisi");
      return;
    }

    if (!formData.image.trim()) {
      setError("URL gambar harus diisi");
      return;
    }

    if (!formData.description.trim()) {
      setError("Deskripsi foto harus diisi");
      return;
    }

    if (!formData.category.trim()) {
      setError("Kategori harus dipilih");
      return;
    }

    if (!formData.location.trim()) {
      setError("Lokasi harus diisi");
      return;
    }

    setIsSubmitting(true);

    try {
      const newGallery = await addNewGallery({
        title: formData.title.trim(),
        image: formData.image.trim(),
        description: formData.description.trim(),
        category: formData.category.trim(),
        location: formData.location.trim()
      });

      if (newGallery) {
        setSuccess("Foto galeri berhasil ditambahkan!");
        
        // Reset form
        setFormData({
          title: "",
          image: "",
          description: "",
          category: "",
          location: ""
        });

        // Call callback with gallery title for activity tracking
        if (onGalleryAdded) {
          onGalleryAdded(newGallery.title);
        }

        // Close modal after short delay
        setTimeout(() => {
          setSuccess("");
          onHide();
        }, 1500);
      } else {
        setError("Gagal menambahkan foto galeri. Silakan coba lagi.");
      }
    } catch (error) {
      console.error("Error adding gallery:", error);
      setError("Terjadi kesalahan saat menambahkan foto galeri.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({
        title: "",
        image: "",
        description: "",
        category: "",
        location: ""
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
          <i className="fas fa-image me-2 text-success"></i>
          Tambah Foto Galeri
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
              Judul Foto *
            </Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Masukkan judul foto..."
              disabled={isSubmitting}
              className="form-control-custom"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="fas fa-link me-2"></i>
              URL Gambar *
            </Form.Label>
            <Form.Control
              type="url"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              placeholder="https://example.com/foto.jpg"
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
              Deskripsi *
            </Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Tulis deskripsi foto..."
              disabled={isSubmitting}
              className="form-control-custom"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="fas fa-tags me-2"></i>
              Kategori *
            </Form.Label>
            <Form.Select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              disabled={isSubmitting}
              className="form-control-custom"
            >
              <option value="">Pilih kategori...</option>
              {categoryOptions.map((category, index) => (
                <option key={index} value={category}>
                  {category}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="fas fa-map-marker-alt me-2"></i>
              Lokasi *
            </Form.Label>
            <Form.Control
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="Masukkan lokasi foto diambil..."
              disabled={isSubmitting}
              className="form-control-custom"
            />
          </Form.Group>

          <div className="bg-light p-3 rounded">
            <small className="text-muted">
              <i className="fas fa-info-circle me-2"></i>
              <strong>Catatan:</strong> Semua field wajib diisi. 
              Foto akan otomatis mendapat tanggal upload hari ini dan dapat dilihat di halaman galeri.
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
            variant="success" 
            type="submit"
            disabled={isSubmitting}
            className="btn-login"
          >
            {isSubmitting ? (
              <>
                <i className="fas fa-spinner fa-spin me-2"></i>
                Mengupload...
              </>
            ) : (
              <>
                <i className="fas fa-upload me-2"></i>
                Upload Foto
              </>
            )}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default AddGalleryModal;