import React, { useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import Sidebar from "../../layouts/sidebar";
// import { Modal } from "bootstrap";

const Edit_Category_List = () => {
  const [isToggled, setIsToggled] = useState(false);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="mt-5">
            <div className="d-flex justify-content-between w-100 mt-4 mb-2">
              <p className="fw-semibold fs-5 mb-3">Add Sports and wellness</p>
              <div className="text-center">
                <div className="text-center">
                  <a
                    href="/superadmin/category-list"
                    className="btn px-3 me-2 py-2"
                    style={{
                      background: "#170645",
                      color: "#fff",
                      fontSize: "14px",
                    }}
                  >
                    <i class="fa-solid fa-arrow-left me-1"></i>Back
                  </a>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-xl-9 col-lg-12 col-12">
                <div className="row">
                  <div className="col-3 small fw-semibold">Cover Image</div>
                  <div className="col-1">:</div>
                  <div className="col-4 d-flex align-items-center gap-3">
                    <div
                      className="border rounded-2 p-1"
                      style={{ height: "100px", width: "100px" }}
                    >
                      <img
                        //   src={previewUrl}
                        alt="Preview"
                        style={{
                          borderRadius: "4px",
                          objectFit: "cover",
                          width: "100%",
                          height: "100%",
                        }}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="coverUpload"
                        className="text-decoration-underline small fw-semibold"
                        style={{ color: "#170645", cursor: "pointer" }}
                      >
                        + Upload Image
                      </label>
                      <input
                        type="file"
                        id="coverUpload"
                        accept="image/*"
                        style={{ display: "none" }}
                        // onChange={handleImageChange}
                      />
                    </div>
                  </div>
                </div>

                <div className="row g-2 mt-1">
                  <div className="col-3 small fw-semibold">Main Category</div>
                  <div className="col-1">:</div>
                  <div className="col-4">
                    <input type="type" class="form-control" placeholder="" />
                  </div>
                </div>
                <div className="row g-2 mt-1">
                  <div className="col-3 small fw-semibold">Sub Category</div>{" "}
                  <div className="col-1">:</div>
                  <div className="col-4">
                    <input type="type" class="form-control" placeholder="" />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-5 mb-2">
              <button
                type="button"
                className="btn btn-custom"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Edit_Category_List;
