import { Modal, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function EnrollConfirmModal({ showEnrollModal, setShowEnrollModal, courseId }) {
  const navigate = useNavigate();

  const handleAccept = () => {
    setShowEnrollModal(false);
    // here you can call your enroll API if needed
    navigate(`/skills/preview/read/modal/${courseId}`);

  };

  const handleDecline = () => {
    setShowEnrollModal(false);
  };

  return (
    <Modal show={showEnrollModal} onHide={handleDecline} centered>
      <Modal.Header closeButton>
        <Modal.Title>Confirm Enrollment</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        If you enroll in this course, you must complete it before navigating
        to another course. Without completing this course, you cannot move to
        any other course.
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleDecline}>
          Decline
        </Button>
        <Button variant="primary" onClick={handleAccept}>
          Accept
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
