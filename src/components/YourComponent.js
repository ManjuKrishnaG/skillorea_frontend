import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';

const YourComponent = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <div>
      {/* ...existing code... */}
      <Button variant="primary" onClick={handleShow}>
        Log Out
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Log Out</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to log out?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => {
            // Add your logout logic here
            handleClose();
          }}>
            Log Out
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default YourComponent;
