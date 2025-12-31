
import { Table, Tag, Button, Empty, Progress, Space } from "antd";

export default function EmployeeTable({ employees, onEdit, onArchive }) {
  if (!employees || employees.length === 0) return <Empty description="No employees found" />;

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "Department",
      dataIndex: "department",
      sorter: (a, b) => a.department.localeCompare(b.department),
    },
    {
      title: "Joining Date",
      dataIndex: "joining_date",
      sorter: (a, b) => new Date(a.joining_date) - new Date(b.joining_date),
    },
    {
      title: "Status",
      render: (_, { status, is_archived }) => {
        if (is_archived) return <Tag color="gray">Archived</Tag>;
        return <Tag color={status === "inactive" ? "red" : "green"}>{status === "inactive" ? "Inactive" : "Active"}</Tag>;
      },
      sorter: (a, b) => {
        const getStatusValue = (emp) => (emp.is_archived ? 3 : emp.status === "inactive" ? 2 : 1);
        return getStatusValue(a) - getStatusValue(b);
      },
    },
    {
      title: "Performance",
      render: (_, r) => <Progress percent={r.performance_score} size="small" />,
      sorter: (a, b) => b.performance_score - a.performance_score,
    },
    {
      title: "Action",
      render: (_, r) => (
        <Space>
          {!r.is_archived && <Button type="link" danger onClick={() => onArchive(r)}>Archive</Button>}
          <Button type="link" onClick={() => onEdit(r)}>Edit</Button>
        </Space>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={employees}
      pagination={{ pageSizeOptions: ["5", "10", "20"], showSizeChanger: true }}
      scroll={{ x: "max-content" }}
    />
  );
}
