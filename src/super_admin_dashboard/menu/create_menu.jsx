import React, { useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { useFormik } from "formik";
import Sidebar from "../../layouts/sidebar";

const Create_Menu_List = () => {
    const [isToggled, setIsToggled] = useState(false);
    const [subMenus, setSubMenus] = useState([{ title: "", route: "", icon: null, branches: [] }]);

    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };

    const formik = useFormik({
        initialValues: {
            name: "",
            path: "",
            icon: null,
        },
        onSubmit: async (values) => {
            try {
                const formData = new FormData();

                // Add main menu data
                formData.append('name', values.name);
                formData.append('path', values.path);
                
                // Add main menu icon if exists
                if (values.icon) {
                    formData.append('menu_icon', values.icon);
                }

                // Process submenus and their branches
                const processedSubMenus = subMenus.map(submenu => ({
                    name: submenu.title,
                    path: submenu.route,
                    subMenus: submenu.branches.map(branch => ({
                        name: branch.name,
                        path: branch.route
                    }))
                }));

                formData.append('subMenus', JSON.stringify(processedSubMenus));

                // Add submenu icons
                subMenus.forEach(submenu => {
                    if (submenu.icon) {
                        formData.append('menu_icon', submenu.icon);
                    }

                    // Add branch menu icons
                    submenu.branches.forEach(branch => {
                        if (branch.icon) {
                            formData.append('menu_icon', branch.icon);
                        }
                    });
                });

                const response = await fetch('https://www.skilloreaapi.test.ktig.info/api/menu/addMenu', {
                    method: 'POST',
                    body: formData
                });

                const data = await response.json();

                if (data.success) {
                    alert('Menu created successfully!');
                    // Redirect or reset form as needed
                } else {
                    throw new Error(data.message || 'Failed to create menu');
                }
            } catch (error) {
                console.error('Error creating menu:', error);
                alert('Failed to create menu: ' + error.message);
            }
        }
    });

    // Function to add more submenu fields
    const addSubMenu = () => {
        setSubMenus([...subMenus, { title: "", route: "", icon: null, branches: [] }]);
    };

    // Function to add branch menu inside submenu
    const addBranchMenu = (index) => {
        const updatedSubMenus = [...subMenus];
        updatedSubMenus[index].branches.push({ 
            title: `Branch Menu ${updatedSubMenus[index].branches.length + 1}`,
            name: "",
            route: "",
            icon: null 
        });
        setSubMenus(updatedSubMenus);
    };

    // Handle submenu changes
    const handleSubmenuChange = (index, field, value) => {
        const updatedSubMenus = [...subMenus];
        updatedSubMenus[index][field] = value;
        setSubMenus(updatedSubMenus);
    };

    // Handle branch menu changes
    const handleBranchChange = (submenuIndex, branchIndex, field, value) => {
        const updatedSubMenus = [...subMenus];
        updatedSubMenus[submenuIndex].branches[branchIndex][field] = value;
        setSubMenus(updatedSubMenus);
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
                                <a href="/superadmin/menu" className="btn px-3 me-2 py-2"
                                    style={{ background: "#170645", color: "#fff", fontSize: "14px" }}>
                                    <i className="fa-solid fa-arrow-left text-white me-2"></i>Back
                                </a>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-8">
                                <form onSubmit={formik.handleSubmit}>
                                    <div className="mb-3 row">
                                        <label className="col-sm-3 col-form-label" style={{ fontSize: "15px" }}>
                                            Main Menu
                                        </label>
                                        <div className="col-sm-5">
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="name"
                                                onChange={formik.handleChange}
                                                value={formik.values.name}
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
                                                onChange={(e) => {
                                                    formik.setFieldValue('icon', e.currentTarget.files[0]);
                                                }}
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
                                                name="path"
                                                onChange={formik.handleChange}
                                                value={formik.values.path}
                                            />
                                        </div>
                                    </div>

                                    {/* Submenu Section */}
                                    {subMenus.map((submenu, index) => (
                                        <div className="col-9 p-4 mt-3 bg-light rounded-3 shadow-sm" key={index}>
                                            <div className="row">
                                                <div className="col-12">
                                                    <div className="mb-3 row align-items-center">
                                                        <label className="col-sm-4 col-form-label" style={{ fontSize: '15px' }}>
                                                            <span>{index + 1}.</span> Submenu Title:
                                                        </label>
                                                        <div className="col-sm-6">
                                                            <input
                                                                type="text"
                                                                className="form-control"
                                                                value={submenu.title}
                                                                onChange={(e) => handleSubmenuChange(index, 'title', e.target.value)}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="mb-3 row align-items-center">
                                                        <label className="col-sm-4 col-form-label" style={{ fontSize: '15px' }}>
                                                            Submenu Route:
                                                        </label>
                                                        <div className="col-sm-6">
                                                            <input
                                                                type="text"
                                                                className="form-control"
                                                                value={submenu.route}
                                                                onChange={(e) => handleSubmenuChange(index, 'route', e.target.value)}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <div className="mb-3 row align-items-center">
                                                        <label className="col-sm-4 col-form-label" style={{ fontSize: '15px' }}>
                                                            Submenu Icon:
                                                        </label>
                                                        <div className="col-sm-6">
                                                            <input
                                                                type="file"
                                                                className="form-control"
                                                                onChange={(e) => handleSubmenuChange(index, 'icon', e.currentTarget.files[0])}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Branch Menu */}
                                                {submenu.branches.map((branch, bIndex) => (
                                                    <div className="col-12" key={bIndex}>
                                                        <p className="small fw-semibold">Branch Name </p>
                                                        <div className="mb-3 row align-items-center">
                                                            <label className="col-sm-4 col-form-label" style={{ fontSize: '15px' }}>
                                                                {branch.title}:
                                                            </label>
                                                            <div className="col-sm-6">
                                                                <input
                                                                    type="text"
                                                                    className="form-control"
                                                                    value={branch.name}
                                                                    onChange={(e) => handleBranchChange(index, bIndex, 'name', e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="mb-3 row align-items-center">
                                                            <label className="col-sm-4 col-form-label" style={{ fontSize: '15px' }}>
                                                                Branch Menu Route:
                                                            </label>
                                                            <div className="col-sm-6">
                                                                <input
                                                                    type="text"
                                                                    className="form-control"
                                                                    value={branch.route}
                                                                    onChange={(e) => handleBranchChange(index, bIndex, 'route', e.target.value)}
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="mb-3 row">
                                                            <label className="col-sm-4" style={{ fontSize: "15px" }}>
                                                                Branch Menu Icon :
                                                            </label>
                                                            <div className="col-sm-6">
                                                                <input
                                                                    type="file"
                                                                    className="form-control"
                                                                    onChange={(e) => handleBranchChange(index, bIndex, 'icon', e.currentTarget.files[0])}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                                <a className="text-center small fw-semibold mt-4" 
                                                   style={{ cursor: 'pointer', color: '#170645' }} 
                                                   onClick={() => addBranchMenu(index)}>
                                                    + Add Branch Menu
                                                </a>
                                            </div>
                                        </div>
                                    ))}

                                    {/* Add More Submenu */}
                                    <div className="text-center mt-4 row">
                                        <span className="text-dark col-9" onClick={addSubMenu} style={{ cursor: "pointer" }}>
                                            <i className="fas fa-plus fs-5 rounded-1 me-2"
                                                style={{
                                                    backgroundColor: "#170645",
                                                    color: "#fff",
                                                    padding: "5px",
                                                    cursor: "pointer",
                                                }}>
                                            </i>
                                            <a className="text-center small fw-semibold mt-4" 
                                               style={{ cursor: 'pointer', color: '#170645' }}>
                                                Add more
                                            </a>
                                        </span>
                                    </div>

                                    <div className="text-start mt-4">
                                        <button type="submit" className="btn btn-custom">Submit</button>
                                        <button type="button" className="btn btn-custom-1 ms-3">Back</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Create_Menu_List;