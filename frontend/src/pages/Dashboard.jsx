
import { useEffect, useState, useMemo, useCallback } from "react";
import { Spin, message, Button, Switch, Row, Col, Typography, Modal } from "antd";
import { ExclamationCircleOutlined } from "@ant-design/icons";
import { api } from "../api/employeeApi";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeDrawer from "../components/EmployeeDrawer";
import EmployeeSearch from "../components/EmployeeSearch";
import EmployeeFilter from "../components/EmployeeFilter";

const { Title } = Typography;

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filters, setFilters] = useState({});
  const [showArchived, setShowArchived] = useState(false);

  const fetchEmployees = useCallback(async (search = "") => {
    setLoading(true);
    try {
      const res = await api.get("employees/", { params: { search } });
      setEmployees(Array.isArray(res.data) ? res.data : res.data.results || []);
    } catch (err) {
      console.error("Failed to load employees:", err);
      message.error("Failed to load employees");
    } finally {
      setLoading(false);
    }
  }, []);


  useEffect(() => {
    const timer = setTimeout(() => fetchEmployees(searchText), 500);
    return () => clearTimeout(timer);
  }, [searchText, fetchEmployees]);

  const handleEdit = useCallback((employee) => {
    setSelectedEmployee(employee);
    setDrawerOpen(true);
  }, []);

  const handleCreate = useCallback(() => {
    setSelectedEmployee(null);
    setDrawerOpen(true);
  }, []);

  const handleDrawerClose = useCallback(() => {
    setDrawerOpen(false);

    setTimeout(() => setSelectedEmployee(null), 300);
  }, []);

  const handleSave = async (data) => {
    setSaving(true);
    try {
      if (selectedEmployee) {
        await api.put(`employees/${selectedEmployee.id}/`, data);
        message.success("Employee updated successfully");
      } else {
        await api.post("employees/", data);
        message.success("Employee created successfully");
      }
      handleDrawerClose();
      fetchEmployees(searchText);
    } catch (err) {
      console.error("Save error:", err);
      const errorMsg = err.response?.data?.message || 
                       err.response?.data?.detail || 
                       "Save failed: please check all required fields";
      message.error(errorMsg);
    } finally {
      setSaving(false);
    }
  };

  const handleArchive = useCallback((employee) => {
    Modal.confirm({
      title: "Archive Employee",
      icon: <ExclamationCircleOutlined />,
      content: `Are you sure you want to archive ${employee.name}?`,
      okText: "Yes, Archive",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          await api.put(`employees/${employee.id}/`, { 
            ...employee, 
            is_archived: true 
          });
          message.success("Employee archived successfully");
          fetchEmployees(searchText);
        } catch (err) {
          console.error("Archive error:", err);
          message.error("Failed to archive employee");
        }
      },
    });
  }, [fetchEmployees, searchText]);

  const handleFilter = useCallback((filterData) => {
    setFilters(filterData);
  }, []);


  const departments = useMemo(
    () => [...new Set((employees || []).map((emp) => emp.department).filter(Boolean))],
    [employees]
  );


  const filteredEmployees = useMemo(() => {
    return (employees || []).filter((emp) => {

      let match = showArchived ? emp.is_archived : !emp.is_archived;
      

      if (filters.department) {
        match = match && emp.department === filters.department;
      }
      

      if (filters.status) {
        match = match && emp.status === filters.status;
      }
      

      if (filters.joining_date_start && filters.joining_date_end) {
        const empDate = new Date(emp.joining_date);
        match = match &&
          empDate >= new Date(filters.joining_date_start) &&
          empDate <= new Date(filters.joining_date_end);
      }
      

      if (searchText) {
        const s = searchText.toLowerCase();
        match = match && (
          (emp.name?.toLowerCase() || "").includes(s) ||
          (emp.department?.toLowerCase() || "").includes(s) ||
          (emp.role?.toLowerCase() || "").includes(s) ||
          (emp.status?.toLowerCase() || "").includes(s)
        );
      }
      
      return match;
    });
  }, [employees, showArchived, filters, searchText]);

  return (
    <div style={{ padding: "24px 32px" }}>
      <Title level={2} style={{ marginBottom: 24 }}>
        Employee Management Dashboard
      </Title>

      {/* Row with Search, Add, and Archive toggle */}
      <Row gutter={16} align="middle" style={{ marginBottom: 16 }}>
        <Col flex="auto">
          <EmployeeSearch onSearch={setSearchText} />
        </Col>
        <Col>
          <Button type="primary" onClick={handleCreate}>
            + Add Employee
          </Button>
        </Col>
        <Col>
          <Switch
            checked={showArchived}
            onChange={setShowArchived}
            checkedChildren="Archived"
            unCheckedChildren="Active"
            aria-label="Toggle archived employees view"
          />
        </Col>
      </Row>

      {/* Filter component */}
      <EmployeeFilter onFilter={handleFilter} departments={departments} />

      {loading ? (
        <Spin tip="Loading employees..." />
      ) : (
        <EmployeeTable
          employees={filteredEmployees}
          onEdit={handleEdit}
          onArchive={handleArchive}
        />
      )}

      <EmployeeDrawer
        open={drawerOpen}
        onClose={handleDrawerClose}
        employee={selectedEmployee}
        onSave={handleSave}
        saving={saving}
      />
    </div>
  );
}