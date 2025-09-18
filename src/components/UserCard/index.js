import React from "react";
import { Card, Avatar } from "antd";
import { HeartOutlined, HeartFilled, EditOutlined, DeleteOutlined } from "@ant-design/icons";

const { Meta } = Card;

const UserCard = ({ user, onEdit, onToggleLove, onRemove }) => {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${encodeURIComponent(user.username || user.name)}.svg?options[mood][]=happy`;

  return (
    <Card
      hoverable
      style={{ borderRadius: 10 }}
      actions={[
        user.loved ? (
          <HeartFilled
            key="heart"
            style={{ color: "red" }}
            onClick={() => onToggleLove(user.id)}
          />
        ) : (
          <HeartOutlined key="heart" onClick={() => onToggleLove(user.id)} />
        ),
        <EditOutlined key="edit" onClick={() => onEdit(user)} />,
        <DeleteOutlined key="delete" onClick={() => onRemove(user.id)} />,
      ]}
    >
      <Meta
        avatar={<Avatar src={avatarUrl} size={56} />}
        title={user.name}
        description={
          <>
            <p style={{ marginBottom: 4 }}>{user.email}</p>
            <p style={{ marginBottom: 4 }}>{user.phone}</p>
            <p style={{ marginBottom: 4 }}>{user.website}</p>
            <p style={{ marginBottom: 4 }}>{user.company?.name}</p>
            <p style={{ marginBottom: 0 }}>
              {user.address?.street}, {user.address?.city}
            </p>
          </>
        }
      />
    </Card>
  );
};

export default UserCard;
