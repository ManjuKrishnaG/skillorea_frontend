import React from "react";

const SubmitModal = ({ show, onCancel, onFinalSubmit, onCheckAndSubmit, answers, total }) => {
  const attended = answers?.filter(a => a !== undefined).length || 0;
  const remaining = total - attended;
  const allAttended = remaining === 0;

  if (!show) return null; // don’t render anything if modal not visible

  return (
    <>
      {/* Backdrop */}
      <div className="modal-backdrop fade show"></div>

      {/* Modal */}
      <div
        className="modal show d-block"
        tabIndex="-1"
        role="dialog"
        style={{ zIndex: 1055 }} // ensure above backdrop
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-body text-center">
              <h5 className="mb-4">Submit Test?</h5>
              <p>
                Questions Answered: <strong>{attended}/{total}</strong>
              </p>
              <p>
                Questions Remaining: <strong>{remaining}</strong>
              </p>

              {!allAttended && (
                <div className="alert alert-warning">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  You have unanswered questions!
                </div>
              )}
            </div>
            <div className="modal-footer justify-content-center">
              {allAttended ? (
                <button className="btn btn-success" onClick={onFinalSubmit}>
                  Submit Test
                </button>
              ) : (
                <button className="btn btn-warning" onClick={onCheckAndSubmit}>
                  Check & Submit
                </button>
              )}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onFinalSubmit}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SubmitModal;
