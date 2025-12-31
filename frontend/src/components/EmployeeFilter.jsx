
import { Form, Select, DatePicker, Button, Row, Col } from "antd";
const { RangePicker } = DatePicker;

export default function EmployeeFilter({ onFilter, departments }) {
  const [form] = Form.useForm();

  const handleFinish = (values) => {

    const filterData = {
      ...values,
      joining_date_start: values.joining_date
        ? values.joining_date[0].format("YYYY-MM-DD")
        : null,
      joining_date_end: values.joining_date
        ? values.joining_date[1].format("YYYY-MM-DD")
        : null,
    };
    delete filterData.joining_date; 
    onFilter(filterData);
  };

  const handleReset = () => {
    form.resetFields();
    onFilter({});
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish}>
      <Row gutter={16}>
        <Col span={6}>
          <Form.Item name="department" label="Department">
            <Select placeholder="Select department" allowClear>
              {departments.map((dept) => (
                <Select.Option key={dept} value={dept}>
                  {dept}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item name="status" label="Status">
            <Select placeholder="Select status" allowClear>
              <Select.Option value="active">Active</Select.Option>
              <Select.Option value="inactive">Inactive</Select.Option>
            </Select>
          </Form.Item>
        </Col>

        <Col span={8}>
          <Form.Item name="joining_date" label="Joining Date Range">
            <RangePicker style={{ width: "100%" }} />
          </Form.Item>
        </Col>

        <Col span={4} style={{ display: "flex", alignItems: "center" }}>
          <Button type="primary" htmlType="submit" style={{ marginRight: 8 }}>
            Filter
          </Button>
          <Button onClick={handleReset}>Reset</Button>
        </Col>
      </Row>
    </Form>
  );
}
