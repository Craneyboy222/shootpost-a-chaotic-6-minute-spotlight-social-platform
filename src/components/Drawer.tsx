import React from 'react';
import { Transition } from '@headlessui/react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
  return (
    <Transition show={isOpen}>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={onClose}></div>
      <div className="fixed inset-y-0 right-0 bg-white w-64 shadow-lg z-50 p-4 overflow-auto">
        <button
          className="text-gray-600 hover:text-gray-900"
          aria-label="Close drawer"
          onClick={onClose}
        >
          ✕
        </button>
        {children}
      </div>
    </Transition>
  );
};

export default Drawer;