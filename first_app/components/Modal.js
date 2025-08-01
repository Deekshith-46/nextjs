'use client';
import { useRouter } from "next/navigation";

const Modal = ({ children }) => {
  const router = useRouter();

  const closeModal = () => {
    router.back(); // navigate back to close modal
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60"
      onClick={closeModal}
    >
      <div
        className="bg-white p-6 rounded-md shadow-md max-w-md w-full"
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;
