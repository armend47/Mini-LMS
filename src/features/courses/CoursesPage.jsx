import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Table, Button, Space, Modal, message, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { fetchCourses, deleteCourse } from './coursesSlice';
import CourseForm from './CourseForm';

function CoursesPage() {
  const dispatch = useDispatch();
  const { list: courses, loading, error } = useSelector((state) => state.courses);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      message.error(error);
    }
  }, [error]);

  const handleAdd = () => {
    setEditingCourse(null);
    setIsModalOpen(true);
  };

  const handleEdit = (course) => {
    setEditingCourse(course);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    // Simple browser confirm first
    const confirmDelete = window.confirm(`Are you sure you want to delete this course?\n\nThis action cannot be undone.`);

    if (!confirmDelete) {
      console.log('Delete cancelled by user');
      return;
    }

    console.log('Delete confirmed for ID:', id);

    try {
      const result = await dispatch(deleteCourse(id)).unwrap();
      console.log('Delete successful:', result);
      message.success('Course deleted successfully!');
    } catch (error) {
      message.error('Failed to delete course. Please try again.');
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingCourse(null);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Web': 'blue',
      'Mobile': 'green',
      'Data': 'purple',
      'AI': 'orange',
      'Security': 'red',
      'Backend': 'cyan',
      'Frontend': 'magenta',
      'DevOps': 'gold',
    };
    return colors[category] || 'default';
  };

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      sorter: (a, b) => a.title.localeCompare(b.title),
      width: '30%',
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (category) => (
        <Tag color={getCategoryColor(category)}>
          {category}
        </Tag>
      ),
      filters: [
        { text: 'Web', value: 'Web' },
        { text: 'Mobile', value: 'Mobile' },
        { text: 'Data', value: 'Data' },
        { text: 'AI', value: 'AI' },
        { text: 'Security', value: 'Security' },
        { text: 'Backend', value: 'Backend' },
        { text: 'Frontend', value: 'Frontend' },
        { text: 'DevOps', value: 'DevOps' },
      ],
      onFilter: (value, record) => record.category === value,
    },
    {
      title: 'Instructor',
      dataIndex: 'instructor',
      key: 'instructor',
      sorter: (a, b) => a.instructor.localeCompare(b.instructor),
    },
    {
      title: 'Credits',
      dataIndex: 'credits',
      key: 'credits',
      sorter: (a, b) => a.credits - b.credits,
      render: (credits) => (
        <Tag color="blue">{credits} Credits</Tag>
      ),
      filters: [
        { text: '3 Credits', value: 3 },
        { text: '4 Credits', value: 4 },
        { text: '6 Credits', value: 6 },
      ],
      onFilter: (value, record) => record.credits === value,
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
        <h1>Courses Management</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAdd}
        >
          Add Course
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={courses}
        loading={loading}
        rowKey="id"
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} courses`,
        }}
      />

      <Modal
        title={editingCourse ? 'Edit Course' : 'Add Course'}
        open={isModalOpen}
        onCancel={handleModalClose}
        footer={null}
        width={600}
      >
        <CourseForm
          course={editingCourse}
          onSuccess={handleModalClose}
        />
      </Modal>
    </div>
  );
}

export default CoursesPage;