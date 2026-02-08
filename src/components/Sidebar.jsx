import { Nav } from "react-bootstrap";

function Sidebar() {
  return (
    <div className="bg-dark text-white p-3 vh-100">
      <h4>Admin Panel</h4>
      <Nav className="flex-column">
        <Nav.Link className="text-white">Dashboard</Nav.Link>
        <Nav.Link className="text-white">Products</Nav.Link>
        <Nav.Link className="text-white">Orders</Nav.Link>
        <Nav.Link className="text-white">Users</Nav.Link>
      </Nav>
    </div>
  );
}

export default Sidebar;
