import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  AlertTriangle, 
  Server, 
  XCircle,
  CheckCircle,
  Loader
} from 'lucide-react';

const AI_Loader = ({ responseStatus, onClose }) => {
    const [timeLeft, setTimeLeft] = useState(60);
    const [status, setStatus] = useState('loading'); // 'loading', 'timeout', 'server-busy', 'error', 'success'

    useEffect(() => {
        // Handle prop changes from parent component
        if (responseStatus >= 200 && responseStatus < 300) {
            setStatus('success');
            return;
        } else if (responseStatus >= 400 && responseStatus < 500) {
            setStatus('error');
            return;
        } else if (responseStatus === 503) {
            setStatus('server-busy');
            return;
        }

        // Normal countdown behavior
        if (status === 'loading' && timeLeft > 0) {
            const timer = setTimeout(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft <= 0) {
            setStatus('timeout');
        }
    }, [timeLeft, responseStatus, status]);

    const handleClose = () => {
        if (onClose) onClose();
        window.close(); // Fallback if no onClose provided
    };

    return (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" 
             style={{ backgroundColor: 'rgba(248, 249, 250, 0.98)', backdropFilter: 'blur(8px)', zIndex: 9999 }}>
            
            <div className="card border-0 shadow-sm" style={{ maxWidth: '450px', width: '90%' }}>
                
                {/* Loading State */}
                {status === 'loading' && (
                    <div className="card-body text-center py-5">
                        <div className="mb-4">
                            <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                        
                        <h3 className="fw-light text-dark mb-4">Validating Your Answers</h3>
                        
                        <div className="progress mb-4" style={{ height: '4px' }}>
                            <div 
                                className="progress-bar bg-primary" 
                                style={{ width: `${(timeLeft/30)*100}%` }}
                            ></div>
                        </div>
                        
                        <p className="text-muted small mb-4">
                            Time remaining: <span className="fw-medium text-dark">{timeLeft} seconds</span>
                        </p>
                        
                        <div className="d-flex align-items-center justify-content-center text-muted small">
                            <AlertTriangle size={16} className="me-2" />
                            <span>Please wait while we validate your responses</span>
                        </div>
                    </div>
                )}

                {/* Timeout State */}
                {status === 'timeout' && (
                    <div className="card-body text-center py-5">
                        <div className="mb-4">
                            <Clock size={48} className="text-warning" />
                        </div>
                        
                        <h3 className="fw-light text-dark mb-3">Processing Your Submission</h3>
                        
                        <p className="text-muted mb-4">
                            This is taking longer than expected. Please dont't close the screen. Hold On.
                        </p>
                        
                        <div className="d-flex align-items-center justify-content-center text-muted small mb-4">
                            <AlertTriangle size={16} className="me-2" />
                            <span>Your responses are being securely processed</span>
                        </div>
                        
                        <button 
                            className="btn btn-outline-warning btn-sm px-4"
                            onClick={handleClose}
                        >
                            Close Window
                        </button>
                    </div>
                )}

                {/* Server Busy State */}
                {status === 'server-busy' && (
                    <div className="card-body text-center py-5">
                        <div className="mb-4">
                            <Server size={48} className="text-danger" />
                        </div>
                        
                        <h3 className="fw-light text-dark mb-3">Server Busy</h3>
                        
                        <p className="text-muted mb-4">
                            Due to high demand, your results will be available within 30 minutes.
                        </p>
                        
                        <div className="d-flex align-items-center justify-content-center text-muted small mb-4">
                            <AlertTriangle size={16} className="me-2" />
                            <span>Check your "Recent Activity" section later</span>
                        </div>
                        
                        <button 
                            className="btn btn-outline-danger btn-sm px-4"
                            onClick={handleClose}
                        >
                            Close Window
                        </button>
                    </div>
                )}

                {/* Error State */}
                {status === 'error' && (
                    <div className="card-body text-center py-5">
                        <div className="mb-4">
                            <XCircle size={48} className="text-danger" />
                        </div>
                        
                        <h3 className="fw-light text-dark mb-3">
                            {responseStatus === 400 ? "Invalid Submission" : "Validation Error"}
                        </h3>
                        
                        <p className="text-muted mb-4">
                            {responseStatus === 400 
                                ? "We detected issues with your submission."
                                : "An error occurred during validation."}
                        </p>
                        
                        <div className="d-flex align-items-center justify-content-center text-muted small mb-4">
                            <AlertTriangle size={16} className="me-2" />
                            <span>Please try submitting again</span>
                        </div>
                        
                        <button 
                            className="btn btn-outline-danger btn-sm px-4"
                            onClick={handleClose}
                        >
                            Close Window
                        </button>
                    </div>
                )}

                {/* Success State */}
                {status === 'success' && (
                    <div className="card-body text-center py-5">
                        <div className="mb-4">
                            <CheckCircle size={48} className="text-success" />
                        </div>
                        
                        <h3 className="fw-light text-dark mb-3">Validation Complete</h3>
                        
                        <p className="text-muted mb-4">
                            Your answers have been successfully validated.
                        </p>
                        
                        <div className="d-flex align-items-center justify-content-center text-muted small mb-4">
                            <CheckCircle size={16} className="me-2" />
                            <span>You can now view your results</span>
                        </div>
                        
                        <button 
                            className="btn btn-primary btn-sm px-4"
                            onClick={handleClose}
                        >
                            View Results
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AI_Loader;