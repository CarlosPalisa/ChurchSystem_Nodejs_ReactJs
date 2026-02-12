import Modal from "../../core/modal";

export default function SuccessModal({ open, message, onClose }) {
  return (
    <Modal open={open} onClose={onClose}>
      <h2 className="text-2xl font-semibold text-green-600 mb-2">
        Exito
      </h2>
      <p className="text-gray-700">{message}</p>
    </Modal>
  );
}
