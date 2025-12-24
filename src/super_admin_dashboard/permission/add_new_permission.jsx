import React, { useEffect, useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import { list_role } from "../../api_services/super_admin/apiService";
import { addMenuFunctionalities, listMenuByRole } from "../../redux/super_admin/menuSlice";
import { toastError, toastSuccess } from "../../utils/toastUtils";
import Sidebar from "../../layouts/sidebar";

const Add_Permission_List = () => {
    const [isToggled, setIsToggled] = useState(false);
    const [subCategories, setSubCategories] = useState([""]); // Holds sub categories
    const [lessons, setLessons] = useState([]); // Holds lesson data
    const dispatch = useDispatch();
    const [listRoles, setListRoles] = useState(null)
    const [selectedRole, setSelectedRole] = useState("");
    const [selectedMenu, setSelectedMenu] = useState("");
    const [listPermission, setListPermission] = useState([])
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };
    const [menuList, setMenuList] = useState([]);
    const [subMenuList, setSubMenuList] = useState([]);
    const [branchMeuList, setBranchMenuList] = useState([]);

    const { addFuncLoading, loading, error } = useSelector(state => state.menu)
    // Function to add more sub permission categories
    // Update a specific permission name
    const handlePermissionChange = (index, newValue) => {
        const updated = [...listPermission];
        updated[index] = newValue;
        setListPermission(updated);
    };

    // Add a new empty permission field
    const addPermission = () => {
        setListPermission(prev => [...prev, ""]);
    };

    // Remove a permission
    const removePermission = (index) => {
        const updated = [...listPermission];
        updated.splice(index, 1);
        setListPermission(updated.length > 0 ? updated : [""]); // keep at least one input
    };

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!selectedMenu && !listPermission) return
        const formData = new FormData();
        formData.append("functionality_name",  JSON.stringify(listPermission));
        formData.append("menu_id", selectedMenu)
        const response = await dispatch(addMenuFunctionalities(formData))
        if( addMenuFunctionalities.fulfilled.match(response)) {
            setListPermission([""]);
            toastSuccess("Functionalities added successfully!");
            setSelectedMenu("");
            // setMenuList([])
            // setSubMenuList([])
            // setBranchMenuList([])
            // setListRoles([])
            return
        } 
        if(addMenuFunctionalities.rejected.match(response)) {
            toastError(response.payload || "Failed to add functionalities");
            return
        }

    }

    // Function to add more lessons
    const addLesson = () => {
        setLessons([...lessons, { title: "", file: "" }]);
    };

    const roleOptions = listRoles?.map(role => ({
        role_id: role._id,
        role_name: role.role_name
    }))

    const permissionOptions = listPermission?.functionalities?.map(func => ({
        func_id: func.id,
        func_name: func.name,
    }));
    const allMenus = [...menuList, ...subMenuList, ...branchMeuList];

    const mainMenuOptions = allMenus?.map(menu => ({
        menu_id: menu.id,
        menu_title: menu.title,
    }));
    useEffect(() => {
        if (!selectedMenu) return;

        const selectedMenuData = allMenus.find(menu => menu.id === selectedMenu);

        if (selectedMenuData?.functionalities?.length > 0) {
            setListPermission([...selectedMenuData.functionalities]);
        } else {
            // No permissions, start with one empty input
            setListPermission([""]);
        }
    }, [selectedMenu]);


    // Get the selected menu from the full data



    // USE EFFECTS

    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const response = await list_role();
                setListRoles(response.data?.data);
            } catch (error) {
                console.error("Error fetching roles:", error);
            }
        }
        fetchRoles();
    }, [])

    useEffect(() => {
        if (!selectedRole) return;

        const fetchedMenu = async () => {
            try {
                const formData = new FormData();
                formData.append("roleId", selectedRole);
                const menus = await dispatch(listMenuByRole(formData));
                if (listMenuByRole.fulfilled.match(menus)) {
                    const menuData = menus.payload.data;
                    setMenuList(menuData.map(menu => ({
                        id: menu._id,
                        title: menu.title,
                        icon: menu.icon,
                        route: menu.route,
                        functionalities: menu.functionalities || [],
                        submenus: menu.submenus || []
                    })));
                    setSubMenuList(menuData.flatMap(menu =>
                        menu.submenus.map(submenu => ({
                            id: submenu._id,
                            title: submenu.title,
                            icon: submenu.icon,
                            route: submenu.route,
                            functionalities: submenu.functionalities || [],
                            branches: submenu.branches || []
                        }))
                    ));
                    setBranchMenuList(menuData.flatMap(menu =>
                        menu.submenus.flatMap(submenu =>
                            submenu.branches.map(branch => ({
                                id: branch._id,
                                title: branch.title,
                                icon: branch.icon,
                                route: branch.route,
                                functionalities: branch.functionalities || []
                            }))
                        )
                    ));
                }

                return
            } catch (error) {
                console.error("Error fetching menus by role:", error);
            }
        }
        fetchedMenu()
    }, [selectedRole]);



    return (
        <div className="dashboard">
            <SuperAdminNavBar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <form onSubmit={handleSubmit}>
                    <div id="page-content-wrapper">
                        <div className="container mt-5">
                            <div className="d-flex justify-content-between w-100 mt-4">
                                <p className="fw-semibold fs-5">Add Permission</p>
                                <div className="text-center">
                                    <a
                                        href="/superadmin/permission"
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
                                    <div className="mb-3 row">
                                        <label className="col-sm-4  small" style={{ fontSize: "15px" }}>
                                            Role
                                        </label>
                                        <div className="col-sm-8">
                                            <div className="custom-select-wrapper">
                                                <select className="custom-select" onChange={(e) => setSelectedRole(e.target.value)}>
                                                    <option value="" disabled selected>Select Role</option>
                                                    {roleOptions && roleOptions.map((role, index) => (
                                                        <option key={index} value={role.role_id}>
                                                            {role.role_name}
                                                        </option>
                                                    ))}

                                                </select>
                                            </div>
                                        </div>
                                    </div>


                                    <div className="bg-light p-4 rounded mx-auto">
                                        <div className="row align-items-center mb-3">
                                            <div className="col-sm-4 mt-3">
                                                <label className="small fw-semibold">All Menu</label>
                                            </div>
                                            <div className="col-sm-1 text-center">
                                                <span>:</span>
                                            </div>
                                            <div className="col-sm-7">
                                                <select
                                                    className="form-select"
                                                    id="mainMenu"
                                                    disabled={!selectedRole}
                                                    onChange={(e) => setSelectedMenu(e.target.value)} // use onChange instead of onClick
                                                >
                                                    <option disabled selected>
                                                        {loading ? "Loading..." : "Select Menu"}
                                                    </option>

                                                    {!loading ? (
                                                        mainMenuOptions && mainMenuOptions.length > 0 ? (
                                                            mainMenuOptions.map((menu, index) => (
                                                                <option key={index} value={menu.menu_id}>
                                                                    {menu.menu_title}
                                                                </option>
                                                            ))
                                                        ) : (
                                                            <option disabled>No Menus Found</option>
                                                        )
                                                    ) : null}
                                                </select>

                                            </div>
                                        </div>

                                        {/* <div className="row align-items-center mb-3 mt-3">
                                            <div className="col-sm-4">
                                                <label className=" small">Sub Menu</label>
                                            </div>
                                            <div className="col-sm-1 text-center">
                                                <span>:</span>
                                            </div>
                                            <div className="col-sm-7">
                                                <select className="form-select" id="subMenu">
                                                    <option selected>Select Sub Menu</option>
                                                    {subMenuOptions && subMenuOptions.map((submenu, index) => (
                                                        <option key={index} value={submenu.submenu_id}> 
                                                            {submenu.submenu_title}
                                                        </option>
                                                    ))}

                                                    
                                                </select>
                                            </div>
                                        </div> */}

                                        {/* <div className="row align-items-center">
                                            <div className="col-sm-4">
                                                <label className=" small">Sub branch Menu</label>
                                            </div>
                                            <div className="col-sm-1 text-center">
                                                <span>:</span>
                                            </div>
                                            <div className="col-sm-7">
                                                <select className="form-select" id="subBranchMenu">
                                                    <option selected>Select Sub Branch Menu</option>
                                                    <option value="1">North Region</option>
                                                    <option value="2">South Region</option>
                                                    <option value="3">East Region</option>
                                                    <option value="4">West Region</option>
                                                </select>
                                            </div>
                                        </div> */}
                                    </div>



                                    {/* Menu Permission */}
                                    <div className="col-sm-8 mt-3">
                                        {listPermission.map((funcName, index) => (
                                            <div className="input-container mb-2 d-flex align-items-center gap-2" key={index}>
                                                <span>{index + 1}.</span>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Enter permission name"
                                                    value={funcName}
                                                    onChange={(e) => handlePermissionChange(index, e.target.value)}
                                                />
                                                {listPermission.length > 1 && (
                                                    <button
                                                        type="button"
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() => removePermission(index)}
                                                    >
                                                        <i className="fas fa-trash-alt"></i>
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>

                                    <div className="add-more d-flex justify-content-center">
                                        <span onClick={addPermission} style={{ cursor: "pointer" }}>
                                            <i
                                                className="fas fa-plus fs-5 rounded-1 me-2"
                                                style={{
                                                    backgroundColor: "#170645",
                                                    color: "#fff",
                                                    padding: "5px",
                                                }}
                                            ></i>{" "}
                                            Add more
                                        </span>
                                    </div>




                                    <div className="text-start mt-4">
                                        <button type="submit" className="btn btn-custom" disabled={addFuncLoading}>
                                            {addFuncLoading ? "Submitting" : "Submit"}
                                        </button>
                                        <button type="button" className="btn btn-custom-1 ms-3">
                                            Back
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>

            </div>

            <style>
                {`
                .input-container {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 10px;
                }
                input {
                    border: 1px solid #000;
                    padding: 8px !important;
                    width: 250px;
                    outline: none;
                    border-radius: 10px !important;
                }
                .extra-inputs {
                    margin-top: 10px;
                }
                .add-more {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    cursor: pointer;
                    margin-top: 10px;
                }
                .btn-custom {
                    background-color: #170645;
                    color: #fff;
                    border-radius: 8px !important;
                    padding: 9px 20px !important;
                    font-size: 14px;
                }
                .btn-custom:hover {
                    background-color: #1d143a;
                    color: #fff;
                }
                .btn-custom-1 {
                    border: 1px solid #170645;
                    color: #170645;
                    border-radius: 8px !important;
                    padding: 9px 20px !important;
                    font-size: 14px;
                }
                .btn-custom-1:hover {
                    background-color: #170645;
                    color: #fff;
                    border-radius: 8px !important;
                    font-size: 14px;
                }
                  

                    .custom-select {
                    width: 100%;
                    padding: 10px 12px;
                    border: 1px solid #a0a0a0 !important;
                    border-radius: 8px;
                    color: #000;
                    font-size: 14px;
                    appearance: none;
                    background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='7'%3E%3Cpath fill='%233c2682' d='M0 0l5 7 5-7z'/%3E%3C/svg%3E");
                    background-repeat: no-repeat;
                    background-position: right 12px center;
                    background-size: 10px 7px;
                    }
                    .form-select {
                    font-size: 14px !important;
                    }
                `}
            </style>
        </div>
    );
};

export default Add_Permission_List;
