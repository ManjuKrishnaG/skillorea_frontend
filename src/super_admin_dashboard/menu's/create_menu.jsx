import React, { useEffect, useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { fetch_roles } from "../../api_services/super_admin/apiService";
import { createMenu, getMenus } from "../../redux/super_admin/menuSlice";
import { useDispatch } from "react-redux";
import Sidebar from "../../layouts/sidebar";

const Create_Menu_List = () => {
  const dispatch = useDispatch();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    icon: null,
    route: "",
    roleId: "",
    type : "",
    submenus: [],
  });

  const [roles, setRoles] = useState([]);
  const [isToggled, setIsToggled] = useState(false);
  const [subMenus, setSubMenus] = useState([
    { title: "", route: "", icon: "", type : "", branches: [] },
  ]);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  // Function to add more submenu fields
  const addSubMenu = () => {
    setSubMenus([
      ...subMenus,
      { title: "", route: "", icon: "", type : "", branches: [] },
    ]);
  };

  // Function to add branch menu inside submenu
  const addBranchMenu = (index) => {
    const updatedSubMenus = [...subMenus];
    const branchCount = updatedSubMenus[index].branches.length + 1;
    updatedSubMenus[index].branches.push({
      title: `Branch Menu ${branchCount}`,
      route: "",
    });
    setSubMenus(updatedSubMenus);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, icon: e.target.files[0] }));
  };

  const handleSubMenuChange = (index, e) => {
    const { name, value } = e.target;
    const updatedSubMenus = [...subMenus];
    updatedSubMenus[index] = { ...updatedSubMenus[index], [name]: value };
    setSubMenus(updatedSubMenus);
  };

  const handleSubMenuFileChange = (index, e) => {
    const updatedSubMenus = [...subMenus];
    updatedSubMenus[index] = {
      ...updatedSubMenus[index],
      icon: e.target.files[0],
    };
    setSubMenus(updatedSubMenus);
  };

  const handleBranchChange = (subIndex, branchIndex, e) => {
    const { name, value } = e.target;
    const updatedSubMenus = [...subMenus];
    updatedSubMenus[subIndex].branches[branchIndex] = {
      ...updatedSubMenus[subIndex].branches[branchIndex],
      [name]: value,
    };
    setSubMenus(updatedSubMenus);
  };

  const handleBranchFileChange = (subIndex, branchIndex, e) => {
    const updatedSubMenus = [...subMenus];
    updatedSubMenus[subIndex].branches[branchIndex] = {
      ...updatedSubMenus[subIndex].branches[branchIndex],
      icon: e.target.files[0],
    };
    setSubMenus(updatedSubMenus);
  };

  useEffect(() => {
    const getRoles = async () => {
      const result = await fetch_roles();
      setRoles(result.data);
    };

    getRoles();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const formDataToSend = new FormData();

      // Append main menu data
      formDataToSend.append("title", formData.title);
      formDataToSend.append("route", formData.route);
      formDataToSend.append("roleId", formData.roleId);
      formDataToSend.append("type", formData.type)
      if (formData.icon) {
        formDataToSend.append("menuIcon", formData.icon);
      }

      // Append submenus and branches
      subMenus.forEach((submenu, subIndex) => {
        formDataToSend.append(`submenus[${subIndex}][title]`, submenu.title);
        formDataToSend.append(`submenus[${subIndex}][route]`, submenu.route);
        formDataToSend.append(`submenus[${subIndex}][type]`, submenu.type);


        if (submenu.icon) {
          formDataToSend.append(`subMenuIcons[${subIndex}]`, submenu.icon);
        }

        submenu.branches.forEach((branch, branchIndex) => {
          formDataToSend.append(
            `submenus[${subIndex}][branches][${branchIndex}][title]`,
            branch.title
          );
          formDataToSend.append(
            `submenus[${subIndex}][branches][${branchIndex}][route]`,
            branch.route
          );
           formDataToSend.append(
            `submenus[${subIndex}][branches][${branchIndex}][type]`,
            branch.type
          );

          if (branch.icon) {
            formDataToSend.append(
              `branchIcons[${subIndex}][${branchIndex}]`,
              branch.icon
            );
          }
        });
      });
      
      const response =await dispatch(createMenu(formDataToSend));

      if (response.success) {
        setSuccess(true);
        // Reset form
        setFormData({
          title: "",
          icon: null,
          route: "",
          roleId: "",
          type : "",
          submenus: [],
        });
        setSubMenus([]);
      } else {
        setError(response.message || "Failed to create menu");
      }
    } catch (err) {
      setError(err.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };


  

  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container mt-5">
            <div className="d-flex justify-content-between w-100 mt-4">
              <p className="fw-semibold fs-5">Add Menu</p>
              <div className="text-center">
                <a
                  href="/superadmin/menu"
                  className="btn px-3 me-2 py-2"
                  style={{
                    background: "#170645",
                    color: "#fff",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-arrow-left text-white me-2"></i>Back
                </a>
              </div>
            </div>

            <div className="row">
              <div className="col-8">
                <form>
                  <div className="mb-3 row">
                    <label
                      className="col-sm-3 col-form-label"
                      style={{ fontSize: "15px" }}
                    >
                      Main Menu
                    </label>
                    <div className="col-sm-5">
                      <input
                        type="text"
                        className="form-control"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="mb-3 row">
                    <label className="col-sm-3" style={{ fontSize: "15px" }}>
                      Menu Icon :
                    </label>
                    <div className="col-sm-5">
                      <input
                        type="file"
                        className="form-control"
                        name="icon"
                        onChange={handleFileChange}
                      />
                    </div>
                  </div>

                  <div className="mb-3 row">
                    <label className="col-sm-3" style={{ fontSize: "15px" }}>
                      Menu Route :
                    </label>
                    <div className="col-sm-5">
                      <input
                        type="text"
                        className="form-control"
                        name="route"
                        value={formData.route}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Main menu type */}

                  <div className="mb-3 row">
                    <label className="col-sm-3" style={{ fontSize: "15px" }}>
                      Menu Type :
                    </label>
                    <div className="col-sm-5">
                      <input
                        type="text"
                        className="form-control"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* End of main menu type */}

                  <div className="mb-3 row">
                    <label className="col-sm-3" style={{ fontSize: "15px" }}>
                      Role :
                    </label>
                    <div className="col-sm-5">
                      <select
                        className="form-select"
                        name="roleId"
                        value={formData.roleId}
                        onChange={handleChange}
                      >
                        <option value="">Select a role</option>
                        {roles?.map((role) => (
                          <option key={role._id} value={role._id}>
                            {role.role_name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Submenu Section */}
                  {subMenus.map((submenu, index) => (
                    <div
                      className="col-9 p-4 mt-3 bg-light rounded-3 shadow-sm"
                      key={index}
                    >
                      <div className="row">
                        <div className="col-12">
                          <div className="mb-3 row align-items-center">
                            <label
                              className="col-sm-4 col-form-label"
                              style={{ fontSize: "15px" }}
                            >
                              <span>{index + 1}.</span> Submenu Title:
                            </label>
                            <div className="col-sm-6">
                              <input
                                type="text"
                                className="form-control"
                                name="title"
                                value={submenu.title || ""}
                                onChange={(e) => handleSubMenuChange(index, e)}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="mb-3 row align-items-center">
                            <label
                              className="col-sm-4 col-form-label"
                              style={{ fontSize: "15px" }}
                            >
                              Submenu Route:
                            </label>
                            <div className="col-sm-6">
                              <input
                                type="text"
                                className="form-control"
                                name="route"
                                value={submenu.route || ""}
                                onChange={(e) => handleSubMenuChange(index, e)}
                              />
                            </div>
                          </div>
                        </div>
                        {/* Type */}

                          <div className="col-12">
                          <div className="mb-3 row align-items-center">
                            <label
                              className="col-sm-4 col-form-label"
                              style={{ fontSize: "15px" }}
                            >
                              Submenu Type:
                            </label>
                            <div className="col-sm-6">
                              <input
                                type="text"
                                className="form-control"
                                name="type"
                                value={submenu.type || ""}
                                onChange={(e) => handleSubMenuChange(index, e)}
                              />
                            </div>
                          </div>
                        </div>


                        {/* End of Type */}
                        <div className="col-12">
                          <div className="mb-3 row align-items-center">
                            <label
                              className="col-sm-4 col-form-label"
                              style={{ fontSize: "15px" }}
                            >
                              Submenu Icon:
                            </label>
                            <div className="col-sm-6">
                              <input
                                type="file"
                                className="form-control"
                                onChange={(e) =>
                                  handleSubMenuFileChange(index, e)
                                }
                              />
                            </div>
                          </div>
                        </div>

                        {/* Branch Menu */}
                        {submenu.branches.map((branch, bIndex) => (
                          <div className="col-12" key={bIndex}>
                            <p className="small fw-semibold">Branch Name </p>
                            <div className="mb-3 row align-items-center">
                              <label
                                className="col-sm-4 col-form-label"
                                style={{ fontSize: "15px" }}
                              >
                                Branch Title {bIndex + 1}:{" "}
                                {/* Shows static numbering */}
                              </label>
                              <div className="col-sm-6">
                                <input
                                  type="text"
                                  className="form-control"
                                  name="title"
                                  value={branch.title || ""}
                                  onChange={(e) =>
                                    handleBranchChange(index, bIndex, e)
                                  }
                                />
                              </div>
                            </div>

                            <div className="mb-3 row align-items-center">
                              <label
                                className="col-sm-4 col-form-label"
                                style={{ fontSize: "15px" }}
                              >
                                Branch Menu Route:
                              </label>
                              <div className="col-sm-6">
                                <input
                                  type="text"
                                  className="form-control"
                                  name="route"
                                  value={branch.route || ""}
                                  onChange={(e) =>
                                    handleBranchChange(index, bIndex, e)
                                  }
                                />
                              </div>
                            </div>

                            <div className="mb-3 row align-items-center">
                              <label
                                className="col-sm-4 col-form-label"
                                style={{ fontSize: "15px" }}
                              >
                                Branch Menu Type:
                              </label>
                              <div className="col-sm-6">
                                <input
                                  type="text"
                                  className="form-control"
                                  name="type"
                                  value={branch.type || ""}
                                  onChange={(e) =>
                                    handleBranchChange(index, bIndex, e)
                                  }
                                />
                              </div>
                            </div>
                            <div className="mb-3 row">
                              <label
                                className="col-sm-4"
                                style={{ fontSize: "15px" }}
                              >
                                Branch Menu Icon :
                              </label>
                              <div className="col-sm-6">
                                <div className="col-sm-6">
                                  <input
                                    type="file"
                                    className="form-control"
                                    onChange={(e) =>
                                      handleBranchFileChange(index, bIndex, e)
                                    }
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                        <a
                          className="text-center small fw-semibold mt-4"
                          style={{ cursor: "pointer", color: "#170645" }}
                          onClick={() => addBranchMenu(index)}
                        >
                          + Add Branch Menu
                        </a>
                      </div>
                    </div>
                  ))}

                  {/* Add More Submenu */}
                  <div className="text-center mt-4 row">
                    <span
                      className="text-dark col-9"
                      onClick={addSubMenu}
                      style={{ cursor: "pointer" }}
                    >
                      <i
                        className="fas fa-plus fs-5 rounded-1 me-2"
                        style={{
                          backgroundColor: "#170645",
                          color: "#fff",
                          padding: "5px",
                          cursor: "pointer",
                        }}
                      ></i>
                      <a
                        className="text-center small fw-semibold mt-4"
                        style={{ cursor: "pointer", color: "#170645" }}
                      >
                        {" "}
                        Add more
                      </a>
                    </span>
                  </div>

                  <div className="text-start mt-4">
                    <button
                      onClick={handleSubmit}
                      type="button"
                      className="btn btn-custom"
                    >
                      Submit
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>
        {`
        
        .btn-custom {
            background-color: #2c1f53;
            color: #fff;
            border-radius: 8px !important;
            padding: 10px 30px !important;
            font-size: 14px;
        }
        .btn-custom:hover {
            background-color: #1d143a;
            color: #fff;
        }
                `}
      </style>
    </div>
  );
};

export default Create_Menu_List;
