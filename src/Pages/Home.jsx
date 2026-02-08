import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ background: "#f8f9fa", minHeight: "90vh" }}>
      <Container className="py-5">
        <Row className="align-items-center">
          <Col md={6}>
            <h1 className="fw-bold">Welcome to E-Shop</h1>
            <p className="text-muted">
              Premium electronics at the best prices.
              Fast delivery. Secure payment. Trusted quality.
            </p>
            <Button as={Link} to="/products" size="lg">
              Explore Products
            </Button>
          </Col>

          <Col md={6}>
            <img
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
              alt="hero"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Home;
