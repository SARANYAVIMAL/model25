import React, { useState } from 'react';

const ModalComponent = () => {
  // Initialize state isModalOpen to false
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div style={{ padding: '20px' }}>
      {/* Button to open the dialog */}
      <button onClick={() => setIsModalOpen(true)}>
        Open Dialog
      </button>

      {/* Conditional rendering using the && operator */}
      {isModalOpen && (
        <div className="modal-overlay" style={modalStyles}>
          <div className="modal-content" style={contentStyles}>
            <h3>Dialog Title</h3>
            <p>This is the content of the dialog.</p>
            
            {/* Button to close the dialog */}
            <button onClick={() => setIsModalOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Basic inline styles for visibility
const modalStyles = {
  position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
  backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center'
};
const contentStyles = { background: 'white', padding: '20px', borderRadius: '8px' };

export default ModalComponent;