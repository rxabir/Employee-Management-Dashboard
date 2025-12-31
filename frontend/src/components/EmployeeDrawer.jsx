import { Drawer, Form, Input, Button, DatePicker, InputNumber, Select } from "antd";
import dayjs from "dayjs";
import { useEffect } from "react";

export default function EmployeeDrawer({ open, onClose, employee, onSave }) {
  const [form] = Form.useForm();


  useEffect(() => {
    if (employee) {
      form.setFieldsValue({
        ...employee,
        joining_date: employee.joining_date ? dayjs(employee.joining_date) : null,
      });
    } else {
      form.setFieldsValue({
        status: "active",
        performance_score: 0,
        joining_date: dayjs(), 
      });
    }
  }, [employee]);

  const handleSubmit = () => {
    const values = form.getFieldsValue();
    const dataToSend = {
      ...values,
      joining_date: values.joining_date
        ? values.joining_date.format("YYYY-MM-DD") 
        : null,
    };
    onSave(dataToSend);
  };

  return (
    <Drawer
      title={employee ? "Edit Employee" : "Add Employee"}
      open={open}
      onClose={onClose}
      size="md"
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="department" label="Department" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="role" label="Role" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="status" label="Status" rules={[{ required: true }]}>
          <Select placeholder="Select status">
            <Select.Option value="active">Active</Select.Option>
            <Select.Option value="inactive">Inactive</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="joining_date"
          label="Joining Date"
          rules={[{ required: true, message: "Please select joining date" }]}
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item
          name="performance_score"
          label="Performance Score"
          rules={[{ required: true, message: "Please enter performance score" }]}
        >
          <InputNumber min={1} max={100} style={{ width: "100%" }} />
        </Form.Item>

        <Button type="primary" onClick={handleSubmit} block>
          {employee ? "Update" : "Create"}
        </Button>
      </Form>
    </Drawer>
  );
}