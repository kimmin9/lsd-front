const Alert = ({ message, type = 'danger', className = '' }) => {
  if (!message) return null;

  return (
    <div className={`alert alert-${type} ${className}`} role="alert">
      {message}
    </div>
  );
};

export default Alert;