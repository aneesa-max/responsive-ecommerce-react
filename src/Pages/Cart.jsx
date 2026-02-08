import { Container, Table } from "react-bootstrap";

function Cart({ cart }) {

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <Container className="mt-5">
      <h2 className="mb-4">Shopping Cart</h2>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>${item.price}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <h4 className="text-end">Total: ${total}</h4>
    </Container>
  );
}

export default Cart;
