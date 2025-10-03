import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Select, DatePicker, Slider, Button, message, Space } from 'antd';
import { addEnrollment, editEnrollment } from './enrollmentsSlice';
import dayjs from 'dayjs';

const { Option } = Select;

function EnrollmentForm({ enrollment, onSuccess }) {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.enrollments);
  const { list: students } = useSelector((state) => state.students);
  const { list: courses } = useSelector((state) => state.courses);
  const [form] = Form.useForm();

  useEffect(() => {
    if (enrollment) {
      form.setFieldsValue({
        ...enrollment,
        enrolledAt: enrollment.enrolledAt ? dayjs(enrollment.enrolledAt) : null,
      });
    } else {
      form.resetFields();
    }
  }, [enrollment, form]);

  const onFinish = async (values) => {
    try {
      const formattedValues = {
        ...values,
        enrolledAt: values.enrolledAt ? values.enrolledAt.format('YYYY-MM-DD') : null,
      };

      if (enrollment) {
        // Edit existing enrollment
        await dispatch(editEnrollment({ id: enrollment.id, ...formattedValues })).unwrap();
        message.success('Enrollment updated successfully!');
      } else {
        // Add new enrollment
        await dispatch(addEnrollment(formattedValues)).unwrap();
        message.success('Enrollment added successfully!');
      }
      form.resetFields();
      onSuccess();
    } catch (error) {
      message.error('Operation failed. Please try again.');
    }
  };

  const statusOptions = [
    { value: 'Enrolled', label: 'Enrolled', color: 'blue' },
    { value: 'In Progress', label: 'In Progress', color: 'orange' },
    { value: 'Completed', label: 'Completed', color: 'green' },
    { value: 'Dropped', label: 'Dropped', color: 'red' },
    { value: 'Paused', label: 'Paused', color: 'yellow' },
  ];

  const progressMarks = {
    0: '0%',
    25: '25%',
    50: '50%',
    75: '75%',
    100: '100%',
  };

  const getProgressColor = (value) => {
    if (value < 25) return '#ff4d4f';
    if (value < 50) return '#fa8c16';
    if (value < 75) return '#faad14';
    if (value < 100) return '#52c41a';
    return '#1890ff';
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={onFinish}
      initialValues={{
        progress: 0,
        status: 'Enrolled',
        enrolledAt: dayjs(),
      }}
    >
      <Form.Item
        name="studentId"
        label="Student"
        rules={[{ required: true, message: 'Please select a student!' }]}
      >
        <Select
          placeholder="Select a student"
          showSearch
          optionFilterProp="children"
          filterOption={(input, option) =>
            option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
          }
        >
          {students.map((student) => (
            <Option key={student.id} value={student.id}>
              {student.name} ({student.email})
            </Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        name="courseId"
        label="Course"
        rules={[{ required: true, message: 'Please select a course!' }]}
      >
        <Select
          placeholder="Select a course"
          showSearch
          optionFilterProp="children"
          filterOption={(input, option) =>
            option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
          }
        >
          {courses.map((course) => (
            <Option key={course.id} value={course.id}>
              {course.title} - {course.instructor}
            </Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        name="enrolledAt"
        label="Enrollment Date"
        rules={[{ required: true, message: 'Please select enrollment date!' }]}
      >
        <DatePicker
          style={{ width: '100%' }}
          placeholder="Select enrollment date"
          format="YYYY-MM-DD"
        />
      </Form.Item>

      <Form.Item
        name="progress"
        label="Progress (%)"
      >
        <Slider
          marks={progressMarks}
          step={5}
          tooltip={{
            formatter: (value) => `${value}%`,
          }}
          trackStyle={{ backgroundColor: getProgressColor(form.getFieldValue('progress') || 0) }}
          handleStyle={{ borderColor: getProgressColor(form.getFieldValue('progress') || 0) }}
        />
      </Form.Item>

      <Form.Item
        name="status"
        label="Status"
        rules={[{ required: true, message: 'Please select status!' }]}
      >
        <Select placeholder="Select enrollment status">
          {statusOptions.map((option) => (
            <Option key={option.value} value={option.value}>
              <Space>
                <span style={{ color: option.color }}>●</span>
                {option.label}
              </Space>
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
          {enrollment ? 'Update Enrollment' : 'Add Enrollment'}
        </Button>
      </Form.Item>
    </Form>
  );
}

export default EnrollmentForm;