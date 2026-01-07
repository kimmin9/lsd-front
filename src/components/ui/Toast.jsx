import { useEffect } from 'react';

const Toast = ({ show, title, message, duration = 3000, onClose }) => {
  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [show, duration, onClose]);

  if (!show) return null;

  return (
    <div className="toast-container position-fixed top-0 end-0 p-3">
      <div className="toast show">
        <div className="toast-header">
          <strong className="me-auto">{title}</strong>
          <button className="btn-close" onClick={onClose} />
        </div>
        <div className="toast-body">{message}</div>
      </div>
    </div>
  );
};

export default Toast;
