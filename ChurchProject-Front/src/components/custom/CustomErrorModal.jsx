import Modal from "../../core/modal";

export default function ErrorModal({ open, message, onClose }) {
  return (
    <Modal open={open} onClose={onClose}>
      <h2 className="text-2xl font-semibold text-red-600 mb-2">
        Error
      </h2>
      <p className="text-gray-700">{message}</p>
    </Modal>
  );
}


