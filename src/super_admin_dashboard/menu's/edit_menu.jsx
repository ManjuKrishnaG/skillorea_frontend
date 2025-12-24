import React, { useEffect, useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { getMenus, updateMenu } from "../../redux/super_admin/menuSlice";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { fetch_roles } from "../../api_services/super_admin/apiService";
import Sidebar from "../../layouts/sidebar";

const Edit_Menu_List = () => {
    const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [roles, setRoles] = useState([]);
  const location = useLocation();
  const { menu } = location.state || {};

  const dispatch = useDispatch();
  const [isToggled, setIsToggled] = useState(false);

  const [formData, setFormData] = useState({
    title: menu?.title || "",
    icon: null,
    route: menu?.route || "",
    roleId: menu?.roleId || "",
  });

  const [subMenus, setSubMenus] = useState(
    menu?.submenus?.map((submenu) => ({
      title: submenu.title || "",
      route: submenu.route || "",
      icon: null,
      branches:
        submenu.branches?.map((branch) => ({
          title: branch.title || "",
          route: branch.route || "",
          icon: null,
        })) || [],
    })) || []
  );

  const [existingImages, setExistingImages] = useState({
    menuIcon: menu?.icon || null,
    subMenuIcons: menu?.submenus?.map((submenu) => submenu.icon || null) || [],
    branchIcons:
      menu?.submenus?.map(
        (submenu) =>
          submenu.branches?.map((branch) => branch.icon || null) || []
      ) || [],
  });

  const [newImages, setNewImages] = useState({
    menuIcon: null,
    subMenuIcons: [],
    branchIcons: [],
  });

  // Handle main menu icon change
  const handleMenuIconChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setNewImages((prev) => ({ ...prev, menuIcon: file }));
        setExistingImages((prev) => ({
          ...prev,
          menuIcon: event.target.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    const getRoles = async () => {
      const result = await fetch_roles();
      setRoles(result.data.data);
    };

    getRoles();
  }, []);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const addSubMenu = () => {
    setSubMenus([
      ...subMenus,
      { title: "", route: "", icon: "", branches: [] },
    ]);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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

  const handleSubmenuIconChange = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setNewImages((prev) => {
          const newSubMenuIcons = [...prev.subMenuIcons];
          newSubMenuIcons[index] = file;
          return { ...prev, subMenuIcons: newSubMenuIcons };
        });

        setExistingImages((prev) => {
          const newSubMenuIcons = [...prev.subMenuIcons];
          newSubMenuIcons[index] = event.target.result;
          return { ...prev, subMenuIcons: newSubMenuIcons };
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle branch icon change
  const handleBranchIconChange = (e, subIndex, branchIndex) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setNewImages((prev) => {
          const newBranchIcons = [...prev.branchIcons];
          if (!newBranchIcons[subIndex]) newBranchIcons[subIndex] = [];
          newBranchIcons[subIndex][branchIndex] = file;
          return { ...prev, branchIcons: newBranchIcons };
        });

        setExistingImages((prev) => {
          const newBranchIcons = [...prev.branchIcons];
          if (!newBranchIcons[subIndex]) newBranchIcons[subIndex] = [];
          newBranchIcons[subIndex][branchIndex] = event.target.result;
          return { ...prev, branchIcons: newBranchIcons };
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const addBranchMenu = (index) => {
    const updatedSubMenus = [...subMenus];
    const branchCount = updatedSubMenus[index].branches.length + 1;
    updatedSubMenus[index].branches.push({
      title: `Branch Menu ${branchCount}`,
      route: "",
    });
    setSubMenus(updatedSubMenus);
  };

  const handleUpdateMenu = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      if (!menu?._id) {
        throw new Error("Menu ID is required for update");
      }
  
      const formDataToSend = new FormData();
      
      // Append the menu ID
      formDataToSend.append("menuId", menu._id);
      
      // Always include all basic fields whether changed or not
      formDataToSend.append("title", formData.title);
      formDataToSend.append("route", formData.route);
      formDataToSend.append("roleId", formData.roleId);
      
      // Handle menu icon - either new or existing
      if (newImages.menuIcon) {
        formDataToSend.append("menuIcon", newImages.menuIcon);
      }
      
      // Process all submenus - both existing and new
      subMenus.forEach((submenu, subIndex) => {
        formDataToSend.append(`submenus[${subIndex}][title]`, submenu.title);
        formDataToSend.append(`submenus[${subIndex}][route]`, submenu.route);
        
        // Handle submenu icon
        if (newImages.subMenuIcons[subIndex]) {
          formDataToSend.append(`subMenuIcons[${subIndex}]`, newImages.subMenuIcons[subIndex]);
        } else if (menu.submenus?.[subIndex]?.icon) {
          // Keep existing icon information
          formDataToSend.append(`submenus[${subIndex}][icon]`, menu.submenus[subIndex].icon);
        }
        
        // Process all branches - both existing and new
        submenu.branches.forEach((branch, branchIndex) => {
          formDataToSend.append(
            `submenus[${subIndex}][branches][${branchIndex}][title]`,
            branch.title
          );
          formDataToSend.append(
            `submenus[${subIndex}][branches][${branchIndex}][route]`,
            branch.route
          );
          
          // Handle branch icon
          if (newImages.branchIcons[subIndex]?.[branchIndex]) {
            formDataToSend.append(
              `branchIcons[${subIndex}][${branchIndex}]`,
              newImages.branchIcons[subIndex][branchIndex]
            );
          } else if (menu.submenus?.[subIndex]?.branches?.[branchIndex]?.icon) {
            // Keep existing branch icon information
            formDataToSend.append(
              `submenus[${subIndex}][branches][${branchIndex}][icon]`,
              menu.submenus[subIndex].branches[branchIndex].icon
            );
          }
        });
      });
      
      // Call the update API
      const response = await dispatch(updateMenu(formDataToSend));
      
      if (response.payload && response.payload.status === 'success') {
        setSuccess(true);
        alert("Menu updated successfully!");
        // Optionally redirect back to the menu list
        // window.location.href = "/superadmin/menu";
      } else {
        setError(response.payload?.message || "Failed to update menu");
      }
    } catch (err) {
      setError(err.message || "An error occurred while updating the menu");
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
              <p className="fw-semibold fs-5">Edit Menu</p>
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
                      Menu Icon:
                    </label>
                    <div className="col-sm-5">
                      {existingImages.menuIcon && (
                        <div className="mb-2">
                          <img
                            src={existingImages.menuIcon}
                            alt="Menu Icon"
                            style={{ maxHeight: "50px", maxWidth: "100%" }}
                          />
                        </div>
                      )}
                      <input
                        type="file"
                        className="form-control"
                        name="icon"
                        onChange={handleMenuIconChange}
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
                        <div className="col-12">
                          <div className="mb-3 row">
                            <label
                              className="col-sm-4"
                              style={{ fontSize: "15px" }}
                            >
                              Submenu Icon:
                            </label>
                            <div className="col-sm-6">
                              {existingImages.subMenuIcons[index] && (
                                <div className="mb-2">
                                  <img
                                    src={existingImages.subMenuIcons[index]}
                                    alt="Submenu Icon"
                                    style={{
                                      maxHeight: "50px",
                                      maxWidth: "100%",
                                    }}
                                  />
                                </div>
                              )}
                              <input
                                type="file"
                                className="form-control"
                                onChange={(e) =>
                                  handleSubmenuIconChange(e, index)
                                }
                                accept="image/*"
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
                            {/* In the branch section */}

                            <div className="mb-3 row">
                              <label
                                className="col-sm-4"
                                style={{ fontSize: "15px" }}
                              >
                                Branch Menu Icon:
                              </label>
                              <div className="col-sm-6">
                                {existingImages.branchIcons[index] &&
                                  existingImages.branchIcons[index][bIndex] && (
                                    <div className="mb-2">
                                      <img
                                        src={
                                          existingImages.branchIcons[index][
                                            bIndex
                                          ]
                                        }
                                        alt="Branch Icon"
                                        style={{
                                          maxHeight: "50px",
                                          maxWidth: "100%",
                                        }}
                                      />
                                    </div>
                                  )}
                                <input
                                  type="file"
                                  className="form-control"
                                  onChange={(e) =>
                                    handleBranchIconChange(e, index, bIndex)
                                  }
                                  accept="image/*"
                                />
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
                        onClick={handleUpdateMenu}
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

export default Edit_Menu_List;
