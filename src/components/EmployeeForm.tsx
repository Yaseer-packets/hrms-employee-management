import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Employee, EmployeeFormData } from '../types/employee';
import { DEPARTMENTS, STATUS_OPTIONS } from '../types/employee';
import { employeeService } from '../services/employeeService';

interface EmployeeFormProps {
  employee?: Employee | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function EmployeeForm({ employee, onClose, onSuccess }: EmployeeFormProps) {
  const [formData, setFormData] = useState<EmployeeFormData>({
    employee_id: '',
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    department: DEPARTMENTS[0],
    position: '',
    date_of_joining: new Date().toISOString().split('T')[0],
    salary: '',
    status: 'active',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof EmployeeFormData, string>>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (employee) {
      setFormData({
        employee_id: employee.employee_id,
        first_name: employee.first_name,
        last_name: employee.last_name,
        email: employee.email,
        phone: employee.phone || '',
        department: employee.department,
        position: employee.position,
        date_of_joining: employee.date_of_joining,
        salary: employee.salary?.toString() || '',
        status: employee.status as 'active' | 'inactive',
      });
    }
  }, [employee]);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof EmployeeFormData, string>> = {};

    if (!formData.employee_id.trim()) {
      newErrors.employee_id = 'Required';
    }

    if (!formData.first_name.trim()) {
      newErrors.first_name = 'Required';
    }

    if (!formData.last_name.trim()) {
      newErrors.last_name = 'Required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email';
    }

    if (formData.phone && !/^\+?[\d\s\-()]+$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone';
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Required';
    }

    if (!formData.position.trim()) {
      newErrors.position = 'Required';
    }

    if (!formData.date_of_joining) {
      newErrors.date_of_joining = 'Required';
    }

    if (formData.salary && (isNaN(Number(formData.salary)) || Number(formData.salary) < 0)) {
      newErrors.salary = 'Invalid amount';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const employeeData = {
        employee_id: formData.employee_id,
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        phone: formData.phone || null,
        department: formData.department,
        position: formData.position,
        date_of_joining: formData.date_of_joining,
        salary: formData.salary ? Number(formData.salary) : null,
        status: formData.status,
      };

      if (employee) {
        await employeeService.update(employee.id, employeeData);
      } else {
        await employeeService.create(employeeData);
      }

      onSuccess();
      onClose();
    } catch (error: unknown) {
      const err = error as { message?: string };
      if (err.message?.includes('duplicate key')) {
        if (err.message.includes('email')) {
          setErrors({ email: 'Email already in use' });
        } else if (err.message.includes('employee_id')) {
          setErrors({ employee_id: 'ID already in use' });
        }
      } else {
        alert('An error occurred while saving');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof EmployeeFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const FormField = ({
    label,
    field,
    type = 'text',
    placeholder,
    required = false
  }: {
    label: string;
    field: keyof EmployeeFormData;
    type?: string;
    placeholder?: string;
    required?: boolean;
  }) => (
    <div>
      <label htmlFor={field} className="block text-sm font-medium text-gray-900 mb-1.5">
        {label} {required && <span className="text-gray-400">*</span>}
      </label>
      <input
        type={type}
        id={field}
        value={formData[field]}
        onChange={(e) => handleChange(field, e.target.value)}
        disabled={employee && field === 'employee_id'}
        className={`w-full px-3 py-2 border rounded-lg text-sm outline-none transition-colors ${
          errors[field]
            ? 'border-red-300 focus:ring-1 focus:ring-red-500'
            : 'border-gray-200 focus:ring-1 focus:ring-gray-400 focus:border-gray-300'
        } ${employee && field === 'employee_id' ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'}`}
        placeholder={placeholder}
      />
      {errors[field] && <p className="mt-1 text-xs text-red-600">{errors[field]}</p>}
    </div>
  );

  const SelectField = ({
    label,
    field,
    options,
    required = false
  }: {
    label: string;
    field: keyof EmployeeFormData;
    options: Array<{ value: string; label: string }>;
    required?: boolean;
  }) => (
    <div>
      <label htmlFor={field} className="block text-sm font-medium text-gray-900 mb-1.5">
        {label} {required && <span className="text-gray-400">*</span>}
      </label>
      <select
        id={field}
        value={formData[field]}
        onChange={(e) => handleChange(field, e.target.value)}
        className={`w-full px-3 py-2 border rounded-lg text-sm outline-none appearance-none bg-white cursor-pointer transition-colors ${
          errors[field]
            ? 'border-red-300 focus:ring-1 focus:ring-red-500'
            : 'border-gray-200 focus:ring-1 focus:ring-gray-400 focus:border-gray-300'
        }`}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {errors[field] && <p className="mt-1 text-xs text-red-600">{errors[field]}</p>}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            {employee ? 'Edit Employee' : 'Add Employee'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField label="Employee ID" field="employee_id" required placeholder="EMP001" />
            <FormField label="Email" field="email" type="email" required placeholder="john@example.com" />
            <FormField label="First Name" field="first_name" required placeholder="John" />
            <FormField label="Last Name" field="last_name" required placeholder="Doe" />
            <FormField label="Phone" field="phone" type="tel" placeholder="+1 234 567 8900" />
            <SelectField
              label="Department"
              field="department"
              required
              options={DEPARTMENTS.map(d => ({ value: d, label: d }))}
            />
            <FormField label="Position" field="position" required placeholder="Software Engineer" />
            <FormField label="Date of Joining" field="date_of_joining" type="date" required />
            <FormField label="Salary" field="salary" type="number" placeholder="50000" />
            <SelectField
              label="Status"
              field="status"
              required
              options={STATUS_OPTIONS}
            />
          </div>

          <div className="flex gap-3 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 border border-gray-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving...' : employee ? 'Update' : 'Add Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
