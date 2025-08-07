import React from 'react';

interface ApplicantDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  applicant: {
    name: string;
    email: string;
    phone: string;
    resumeUrl?: string;
  } | null;
}

const ApplicantDetailsModal: React.FC<ApplicantDetailsModalProps> = ({ isOpen, onClose, applicant }) => {
  if (!isOpen || !applicant) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-600 hover:text-gray-900"
          aria-label="Close modal"
        >
          &times;
        </button>
        <h2 className="text-xl font-bold mb-4">Applicant Details</h2>
        <p><strong>Name:</strong> {applicant.name}</p>
        <p><strong>Email:</strong> {applicant.email}</p>
        <p><strong>Phone:</strong> {applicant.phone}</p>
        {applicant.resumeUrl && (
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Resume Preview:</h3>
            <iframe
              src={applicant.resumeUrl}
              title="Resume Preview"
              className="w-full h-64 border"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicantDetailsModal;
