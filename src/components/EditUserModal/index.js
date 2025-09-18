import React from "react";
import { Modal, Form, Input } from "antd";

const EditUserModal = (props) => {
  const { user, onCancel, onSave } = props;
  const [form] = Form.useForm();

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        const updatedUser = {
          ...user,
          name: values.name,
          email: values.email,
          phone: values.phone,
          website: values.website,
        };
        onSave(updatedUser);
      })
      .catch((info) => {
        console.log("Validation Failed:", info);
      });
  };

  return (
    <Modal
      title="Edit User"
      open={true}
      onCancel={onCancel}
      onOk={handleOk}
      okText="Save"
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          name: user.name,
          email: user.email,
          phone: user.phone,
          website: user.website,
        }}
      >
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true, message: "Please enter name" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, message: "Please enter email" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item name="phone" label="Phone">
          <Input />
        </Form.Item>

        <Form.Item name="website" label="Website">
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditUserModal;
