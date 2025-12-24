import { Modal, Button } from "react-bootstrap";
import AudioInstructionsComponent from "../../student/test_screen/instructionsTest";
import { useEffect, useState } from "react";
import { test_instructions } from "../../api_services/apiService";
import { useAuth } from "../../hooks/AuthContext";
import { toastError } from "../../utils/toastUtils";


const TestPeview = ({ seriesName, showModal, setShowModal, agree, setAgree, loading, setLoading, fetchQuestions,isValidTest, chapterName , isValidTestError, numberOfQuestions, durationTime}) => {


  // Static Content

 
  const getFormattedDateTime = () => {
  const now = new Date();

  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const year = now.getFullYear();

  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');

  return `${day}/${month}/${year} ${hours}:${minutes}`;
};

const { user } = useAuth()


const [instructions, setInstructions] = useState([])

   useEffect(() => {
    
     const instructionData = async () => {
        const datas = {
       instructionName : seriesName
     }
       const response = await test_instructions(datas);
       const data = response?.data?.content || [];
       setInstructions(data);
 
     
     };
 
     instructionData();
   }, []);

    
    return (
        <>
            <Modal
                show={showModal}
                keyboard={false}
                onHide={() => setShowModal(false)}
                size="lg"
                backdrop="static"
                centered
                contentClassName="bg-white px-3 py-2 rounded-4"
            >
                <Modal.Body>
                    <div className="mb-2 d-flex justify-content-between">
                        <h5 className="fw-bold">Test details</h5>
                        <div className="">
                            {/* <button
                            className="btn-close"
                            onClick={() => setShowModal(false)}
                            aria-label="Close"
                          ></button> */}
                        </div>
                    </div>
                    <div>
                        {" "}
                        <p className="mb-2 small fw-semibold">
                            <span className="fw-semibold text-muted"></span>
                            Chapter Name : {chapterName}
                        </p>
                    </div>
                    <div className="mt-3 info-card text-white d-flex justify-content-between rounded-4 px-4 py-3 mb-4">
                        <div>
                            <p className="mb-1 small">Start Date & Time</p>
                            {/* <strong>{formattedStartDate(testDetails?.startDate)} , {testDetails?.startTime}</strong> */}
                            <strong>{getFormattedDateTime()}</strong> 

                        </div>
                        <div>
                            <p className="mb-1 small">Duration</p>
                            <strong>{durationTime} mins</strong>
                            {/* <strong>30 mins</strong> */}

                        </div>
                        
                        <div>
                            <p className="mb-1 small">No.of Questions</p>
                            {/* <strong>{testDetails?.numberOfQuestions}</strong> */}
                            <strong>{numberOfQuestions}</strong>

                        </div>
                    </div>

                    <div className="row mb-3">
                        <div className="col-5">
                            <h6 className="fw-semibold mb-3">Question models:</h6>
                            <p className="mb-3 small text-muted">
                                1 Marks : <strong className="ms-3">{numberOfQuestions}</strong>
                            </p>
                            
                        </div>

                        <div className="col-7">
                            <div className="border border-warning shadow bg-light rounded-3 px-3 py-2">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="bg-warning-subtle p-2 rounded-circle">
                                        {/* <BsCoin size={24} color="#f0ad4e" /> */}
                                        <img
                                            src="/images/certificate/coin.png"
                                            alt=""
                                            style={{ width: "24px", height: "24px" }}
                                            className="mt-1"
                                        />
                                    </div>
                                    <div>
                                        <p className="mb-0 fw-semibold text-dark">
                                            You will get reward points for each mark
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <AudioInstructionsComponent instructions={instructions} name={seriesName} />


                    <div className="form-check mt-3">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            id="agreeCheck"
                            checked={agree}
                            onChange={() => {

                                setAgree(!agree)
                            }}
                        />
                        <label className="form-check-label small" htmlFor="agreeCheck">
                            I have read and understood the instructions.
                        </label>
                        <div className="text-danger d-flex justify-content-center">
                            {isValidTestError && (
                                <p className="fs-6 fw-semibold m-0">{isValidTestError}</p>
                            )}
                        </div>


                       
                        
                    </div>

                    <div className="text-center mt-4">
                        <button
                            className="btn"
                            disabled={!agree || loading || !isValidTest}
                             onClick={() => { 
                                            if(user?.instructions.find(inst => inst.name === seriesName)?.listened !== true){
                                                console.log("name", seriesName)
                                              toastError("Play all instructions before starting the test");
                                              return
                                            };
                                            fetchQuestions(); 
                                            setShowModal(false)
                                        }
                                    }
                            style={{
                                padding: "10px 50px",
                                backgroundColor: "#06103B",
                                color: "white",
                                border: "none",
                                borderRadius: "4px",
                                fontSize: "14px",
                                fontWeight: "500",
                                cursor: "pointer",
                            }}
                        >
                            {loading ? "Loading..." : "Start Test"}
                        </button>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    )
}

export default TestPeview