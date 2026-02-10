import { AlertCircle } from 'lucide-react';
import type { Employee } from '../types/employee';

interface DeleteConfirmationProps {
  employee: Employee;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

export default function DeleteConfirmation({
  employee,
  onConfirm,
  onCancel,
  loading,
}: DeleteConfirmationProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center justify-center w-12 h-12 bg-red-50 rounded-lg mx-auto mb-4">
            <AlertCircle className="w-6 h-6 text-red-600" />
          </div>

          <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">Delete Employee?</h3>

          <p className="text-gray-600 text-center text-sm mb-6">
            You are about to delete <span className="font-medium">{employee.first_name} {employee.last_name}</span>. This cannot be undone.
          </p>

          <div className="bg-gray-50 rounded-lg p-3 mb-6 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">ID:</span>
              <span className="text-gray-900 font-medium">{employee.employee_id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Department:</span>
              <span className="text-gray-900 font-medium">{employee.department}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onCancel}
              disabled={loading}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className="flex-1 px-4 py-2 text-sm font-medium bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:bg-red-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
