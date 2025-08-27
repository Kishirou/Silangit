import { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });
  const [showError, setShowError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Credential yang benar
  const ADMIN_CREDENTIALS = {
    username: "admin123",
    password: "sekarlangit123"
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (showError) {
      setShowError(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      if (
        formData.username === ADMIN_CREDENTIALS.username &&
        formData.password === ADMIN_CREDENTIALS.password
      ) {
        localStorage.setItem("isAdminLoggedIn", "true");
        localStorage.setItem("adminUsername", formData.username);
        
        navigate("/admin/dashboard");
      } else {
        setShowError(true);
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <Container>
          <Row className="justify-content-center align-items-center min-vh-100">
            <Col md={6} lg={4}>
              <Card className="login-card shadow-lg">
                <Card.Body className="p-5">
                  {/* Logo Section */}
                  <div className="text-center mb-4">
                    <div className="login-logo mb-3">
                      <img
                        src="/src/assets/img/LOGOSK.png"
                        alt="SILANGIT Logo"
                        className="logo-img"
                        style={{ width: "60px", height: "60px" }}
                      />
                    </div>
                    <h2 className="fw-bold text-success mb-2">SILANGIT</h2>
                    <p className="text-muted small">Admin Login</p>
                  </div>

                  {/* Error Alert */}
                  {showError && (
                    <Alert variant="danger" className="mb-3">
                      <i className="fas fa-exclamation-triangle me-2"></i>
                      Username atau password salah!
                    </Alert>
                  )}

                  {/* Login Form */}
                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label className="fw-semibold">
                        <i className="fas fa-user me-2"></i>
                        Username
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        placeholder="Masukkan username"
                        required
                        className="form-control-custom"
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label className="fw-semibold">
                        <i className="fas fa-lock me-2"></i>
                        Password
                      </Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Masukkan password"
                        required
                        className="form-control-custom"
                      />
                    </Form.Group>

                    <Button
                      type="submit"
                      className="w-100 btn-login"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <i className="fas fa-spinner fa-spin me-2"></i>
                          Memproses...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-sign-in-alt me-2"></i>
                          Masuk
                        </>
                      )}
                    </Button>
                  </Form>

                  {/* Back to Home */}
                  <div className="text-center mt-4">
                    <Button
                      variant="link"
                      onClick={() => navigate("/")}
                      className="text-decoration-none"
                    >
                      <i className="fas fa-arrow-left me-2"></i>
                      Kembali ke Beranda
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default LoginPage;