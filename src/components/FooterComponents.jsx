import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const FooterComponents = () => {
  return (
    <div className="footer py-4">
      <Container>
        <Row className="d-flex justify-content-between">
          <Col lg="5">
            <div className="d-flex align-items-center mb-3">
              <div className="logo-container me-3">
                <img src="/src/assets/img/LOGOSK.png" alt="SILANGIT Logo" className="logo-img" />
              </div>
              <div>
                <h2 className="fw-bold mb-0 text-white">SILANGIT</h2>
                <p className="mb-0 text-white small footer-subtitle">Sistem Informasi Sekar Langit</p>
              </div>
            </div>
            
            <p className="desc">Silangit adalah sebuah sistem informasi yang akan menyajikan berbagai informasi mengenai wisata air terjun Sekar Langit, mulai dari produk hukum, kisah lokal, dan informasi lainnya.</p>
            <div className="no mb-1 mt-4">
              <Link className="text-decoration-none">
                <i className="fa-brands fa-whatsapp"></i>
                <p className="m-0">1234567890</p>
              </Link>
            </div>
            <div className="mail">
              <Link className="text-decoration-none">
                <i className="fa-regular fa-envelope"></i>
                <p className="m-0">person-email@gmail.com</p>
              </Link>
            </div>
          </Col>
          <Col lg="4" className="mt-lg-0 mt-5">
            <p>Digital map </p>
            <h3 className="fw-bold">PLACEHOLDER</h3>
          </Col>
          <Col className="d-flex flex-column col-lg-2 col mt-2">
            <h5 className="fw-bold">Menu</h5>
            <Link to="/">Home</Link>
            <Link to="/TentangKami">Tentang Kami</Link>
            <Link to="/ProfilWisata">Profil</Link>
            <Link to="/Informasi">Informasi</Link>
            <Link to="/PeraturanDesa">Produk Hukum</Link>
            <Link to="/Galeri">Galeri</Link>
          </Col>
        </Row>

      </Container>
    </div>
  )
}

export default FooterComponents