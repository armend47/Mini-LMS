import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Table, Button, Space, Modal, message, Tag, Progress } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { fetchEnrollments, deleteEnrollment } from './enrollmentsSlice';
import { fetchStudents } from '../students/studentsSlice';
import { fetchCourses } from '../courses/coursesSlice';
import EnrollmentForm from './EnrollmentForm';

function EnrollmentsPage() {
  const dispatch = useDispatch();
  const { list: enrollments, loading, error } = useSelector((state) => state.enrollments);
  const { list: students } = useSelector((state) => state.students);
  const { list: courses } = useSelector((state) => state.courses);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEnrollment, setEditingEnrollment] = useState(null);

  useEffect(() => {
    dispatch(fetchEnrollments());
    dispatch(fetchStudents());
    dispatch(fetchCourses());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      message.error(error);
    }
  }, [error]);

  const handleAdd = () => {
    setEditingEnrollment(null);
    setIsModalOpen(true);
  };

  const handleEdit = (enrollment) => {
    setEditingEnrollment(enrollment);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    console.log('Delete button clicked for ID:', id);
    
    // Simple browser confirm first
    const confirmDelete = window.confirm(`Are you sure you want to delete this enrollment?\n\nThis action cannot be undone.`);

    if (!confirmDelete) {
      console.log('Delete cancelled by user');
      return;
    }

    console.log('Delete confirmed for ID:', id);

    try {
      const result = await dispatch(deleteEnrollment(id)).unwrap();
      console.log('Delete successful:', result);
      message.success('Enrollment deleted successfully!');
    } catch (error) {
      message.error('Failed to delete enrollment. Please try again.');
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingEnrollment(null);
  };

  const getStudentName = (studentId) => {
    const student = students.find(s => s.id === studentId);
    return student ? student.name : 'Unknown Student';
  };

  const getCourseTitle = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    return course ? course.title : 'Unknown Course';
  };

  const getStatusColor = (status) => {
    const colors = {
      'Enrolled': 'blue',
      'In Progress': 'orange',
      'Completed': 'green',
      'Dropped': 'red',
      'Paused': 'yellow',
    };
    return colors[status] || 'default';
  };

  const columns = [
    {
      title: 'Student',
      dataIndex: 'studentId',
      key: 'student',
      render: (studentId) => getStudentName(studentId),
      sorter: (a, b) => getStudentName(a.studentId).localeCompare(getStudentName(b.studentId)),
    },
    {
      title: 'Course',
      dataIndex: 'courseId',
      key: 'course',
      render: (courseId) => getCourseTitle(courseId),
      sorter: (a, b) => getCourseTitle(a.courseId).localeCompare(getCourseTitle(b.courseId)),
    },
    {
      title: 'Enrollment Date',
      dataIndex: 'enrolledAt',
      key: 'enrolledAt',
      render: (date) => new Date(date).toLocaleDateString(),
      sorter: (a, b) => new Date(a.enrolledAt) - new Date(b.enrolledAt),
    },
    {
      title: 'Progress',
      dataIndex: 'progress',
      key: 'progress',
      render: (progress) => (
        <Progress
          percent={progress}
          size="small"
          status={progress === 100 ? 'success' : 'active'}
        />
      ),
      sorter: (a, b) => a.progress - b.progress,
      filters: [
        { text: '0-25%', value: '0-25' },
        { text: '26-50%', value: '26-50' },
        { text: '51-75%', value: '51-75' },
        { text: '76-100%', value: '76-100' },
      ],
      onFilter: (value, record) => {
        const progress = record.progress;
        switch (value) {
          case '0-25': return progress >= 0 && progress <= 25;
          case '26-50': return progress >= 26 && progress <= 50;
          case '51-75': return progress >= 51 && progress <= 75;
          case '76-100': return progress >= 76 && progress <= 100;
          default: return true;
        }
      },
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={getStatusColor(status)}>
          {status}
        </Tag>
      ),
      filters: [
        { text: 'Enrolled', value: 'Enrolled' },
        { text: 'In Progress', value: 'In Progress' },
        { text: 'Completed', value: 'Completed' },
        { text: 'Dropped', value: 'Dropped' },
        { text: 'Paused', value: 'Paused' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, backgroundColor: 'white', minHeight: '100vh' }}>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Enrollments Management</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAdd}
        >
          Add Enrollment
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={enrollments}
        loading={loading}
        rowKey="id"
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} enrollments`,
        }}
      />

      <Modal
        title={editingEnrollment ? 'Edit Enrollment' : 'Add Enrollment'}
        open={isModalOpen}
        onCancel={handleModalClose}
        footer={null}
        width={600}
      >
        <EnrollmentForm
          enrollment={editingEnrollment}
          onSuccess={handleModalClose}
        />
      </Modal>
    </div>
  );
}

export default EnrollmentsPage;