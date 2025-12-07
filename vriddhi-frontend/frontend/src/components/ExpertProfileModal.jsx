import React from 'react';
import Modal from './Modal';
import Button from './Button';

const ExpertProfileModal = ({ expert, isOpen, onClose }) => {
  if (!expert) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="w-96">
        <img src={expert.photo} alt={expert.name} className="w-32 h-32 rounded-full mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-center">{expert.name}</h2>
        <p className="text-gray-600 text-center mb-4">{expert.category}</p>
        <p className="text-sm text-gray-700 mb-4">{expert.description}</p>
        <div className="text-sm">
          <p><strong>Experience:</strong> {expert.experience} years</p>
          <p><strong>Languages:</strong> {expert.languages.join(', ')}</p>
        </div>
        <div className="mt-6 text-center">
          <Button>Start Chat</Button>
        </div>
      </div>
    </Modal>
  );
};

export default ExpertProfileModal;
