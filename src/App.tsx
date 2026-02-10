import { useState } from 'react';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import EmployeeDetails from './components/EmployeeDetails';
import DeleteConfirmation from './components/DeleteConfirmation';
import { employeeService } from './services/employeeService';
import type { Employee } from './types/employee';

type ModalState =
  | { type: 'none' }
  | { type: 'add' }
  | { type: 'edit'; employee: Employee }
  | { type: 'view'; employee: Employee }
  | { type: 'delete'; employee: Employee };

function App() {
  const [modalState, setModalState] = useState<ModalState>({ type: 'none' });
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleDelete = async () => {
    if (modalState.type !== 'delete') return;

    setDeleteLoading(true);
    try {
      await employeeService.delete(modalState.employee.id);
      setModalState({ type: 'none' });
      handleSuccess();
    } catch (error) {
      console.error('Error deleting employee:', error);
      alert('Failed to delete employee');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleEditFromDetails = () => {
    if (modalState.type === 'view') {
      setModalState({ type: 'edit', employee: modalState.employee });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <EmployeeList
          onAddEmployee={() => setModalState({ type: 'add' })}
          onEditEmployee={(employee) => setModalState({ type: 'edit', employee })}
          onViewEmployee={(employee) => setModalState({ type: 'view', employee })}
          onDeleteEmployee={(employee) => setModalState({ type: 'delete', employee })}
          refreshTrigger={refreshTrigger}
        />
      </div>

      {(modalState.type === 'add' || modalState.type === 'edit') && (
        <EmployeeForm
          employee={modalState.type === 'edit' ? modalState.employee : null}
          onClose={() => setModalState({ type: 'none' })}
          onSuccess={handleSuccess}
        />
      )}

      {modalState.type === 'view' && (
        <EmployeeDetails
          employee={modalState.employee}
          onClose={() => setModalState({ type: 'none' })}
          onEdit={handleEditFromDetails}
        />
      )}

      {modalState.type === 'delete' && (
        <DeleteConfirmation
          employee={modalState.employee}
          onConfirm={handleDelete}
          onCancel={() => setModalState({ type: 'none' })}
          loading={deleteLoading}
        />
      )}
    </div>
  );
}

export default App;
