import { Card, Button, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  return (
    <Col md={4} className="mb-4">
      <Card className="h-100 shadow-sm">
        <Card.Img
          variant="top"
          src={product.image}
          style={{ height: "250px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>{product.name}</Card.Title>
          <Card.Text className="text-muted">
            ${product.price}
          </Card.Text>

          <div className="d-flex justify-content-between">
            <Button
              variant="primary"
              onClick={() => addToCart(product)}
            >
              Add
            </Button>

            <Button
              variant="outline-dark"
              as={Link}
              to={`/product/${product.id}`}
            >
              Details
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default ProductCard;
