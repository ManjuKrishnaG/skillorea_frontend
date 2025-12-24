import React, { useState, useEffect, useRef } from "react";
import Navbar from "../../layouts/super_admin_layouts/navbar.jsx";
import Sidebar from "../../layouts/super_admin_layouts/sidebar.jsx";
import "../../styles/super_admin/dashboard.css";
import { Link, useLocation } from "react-router-dom";
import { vendor_mou_view_pdf } from "../../redux/super_admin/vendorSlice.js";
import { useDispatch, useSelector } from "react-redux";
// import html2pdf from "html2pdf.js";

// Underline component for static placeholders
const Underline = ({ width = "200px", children }) => (
  <span
    style={{
      display: "inline-flex",
      justifyContent: "center",
      alignItems: "flex-end",
      width,
      borderBottom: "1px solid black",
      padding: "2px 4px",
      fontWeight: "500",
      textAlign: "center",
      whiteSpace: "nowrap",
    }}
  >
    {children || <>&nbsp;</>}
  </span>
);

const Mou_Preview = () => {
  const [isToggled, setIsToggled] = useState(false);
  const [pdf, setPdf] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();
  const pdfRef = useRef();

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const location = useLocation();
  const menuId = location.state?.user_id;

  const id = location.state?.id;

  useEffect(() => {
    const getAllmoudata = async () => {
      if (!id) {
        return;
      }
      try {
        const response = await dispatch(vendor_mou_view_pdf({ id: id }));
        console.log("API Response:", response);
        setPdf(response.payload.data.data);
      } catch (error) {
        console.error("Error fetching slots:", error);
      } finally {
        setIsLoading(false); // 🔥 This line is very important!
      }
    };
    getAllmoudata();
  }, [id]);

  const handleDownloadPDF = () => {
    const element = pdfRef.current;

    const opt = {
      margin: 0.5,
      filename: "MoU.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(opt).from(element).save();
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/superadmin/mou/preview?id=${id}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Vendor MoU",
          text: "Here is the MoU preview.",
          url: shareUrl,
        });
        console.log("Shared successfully");
      } catch (error) {
        console.error("Sharing failed", error);
      }
    } else {
      // fallback
      navigator.clipboard.writeText(shareUrl);
      toastSuccess("Link copied to clipboard!");
    }
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div ref={pdfRef} className="container-fluid mt-5 mt-md-5 mb-0 mb-md-5">
            <div className="d-flex align-items-center justify-content-between">
              <h5 className="fw-bold">MOU Preview</h5>
              <div>
                <div className="d-flex justify-content-center align-items-center gap-3">
                  <button
                    onClick={handleDownloadPDF}
                    className="text-white rounded-2 px-3 py-2 w-100"
                    style={{
                      backgroundColor: "#06103B",
                      height: "50px",
                      border: "none",
                      width: "120px",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    Download
                  </button>

                  <button
                    onClick={handleShare}
                    className="text-white rounded-2 px-3 py-2 w-100"
                    style={{
                      backgroundColor: "#06103B",
                      height: "50px",
                      border: "none",
                      width: "120px",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    Share
                  </button>
                </div>
              </div>
            </div>

            <div
              className="bg-white p-5 mt-4"
              style={{
                fontFamily: "Times New Roman, serif",
                fontSize: "12pt",
                lineHeight: "1.6",
              }}
            >
              <div className="text-center mb-5">
                <div className="fw-bold fs-5 mb-3">
                  MEMORANDUM OF UNDERSTANDING (MOU)
                </div>
                <div className="fw-bold fs-5 mb-2">BETWEEN</div>
                <div className="fw-bold fs-5 mb-2">
                  BR ACADEMY PRIVATE LTD, COIMBATORE
                </div>
                <div className="fw-bold fs-5 mb-2">AND</div>
                <div className="my-4 text-center">
                  <span className="fw-bold">
                    -----------------------------------------------
                  </span>
                </div>
              </div>

              <div className="text-center fw-bold fs-5 mb-4">
                MEMORANDUM OF UNDERSTANDING
              </div>

              {/* Section 1 */}
              <div className="mb-4">
                <div className="fw-bold mb-3">1. Parties</div>
                <p>
                  This MoU is made on this{" "}
                  <Underline width="30px">{pdf?.date}</Underline> day of{" "}
                  <Underline width="80px">{pdf?.month}</Underline>, {pdf?.year}{" "}
                  between the following parties:-
                </p>
                <p>
                  BR Academy Private Ltd., an educational technology company
                  focused on providing Sports & Arts education and training
                  programs for school children, with its principal place of
                  business at RSV Towers, 1247 Mettupalayam Road, Near Saibaba
                  Temple, Coimbatore. 641 043 hereinafter referred to as
                  “EduTech”.
                </p>
                <p>
                  <Underline width="300px">{pdf?.organization}</Underline>, an
                  organization that owns and operates sports, arts training
                  facilities, coaching staff, and related services, with its
                  principal place of business at{" "}
                  <Underline width="300px">{pdf?.address}</Underline>{" "}
                  <Underline width="300px">{pdf?.academy_name}</Underline>{" "}
                  <Underline width="300px">{pdf?.email}</Underline>, hereinafter
                  referred to as “Sports Platform”.
                </p>
              </div>

              {/* Section 2 */}
              <div className="mb-4">
                <div className="fw-bold mb-3">2. Purpose</div>
                <p>
                  The purpose of this MoU is to establish a collaborative
                  partnership to promote and deliver{" "}
                  <strong>sports education and Arts activities</strong> through
                  the <strong>Skillorea™ App</strong>, using the Sports
                  Platform's physical infrastructure and coaching expertise.
                </p>
                <ul>
                  <li>
                    Develop and deliver blended sports and Arts training
                    programs (on-field training).
                  </li>
                  <li>
                    Provide access to quality coaches, Sports & Arts facilities,
                    and resources for school students.
                  </li>
                  <li>
                    Promote physical education, fitness, and sports and Arts
                    skills among school children.
                  </li>
                </ul>
              </div>

              {/* Section 3 */}
              <div className="mb-4">
                <div className="fw-bold mb-3">3. Scope of Collaboration</div>
                <p className="fw-bold">BR Academy shall:</p>
                <ul>
                  <li>
                    Provide leads through digital mode to access your sports and
                    Arts academy.
                  </li>
                  <li>
                    Facilitate online registration, scheduling, and progress
                    tracking for students.
                  </li>
                  <li>
                    Promote programs through its Skillorea™ App and other
                    channels.
                  </li>
                </ul>
                <p className="fw-bold">Sports & Arts Platform shall:</p>
                <ul>
                  <li>
                    Provide qualified coaches and trainers for on-field
                    sessions.
                  </li>
                  <li>
                    Make sports grounds, equipment, and facilities available as
                    scheduled.
                  </li>
                  <li>
                    Ensure safety and well-being of students during physical
                    activities.
                  </li>
                  <li>
                    Medical expenses for members during visits will be borne by
                    the sending party.
                  </li>
                </ul>
                <p className="fw-bold">Both Parties shall:</p>
                <ul>
                  <li>Conduct regular assessments and feedback.</li>
                  <li>Organize competitions, camps, and events mutually.</li>
                  <li>Resolve disputes amicably through consultations.</li>
                </ul>
              </div>

              {/* Section 4 */}
              <div className="mb-4">
                <div className="fw-bold mb-3">4. Financial Arrangement</div>
                <ul>
                  <li>
                    Rs.100 per student per visit (1 hour/day, 20 hrs/month).
                  </li>
                  <li>Marketing and other expenses will not be deducted.</li>
                  <li>
                    Monthly settlements by 10<sup>th</sup> through electronic
                    mode.
                  </li>
                </ul>
              </div>

              {/* Section 5 */}
              <div className="mb-4">
                <div className="fw-bold mb-3">5. Confidentiality</div>
                <p>
                  Parties will maintain confidentiality regarding data, content,
                  and finances during the MoU.
                </p>
              </div>

              {/* Section 6 */}
              <div className="mb-4">
                <div className="fw-bold mb-3">6. Duration and Termination</div>
                <ul>
                  <li>Valid for 3 years from signing date.</li>
                  <li>60 days’ notice for termination by either party.</li>
                  <li>Immediate termination on legal/material breach.</li>
                </ul>
              </div>

              {/* Section 7 */}
              <div className="mb-4">
                <div className="fw-bold mb-3">7. General Provisions</div>
                <ul>
                  <li>
                    This MoU shows intent but is not legally binding except
                    confidentiality & financial terms.
                  </li>
                  <li>
                    Any additional operational or licensing agreements will be
                    made separately.
                  </li>
                </ul>
              </div>

              {/* Signatures */}
              <div className="mt-5">
                <div className="fw-bold mb-4">Signed by:</div>

                <div className="mb-5">
                  <div className="fw-bold mb-2">
                    For BR Academy Private Ltd:
                  </div>
                  <div>Name: Vimalakannan N</div>
                  <div>Designation: Director</div>
                  <div>
                    Signature: <Underline width="200px"></Underline>
                  </div>
                  <div>
                    Date:{" "}
                    <Underline width="200px">
                      {pdf?.date}/{pdf?.month}/{pdf?.year}
                    </Underline>
                  </div>
                </div>

                <div>
                  <div className="fw-bold mb-2">
                    For Sports or Arts Academy:
                  </div>
                  <div>
                    Academy Name:{" "}
                    <Underline width="300px">{pdf?.academy_name}</Underline>
                  </div>
                  <div>
                    Signing Authority Name:{" "}
                    <Underline width="300px">
                      {pdf?.signingAuthority_Name}
                    </Underline>
                  </div>
                  <div>
                    Designation:{" "}
                    <Underline width="300px">{pdf?.designation}</Underline>
                  </div>
                  <div>
                    Signature: <Underline width="200px" />
                  </div>
                  <div>
                    Date:{" "}
                    <Underline width="200px">
                      {pdf?.date}/{pdf?.month}/{pdf?.year}
                    </Underline>
                  </div>
                  <div>
                    Mobile No:{" "}
                    <Underline width="200px">{pdf?.mobile_number}</Underline>
                  </div>
                  <div>
                    Email ID: <Underline width="250px">{pdf?.email}</Underline>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mou_Preview;
