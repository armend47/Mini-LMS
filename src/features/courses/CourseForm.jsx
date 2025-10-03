import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Input, Select, InputNumber, Button, message } from 'antd';
import { addCourse, editCourse } from './coursesSlice';

const { Option } = Select;
const { TextArea } = Input;

function CourseForm({ course, onSuccess }) {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.courses);
  const [form] = Form.useForm();

  useEffect(() => {
    if (course) {
      form.setFieldsValue(course);
    } else {
      form.resetFields();
    }
  }, [course, form]);

  const onFinish = async (values) => {
    try {
      if (course) {
        // Edit existing course
        await dispatch(editCourse({ id: course.id, ...values })).unwrap();
        message.success('Course updated successfully!');
      } else {
        // Add new course
        await dispatch(addCourse(values)).unwrap();
        message.success('Course added successfully!');
      }
      form.resetFields();
      onSuccess();
    } catch (error) {
      message.error('Operation failed. Please try again.');
    }
  };

  const categoryOptions = [
    'Web',
    'Mobile',
    'Data',
    'AI',
    'Security',
    'Backend',
    'Frontend',
    'DevOps',
    'Database',
    'Cloud',
    'Testing',
    'UI/UX',
  ];

  const creditOptions = [
    { value: 1, label: '1 Credit' },
    { value: 2, label: '2 Credits' },
    { value: 3, label: '3 Credits' },
    { value: 4, label: '4 Credits' },
    { value: 6, label: '6 Credits' },
  ];

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      initialValues={{
        credits: 3,
      }}
    >
      <Form.Item
        name="title"
        label="Course Title"
        rules={[
          { required: true, message: 'Please enter course title!' },
          { min: 3, message: 'Title must be at least 3 characters!' },
        ]}
      >
        <Input placeholder="Enter course title" />
      </Form.Item>

      <Form.Item
        name="category"
        label="Category"
        rules={[{ required: true, message: 'Please select a category!' }]}
      >
        <Select
          placeholder="Select course category"
          showSearch
          optionFilterProp="children"
        >
          {categoryOptions.map((category) => (
            <Option key={category} value={category}>
              {category}
            </Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        name="instructor"
        label="Instructor"
        rules={[
          { required: true, message: 'Please enter instructor name!' },
          { min: 2, message: 'Instructor name must be at least 2 characters!' },
        ]}
      >
        <Input placeholder="Enter instructor name" />
      </Form.Item>

      <Form.Item
        name="credits"
        label="Credits"
        rules={[
          { required: true, message: 'Please select credits!' },
          { type: 'number', min: 1, max: 10, message: 'Credits must be between 1 and 10!' },
        ]}
      >
        <Select placeholder="Select number of credits">
          {creditOptions.map((option) => (
            <Option key={option.value} value={option.value}>
              {option.label}
            </Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        name="description"
        label="Course Description"
      >
        <TextArea
          rows={4}
          placeholder="Enter course description (optional)"
          maxLength={500}
          showCount
        />
      </Form.Item>

      <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
          size="large"
        >
          {course ? 'Update Course' : 'Add Course'}
        </Button>
      </Form.Item>
    </Form>
  );
}

export default CourseForm;