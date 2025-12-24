import React, { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Trash2,
  MoreHorizontal,
  MessageSquareMore,
} from "lucide-react";
import "../styles/dashboard.css";
import { Link } from "react-router-dom";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { ai_get_subjects, rea_chat_delete_all, rea_chat_history, rea_chat_session_delete } from "../redux/student/ai_support_slice";
import { useAuth } from "../hooks/AuthContext";


const Rea_Ai_Sidebar = ({ isToggled, loading, data, setSessionId, selectedSubject, newOutputLanguage, setNewOutputLanguage, newOutputSubject, setNewOutputSubject }) => {
  const [activeIndex, setActiveIndex] = useState("");
  console.log("Conversation CHats", data)
  const handleConversationClick = (index) => {
    setActiveIndex(index);
  };
  const dispatch = useDispatch()
  const { user } = useAuth()

  const { subjectsLoading, subjects, subjectsError } = useSelector((state) => state.aiSupport)
  useEffect(() => {
    if (!user) return
    const formattedGradeName = user?.student_grade_name.match(/\d+/)?.[0]
    const formData = new FormData()
    formData.append("board_name", user?.student_board_name)
    formData.append("grade_name", formattedGradeName)
    dispatch(ai_get_subjects(formData))
  }, [user])




  const styles = {
    sidebar: {
      // backgroundColor: "#f3f4f6",
      background: "linear-gradient(174deg,rgba(242, 243, 255, 1) 32%, rgba(241, 241, 240, 1) 75%)",
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      padding: "2px 16px",
    },
    headerButtons: {
      display: "flex",
      gap: "8px",
      marginBottom: "24px",
    },
    newChatButton: {
      flex: 1,
      backgroundColor: "#070759",
      color: "white",
      padding: "5px 16px",
      borderRadius: "5px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "14px",
      fontWeight: "500",
      border: "none",
      cursor: "pointer",
      transition: "background-color 0.2s",
    },
    searchButton: {
      backgroundColor: "#070759",
      color: "white",
      padding: "5px 10px",
      borderRadius: "30px",
      border: "none",
      cursor: "pointer",
      transition: "background-color 0.2s",
    },
    conversationsHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "16px",
    },
    conversationsTitle: {
      fontSize: "11px",
      textTransform: "uppercase",
      letterSpacing: "0.1em",
      color: "#6b7280",
      fontWeight: "500",
      margin: 0,
    },
    clearAllButton: {
      fontSize: "11px",
      color: "#070759",
      fontWeight: "500",
      border: "none",
      background: "none",
      cursor: "pointer",
      textDecoration: "none",
    },
    conversationList: {
      flex: 1,
      overflowY: "auto",
    },
    conversationContainer: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    },
    conversationItem: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "8px 12px",
      borderRadius: "8px",
      cursor: "pointer",
      transition: "background-color 0.2s, box-shadow 0.2s",
      position: "relative",
    },
    conversationItemActive: {
      backgroundColor: "white",
      boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
      border: "1px solid #e5e7eb",
    },
    conversationContent: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      flex: 1,
      minWidth: 0,
    },
    conversationText: {
      fontSize: "13px",
      color: "#374151",
      fontWeight: "500",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      maxWidth: "130px",
    },
    actionButtons: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    deleteButton: {
      padding: "4px",
      border: "none",
      background: "none",
      borderRadius: "4px",
      cursor: "pointer",
      transition: "background-color 0.2s, opacity 0.2s",
      opacity: 0,
    },
    deleteButtonVisible: {
      opacity: 1,
    },
    blueDot: {
      width: "8px",
      height: "8px",
      borderRadius: "50%",
      backgroundColor: "#3b82f6",
      flexShrink: 0,
    },
  };


  const handleDeleteSession = async (sessionId) => {
    const formData = new FormData()
    formData.append("sessionId", sessionId)
    dispatch(rea_chat_session_delete(formData))
  }


  const handleDelete = async () => {
    dispatch(rea_chat_delete_all())
  }



  return (
    <div id="sidebar-wrapper">
      <div style={styles.sidebar} >
        <Link
          to="/student/rea-ai-support/intro"
          className="text-decoration-none text-dark d-flex align-items-center small fw-semibold p-2 mb-2 rounded-3"
          style={{
            zIndex: 10,


          }}
        >
          <MdKeyboardArrowLeft size={20} className="me-1" />
          <span>Back to Rea AI</span>
        </Link>
        {/* Header Buttons */}
        <div style={styles.headerButtons}>
          <button style={styles.newChatButton} onClick={() => window.location.reload()}>
            <Plus size={16} />
            New chat
          </button>
          {/* <button style={styles.searchButton}>
            <Search size={16} />
          </button> */}
        </div>

        <label className="fw-semibold mb-1" style={{ fontSize: "13px" }}>
          Your Subject
        </label>
        <select
          className="form-select fw-semibold small text-muted mb-2"
          style={{ fontSize: "12px" }}
          onClick={(e) => setNewOutputSubject(e.target.value)}

        >
          <option>{selectedSubject}</option>
          {subjects && subjects.subjectName
            ?.filter((sub) => sub !== selectedSubject) // Remove duplicate
            .map((sub, idx) => (
              <option key={idx} className="fw-semibold small">
                {subjectsLoading ? "Loading..." : sub}
              </option>
            ))}



        </select>

        <label className="fw-semibold mb-1" style={{ fontSize: "13px" }}>
          Output Language
        </label>
        <select
          className="form-select fw-semibold small text-muted mb-2"
          style={{ fontSize: "12px" }}
          onClick={(e) => setNewOutputLanguage(e.target.value)}
        >
          <option>{newOutputLanguage}</option>
          <option>English</option>
          <option>Tamil</option>
          <option>Hindi</option>
          <option>Malayalam</option>
          <option>Telugu</option>
          <option>Kannada</option>
          <option>Bengali</option>
          <option>Marathi</option>
          <option>Punjabi</option>
          <option>Gujarati</option>
        </select>
        {/* Conversation Header */}
        <div className="mt-2" style={styles.conversationsHeader}>
          <h2 style={styles.conversationsTitle}>YOUR CONVERSATIONS</h2>
          <button
            onClick={handleDelete}
            style={styles.clearAllButton}
            onMouseOver={(e) => (e.target.style.color = "#3730a3")}
            onMouseOut={(e) => (e.target.style.color = "#070759")}
          >
            Clear All
          </button>
        </div>
        {/* Conversation List */}
        <div style={styles.conversationList}>
          <div style={styles.conversationContainer}>

            {data?.chats?.map((conversation, index) => (
              <div
                key={index}
                onClick={() => {
                  console.log("Session Id from component", conversation.sessionId)
                  setTimeout(() => {
                    setSessionId(conversation.sessionId);
                    handleConversationClick(index);
                  }, 50); // even 10ms is enough

                }
                }
                style={{
                  ...styles.conversationItem,
                  ...(index === activeIndex
                    ? styles.conversationItemActive
                    : {}),
                }}
                onMouseOver={(e) => {
                  if (index !== activeIndex) {
                    e.currentTarget.style.backgroundColor = "white";
                  }
                  const deleteBtn =
                    e.currentTarget.querySelector(".delete-btn");
                  if (deleteBtn && index !== activeIndex) {
                    deleteBtn.style.opacity = "1";
                  }
                }}
                onMouseOut={(e) => {
                  if (index !== activeIndex) {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }
                  const deleteBtn =
                    e.currentTarget.querySelector(".delete-btn");
                  if (deleteBtn && index !== activeIndex) {
                    deleteBtn.style.opacity = "0";
                  }
                }}
              >
                <div style={styles.conversationContent}>
                  <MessageSquareMore size={16} style={{ color: "#6b7280" }} />
                  <span
                    clsassName="text-truncate"
                    style={styles.conversationText}
                  >
                    {conversation.contextTitle}
                  </span>
                  <span
                    clsassName="text-truncate"
                    style={styles.conversationText}
                  >
                    {conversation.metadata?.date}
                  </span>
                </div>

                {/* Action Buttons */}
                <div style={styles.actionButtons}>
                  {index === activeIndex ? (
                    <>
                      <button onClick={() => handleDeleteSession(conversation.sessionId)}
                        style={{
                          ...styles.deleteButton,
                          ...styles.deleteButtonVisible,
                        }}
                        onMouseOver={(e) => {
                          e.target.querySelector("svg").style.color = "#ef4444";
                        }}
                        onMouseOut={(e) => {
                          e.target.querySelector("svg").style.color = "#9ca3af";
                        }}
                      >
                        <Trash2 size={14} style={{ color: "#9ca3af" }} />
                      </button>
                      <div style={styles.blueDot} />
                    </>
                  ) : (
                    <button
                      className="delete-btn"
                      style={styles.deleteButton}
                      onMouseOver={(e) => {
                        e.target.querySelector("svg").style.color = "#ef4444";
                      }}
                      onMouseOut={(e) => {
                        e.target.querySelector("svg").style.color = "#9ca3af";
                      }}
                    >
                      <Trash2 size={14} style={{ color: "#9ca3af" }} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rea_Ai_Sidebar;
