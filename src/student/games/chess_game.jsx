import React, { useState, useEffect } from "react";

import Navbar from "../../layouts/navbar.jsx";
import Sidebar from "../../layouts/sidebar.jsx";
import "../../styles/dashboard.css";

const ChessGame = () => {
    const [subjects, setSubjects] = useState([]);

    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        // Check if the current time falls outside the allowed range
        const checkTime = () => {
            const now = new Date();
            const hours = now.getHours();
            const minutes = now.getMinutes();


            // Define time ranges in 24-hour format
            const isMorning = (hours >= 5 && hours < 7);
            const isAfternoon = (hours === 15 || hours === 16 || (hours === 17 && minutes === 0));
            const isEvening = (hours === 18 || (hours === 19 && minutes < 60) || hours === 20);


            // Show modal if not within the allowed time ranges
            if (!(isMorning || isAfternoon || isEvening)) {
                setShowModal(true);
            } else {
                setShowModal(false);
            }
        };

        checkTime();
    }, []); // Run on initial load





    const handleClose = () => {
        setShowModal(false);
    };


    useEffect(() => {
        const fetchStudentSubjects = async () => {
            try {
                // Retrieve data from localStorage
                const student_board_id = localStorage.getItem("student_board_id");
                const student_grade_id = localStorage.getItem("student_grade_id");

                if (!student_board_id || !student_grade_id) {
                    console.error("Board ID or Grade ID not found in localStorage");
                    return;
                }

                // Prepare the payload
                const studentData = {
                    boardId: student_board_id,
                    gradeId: student_grade_id,
                };

                // Call the API
                const response = await get_Student_subject_list_api(studentData);

                // Handle response
                if (response.status === 201) {
                    setSubjects(response.data.data); // Store the subjects in state

                } else if (response.status === 400) {
                    console.error("Bad Request: Check the sent data.");
                } else if (response.status === 500) {
                    console.error("Server Error: Try again later.");
                } else {
                    console.error("Unexpected status:", response.status);
                }
            } catch (error) {
                console.error("Error fetching student subjects:", error);
            }
        };

        // Trigger API call on component mount
        fetchStudentSubjects();
    }, []);


    const [isToggled, setIsToggled] = React.useState(false);
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };
    const initialBoard = [
        ["r", "n", "b", "q", "k", "b", "n", "r"],
        ["p", "p", "p", "p", "p", "p", "p", "p"],
        ["", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", ""],
        ["P", "P", "P", "P", "P", "P", "P", "P"],
        ["R", "N", "B", "Q", "K", "B", "N", "R"],
    ];

    const [board, setBoard] = useState(initialBoard);
    const [selectedPiece, setSelectedPiece] = useState(null);
    const [turn, setTurn] = useState("White"); // Current player's turn
    const [coinResult, setCoinResult] = useState(null); // Coin flip result
    const [isFlipping, setIsFlipping] = useState(false); // Controls coin animation

    // Function to handle the coin flip
    const flipCoin = () => {
        setIsFlipping(true);
        setTimeout(() => {
            const result = Math.random() < 0.5 ? "White" : "Black";
            setCoinResult(result);
            setTurn(result);
            setIsFlipping(false);
        }, 2000); // Simulate coin flip duration
    };

    const handleSquareClick = (row, col) => {
        if (!coinResult) {
            return;
        }

        const currentPlayerPiece =
            turn === "White"
                ? (piece) => piece === piece.toUpperCase()
                : (piece) => piece === piece.toLowerCase();

        if (selectedPiece) {
            const newBoard = [...board];
            newBoard[selectedPiece.row][selectedPiece.col] = ""; // Clear the old square
            newBoard[row][col] = selectedPiece.piece; // Move the piece to the new square
            setBoard(newBoard);
            setSelectedPiece(null); // Deselect the piece
            setTurn(turn === "White" ? "Black" : "White"); // Switch turn
        } else if (board[row][col] !== "" && currentPlayerPiece(board[row][col])) {
            // Select the piece if it's the current player's piece
            setSelectedPiece({ row, col, piece: board[row][col] });
        }
    };

    const renderSquare = (row, col) => {
        const isWhite = (row + col) % 2 === 0;
        const piece = board[row][col];
        return (
            <div
                key={`${row}-${col}`}
                className={`square ${isWhite ? "white" : "black"} ${selectedPiece &&
                    selectedPiece.row === row &&
                    selectedPiece.col === col
                    ? "selected"
                    : ""
                    }`}
                onClick={() => handleSquareClick(row, col)}
            >
                {piece && <span className={`piece ${piece.toUpperCase() === piece ? "white-piece" : "black-piece"}`}>{piece}</span>}
            </div>
        );
    };

    return (
        <>
            <style>
                {`
        
          .chess-board {
            display: grid;
            grid-template-columns: repeat(8, 50px);
            grid-template-rows: repeat(8, 50px);
            border: 2px solid #333;
            margin: 20px auto;
            width: 400px;
            height: 400px;
          }

          .square {
            width: 50px;
            height: 50px;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 24px;
            font-weight: bold;
            cursor: pointer;
          }

          /* White and Black Square Colors */
          .square.white {
            background-color: #efefef;
          }

          .square.black {
            background-color:rgb(21, 0, 104); 
          }

          .square.selected {
            outline: 2px solid #170645;
          }

          .piece {
            user-select: none;
          }

          /* Color of the Pieces */
          .white-piece {
            color:rgb(255, 187, 0);
          }

          .black-piece {
            color: black;
          }

          .controls {
            text-align: center;
            margin: 20px 0;
          }

          .coin-flip {
            font-size: 24px;
            font-weight: bold;
            margin: 10px auto;
            color: ${isFlipping ? "orange" : "black"};
            animation: ${isFlipping ? "flipText 2s infinite" : "none"};
          }

          @keyframes flipText {
            0% {
              transform: rotateY(0deg);
            }
            50% {
              transform: rotateY(180deg);
            }
            100% {
              transform: rotateY(360deg);
            }
          }

          .coin-result {
            font-size: 18px;
            font-weight: bold;
            margin-top: 10px;
          }

          .turn-indicator {
            font-size: 18px;
            margin-top: 10px;
          }
        `}
            </style>
            <div className="dashboard">
                <Navbar toggleSidebar={toggleSidebar} />

                <div id="wrapper" className={isToggled ? "toggled" : ""}>
                    <Sidebar isToggled={isToggled} />
                    <div id="page-content-wrapper">
                        <div className="container-fluid">
                            <div className="controls">
                                <div className="coin-flip">
                                    {isFlipping ? "Flipping..." : coinResult ? `${coinResult}` : "Ready"}
                                </div>
                                <button onClick={flipCoin} disabled={isFlipping} style={{ backgroundColor: '#170645', color: '#fff', fontSize: '14px', padding: '7px 20px', border: 'none', borderRadius: '10px' }}>
                                    Flip Coin
                                </button>
                                {coinResult && (
                                    <div className="coin-result">Coin Result: {coinResult} goes first!</div>
                                )}
                                <div className="turn-indicator">Current Turn: {turn}</div>
                            </div>
                            <div className="chess-board">
                                {board.map((row, rowIndex) =>
                                    row.map((_, colIndex) => renderSquare(rowIndex, colIndex))
                                )}
                            </div>
                        </div>
                        {/* <a href="chatbot.html" class="chatbot-icon" title="Chat with us!">🤖

                    </a>
                    <button class="live-support-btn" onclick="window.location.href='live-support.html'">
                     
                        <i class="fas fa-headset"></i>
                    </button> */}
                        {/* <label for="chatbotToggle" class="chatbot-icon" title="Chat with us!">🤖</label>

                        <input type="checkbox" id="chatbotToggle" class="chatbot-checkbox" />

                        <div class="chatbot-interface">
                            <div class="chatbot-header">
                                <span className="fw-semibold">Chatbot</span>
                                <label for="chatbotToggle" class="close-chat">✖</label>
                            </div>
                            <div class="chatbot-body">
                                <div class="chatbot-message bot-message small">Hi! How may I help you?</div>
                                <div class="chatbot-message my-message small">yes!</div>
                            </div>
                            <div class="chatbot-footer">
                                <input type="text" class="chatbot-input" placeholder="Type your message here..." />
                                <button class="send-button">➤</button>
                            </div>
                        </div> */}
                    </div>
                </div>

            </div>
        </>
    );
};

export default ChessGame;
