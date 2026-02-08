import { Row, Col, Card } from "react-bootstrap";
import Sidebar from "../components/Sidebar";

function AdminDashboard() {
  return (
    <Row>
      <Col md={3}>
        <Sidebar />
      </Col>

      <Col md={9} className="p-4 bg-light">
        <h2 className="mb-4">Admin Dashboard</h2>

        <Row>
          <Col md={4}>
            <Card className="p-3 shadow-sm">
              <h5>Total Sales</h5>
              <h3>$12,000</h3>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="p-3 shadow-sm">
              <h5>Total Orders</h5>
              <h3>320</h3>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="p-3 shadow-sm">
              <h5>Total Users</h5>
              <h3>150</h3>
            </Card>
          </Col>
        </Row>
      </Col>
    </Row>
  );
}

export default AdminDashboard;
