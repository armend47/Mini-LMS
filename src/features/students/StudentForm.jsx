import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Input, Select, Button, message } from 'antd';
import { addStudent, editStudent } from './studentsSlice';

const { Option } = Select;

function StudentForm({ student, onSuccess }) {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.students);
  const [form] = Form.useForm();

  useEffect(() => {
    if (student) {
      form.setFieldsValue(student);
    } else {
      form.resetFields();
    }
  }, [student, form]);

  const onFinish = async (values) => {
    try {
      if (student) {
        // Edit existing student
        await dispatch(editStudent({ id: student.id, ...values })).unwrap();
        message.success('Student updated successfully!');
      } else {
        // Add new student
        await dispatch(addStudent(values)).unwrap();
        message.success('Student added successfully!');
      }
      form.resetFields();
      onSuccess();
    } catch (error) {
      message.error('Operation failed. Please try again.');
    }
  };

  const programOptions = [
    'Software Engineering',
    'Data Science',
    'Computer Science',
    'Information Technology',
    'Cybersecurity',
    'Web Development',
    'Mobile Development',
  ];

  const tagOptions = [
    'Scholarship',
    'Honor Roll',
    'Dean\'s List',
    'International',
    'Transfer',
    'Part-time',
    'Full-time',
    'Graduate',
    'Undergraduate',
  ];

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      initialValues={{
        status: 'Active',
        tags: [],
      }}
    >
      <Form.Item
        name="name"
        label="Full Name"
        rules={[
          { required: true, message: 'Please enter student name!' },
          { min: 2, message: 'Name must be at least 2 characters!' },
        ]}
      >
        <Input placeholder="Enter student's full name" />
      </Form.Item>

      <Form.Item
        name="email"
        label="Email Address"
        rules={[
          { required: true, message: 'Please enter email address!' },
          { type: 'email', message: 'Please enter a valid email address!' },
        ]}
      >
        <Input placeholder="Enter email address" />
      </Form.Item>

      <Form.Item
        name="program"
        label="Program"
        rules={[{ required: true, message: 'Please select a program!' }]}
      >
        <Select
          placeholder="Select student's program"
          showSearch
          optionFilterProp="children"
        >
          {programOptions.map((program) => (
            <Option key={program} value={program}>
              {program}
            </Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        name="status"
        label="Status"
        rules={[{ required: true, message: 'Please select status!' }]}
      >
        <Select placeholder="Select student status">
          <Option value="Active">Active</Option>
          <Option value="Inactive">Inactive</Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="tags"
        label="Tags"
      >
        <Select
          mode="multiple"
          placeholder="Select tags (optional)"
          optionFilterProp="children"
          maxTagCount={3}
        >
          {tagOptions.map((tag) => (
            <Option key={tag} value={tag}>
              {tag}
            </Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
          size="large"
        >
          {student ? 'Update Student' : 'Add Student'}
        </Button>
      </Form.Item>
    </Form>
  );
}

export default StudentForm;