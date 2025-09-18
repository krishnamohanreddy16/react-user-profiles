import React, { useState, useEffect } from "react";
import { Row, Col, Spin, Typography } from "antd";
import UserCard from "./components/UserCard";
import EditUserModal from "./components/EditUserModal";

const { Title } = Typography;

const App=()=>{
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
        setUsers(data.map((user) => ({ ...user, loved: false })));
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  const handleEditClick = (user) => {
    setEditingUser(user);
  };

  const handleUpdateUser = (updatedUser) => {
    setUsers((prevUsers) =>
      prevUsers.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
    setEditingUser(null);
  };

  const handleToggleLove = (id) => {
    setUsers((prevUsers) =>
      prevUsers.map((u) =>
        u.id === id ? { ...u, loved: !u.loved } : u
      )
    );
  };

  const handleRemoveUser = (id) => {
    setUsers((prevUsers) => prevUsers.filter((u) => u.id !== id));
  };

  return (
    <div style={{ padding: "30px" }}>
      <Title level={2} style={{ textAlign: "center", marginBottom: "30px" }}>
        User Profiles
      </Title>

      {loading ? (
        <Spin size="large" style={{ display: "block", margin: "50px auto" }} />
      ) : (
        <Row gutter={[16, 16]}>
          {users.map((user) => (
            <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
              <UserCard
                user={user}
                onEdit={handleEditClick}
                onToggleLove={handleToggleLove}
                onRemove={handleRemoveUser}
              />
            </Col>
          ))}
        </Row>
      )}

      {editingUser && (
        <EditUserModal
          user={editingUser}
          onCancel={() => setEditingUser(null)}
          onSave={handleUpdateUser}
        />
      )}
    </div>
  );
}

export default App;
