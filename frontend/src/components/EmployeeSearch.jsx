import { Input } from "antd";

export default function EmployeeSearch({ onSearch }) {
  return (
    <Input.Search
      placeholder="Search by name, department, role, status"
      allowClear
      style={{ marginBottom: 16 }}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}