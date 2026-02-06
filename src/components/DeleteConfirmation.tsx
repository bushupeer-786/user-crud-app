import React from 'react';
import type { User } from '../schemas/userSchema';
import { Button } from './common/Button';

interface DeleteConfirmationProps {
  user: User;
  onConfirm: () => void;
  onCancel: () => void;
  isDeleting: boolean;
}

export const DeleteConfirmation: React.FC<DeleteConfirmationProps> = ({
  user,
  onConfirm,
  onCancel,
  isDeleting,
}) => {
  return (
    <div className="space-y-4">
      <p className="text-gray-600">
        Are you sure you want to delete{' '}
        <span className="font-semibold text-gray-900">
          {user.firstName} {user.lastName}
        </span>
        ? This action cannot be undone.
      </p>
      
      <div className="flex gap-3 pt-4">
        <Button
          variant="danger"
          onClick={onConfirm}
          disabled={isDeleting}
          className="flex-1"
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </Button>
        <Button
          variant="secondary"
          onClick={onCancel}
          disabled={isDeleting}
        >
          Cancel
        </Button>
      </div>
    </div>
  );
};
