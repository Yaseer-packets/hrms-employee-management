import { X, Mail, Phone, Building, Briefcase, Calendar, DollarSign, User } from 'lucide-react';
import type { Employee } from '../types/employee';

interface EmployeeDetailsProps {
  employee: Employee;
  onClose: () => void;
  onEdit: () => void;
}

export default function EmployeeDetails({ employee, onClose, onEdit }: EmployeeDetailsProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatSalary = (salary: number | null) => {
    if (!salary) return '—';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(salary);
  };

  const DetailRow = ({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) => (
    <div className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0">
      <Icon className="w-5 h-5 text-gray-400" />
      <div className="flex-1">
        <p className="text-xs uppercase tracking-wide text-gray-500 mb-0.5">{label}</p>
        <p className="text-sm text-gray-900">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Employee Details</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <User className="w-8 h-8 text-gray-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900">
                {employee.first_name} {employee.last_name}
              </h3>
              <p className="text-gray-600 text-sm mt-1">{employee.position}</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                  {employee.employee_id}
                </span>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    employee.status === 'active'
                      ? 'bg-green-50 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {employee.status}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-0.5">
            <DetailRow icon={Mail} label="Email" value={employee.email} />
            <DetailRow icon={Phone} label="Phone" value={employee.phone || '—'} />
            <DetailRow icon={Building} label="Department" value={employee.department} />
            <DetailRow icon={Briefcase} label="Position" value={employee.position} />
            <DetailRow icon={Calendar} label="Joined" value={formatDate(employee.date_of_joining)} />
            <DetailRow icon={DollarSign} label="Salary" value={formatSalary(employee.salary)} />
          </div>

          <div className="pt-4 border-t border-gray-200 space-y-2 text-xs text-gray-500">
            <div className="flex justify-between">
              <span>Created</span>
              <span>{formatDate(employee.created_at)}</span>
            </div>
            <div className="flex justify-between">
              <span>Last Updated</span>
              <span>{formatDate(employee.updated_at)}</span>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 border border-gray-200 rounded-lg transition-colors"
            >
              Close
            </button>
            <button
              onClick={onEdit}
              className="flex-1 px-4 py-2 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
