import { Container, Row } from "react-bootstrap";
import products from "../Data/products";
import ProductCard from "../components/ProductCard";

function Products({ addToCart }) {
  return (
    <Container className="mt-5">
      <h2 className="mb-4 text-center">Our Products</h2>
      <Row>
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </Row>
    </Container>
  );
}

export default Products;
