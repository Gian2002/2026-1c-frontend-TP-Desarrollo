import { useState } from 'react';

export default function useConfirmModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [context, setContext] = useState(null);

  const openModal = (modalContext = null) => {
    setContext(modalContext);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setContext(null);
  };

  return {
    isOpen,
    context,
    openModal,
    closeModal,
  };
}