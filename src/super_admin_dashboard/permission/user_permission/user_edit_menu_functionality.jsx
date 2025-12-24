import React, { useEffect, useState } from "react";
import SuperAdminNavBar from "../../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../../layouts/super_admin_layouts/sidebar";
import "../../../styles/dashboard.css";
import { get_menu_functionalities, list_role, sidebar_for_user } from "../../../api_services/super_admin/apiService";
import { useDispatch, useSelector } from "react-redux";
import { addUserFunctionalities, get_functionalities_for_menu, getUsersForMenu, listMenuByRole } from "../../../redux/super_admin/menuSlice";
import { useAuth } from "../../../hooks/AuthContext";
import { toastError, toastSuccess } from "../../../utils/toastUtils";
import Sidebar from "../../../layouts/sidebar";

const Edit_menu_functionality = () => {
    const dispatch = useDispatch();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedRole, setSelectedRole] = useState("");
    const [selectedUser, setSelectedUser] = useState("")
    const [isToggled, setIsToggled] = useState(false);
    const [subCategories, setSubCategories] = useState([""]); // Holds sub categories
    const [lessons, setLessons] = useState([]); // Holds lesson data
    const [listRoles, setListRoles] = useState();
    const { loading, addFuncLoading } = useSelector((state) => state.menu);
    const [users, setUsers] = useState([]);
    const [menuList, setMenuList] = useState([])
    const [subMenuList, setSubMenuList] = useState([]);
    const [branchMeuList, setBranchMenuList] = useState([]);
    const [selectedMenu, setSelectedMenu] = useState("")
    const [listPermission, setListPermission] = useState([])
    const [totalUsers, setTotalUsers] = useState("")
    
    const [functionalitiesId, setFunctionalitiesId] = useState([])
    const [functionalities, setFunctionalities] = useState(null)
    const toggleSidebar = () => {
        setIsToggled((prev) => !prev);
    };
    const { user } = useAuth();
    const addFunctionalities = (funId) => {
       
        setFunctionalitiesId((prev) => {
            if (prev.includes(funId)) {
                return prev.filter(id => id !== funId);
            } else {
                return [...prev, funId];
            }
        });
    };
  useEffect(() => {
    if (!functionalities) return;

    const functionalityList = functionalities.filter((func) => func.menuId === selectedMenu);
    const ids = functionalityList.map(func => func.funcId);

    setFunctionalitiesId(ids);
}, [functionalities, selectedMenu]);

    useEffect(() => {
        if(!functionalitiesId) return
    }, [functionalitiesId])
    // Function to add more sub permission categories
    const addSubCategory = () => {
        setSubCategories([...subCategories, ""]);
    };

    // Function to handle input change for subcategories
  const handlePermissionChange = (index, newValue) => {
        const updated = [...listPermission];
        updated[index] = newValue;
        setListPermission(updated);
    };

    const allMenus = [...menuList, ...subMenuList, ...branchMeuList];


    // Function to add more lessons
    const addLesson = () => {
        setLessons([...lessons, { title: "", file: "" }]);
    };


    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const response = await list_role();
                console.log("response", response)
                setListRoles(response.data?.data);
            } catch (error) {
                console.error("Error fetching roles:", error);
            }
        }
        fetchRoles();
    }, [])


    useEffect(() => {
        if (!selectedRole) return;


        const fetchUsers = async () => {
            try {
                const formData = new FormData();
                formData.append("roleId", selectedRole);
                formData.append("searchQuery", searchQuery);
                const response = await dispatch(getUsersForMenu(formData))

                if (getUsersForMenu.fulfilled.match(response)) {
                    const { data, totalCount } = response?.payload || {};
                    setUsers(data || []);
                    setTotalUsers(totalCount || 0);
                    return
                }
                if (getUsersForMenu.rejected.match(response)) {
                    setUsers([])
                    setTotalUsers(0)
                    console.error("Failed to fetch users:", response.error);
                    return
                }
            } catch (error) {
                console.error("Error fetching users:", error);
            }

        }
        fetchUsers();

    }, [selectedRole])

    // MEnu Fetch

  useEffect(() => {
  if (!selectedRole || !selectedUser.trim()) return;

  const fetchMenuItems = async () => {
    try {
      const formData = new FormData();
      formData.append("userId", selectedUser);
      formData.append("role_id", selectedRole);

      const response = await sidebar_for_user(formData);

      if (response && response?.data?.data?.length > 0) {
        const menuData = response.data.data;

        setMenuList(menuData.map(menu => ({
          id: menu._id,
          title: menu.title,
          icon: menu.icon,
          route: menu.route,
          functionalities: menu.functionalities || [],
          submenus: menu.submenus || []
        })));

        setSubMenuList(menuData.flatMap(menu =>
          (menu.submenus || []).map(submenu => ({
            id: submenu._id,
            title: submenu.title,
            icon: submenu.icon,
            route: submenu.route,
            functionalities: submenu.functionalities || [],
            branches: submenu.branches || []
          }))
        ));

        setBranchMenuList(menuData.flatMap(menu =>
          (menu.submenus || []).flatMap(submenu =>
            (submenu.branches || []).map(branch => ({
              id: branch._id,
              title: branch.title,
              icon: branch.icon,
              route: branch.route,
              functionalities: branch.functionalities || []
            }))
          )
        ));

        // ✅ Collect all functionality objects (menuId + name)
        const allFunctionalities = [
          ...menuData.flatMap(menu => menu.functionalities || []),
          ...menuData.flatMap(menu =>
            (menu.submenus || []).flatMap(submenu => submenu.functionalities || [])
          ),
          ...menuData.flatMap(menu =>
            (menu.submenus || []).flatMap(submenu =>
              (submenu.branches || []).flatMap(branch => branch.functionalities || [])
            )
          )
        ];
        // If needed just menuIds:
        
        // If you want to keep the full objects (menuId + name)
        setFunctionalities(allFunctionalities);
      }
    } catch (error) {
      console.error("Error fetching menu items:", error);
      toastError("Failed to load menu items");
    }
  };

  fetchMenuItems();
}, [selectedRole, selectedUser]);

      useEffect(() => {
            if (!selectedMenu) return;
        
            const fetchFunctionalities = async () => {
            
              const formData = new FormData()
              formData.append("menuId", selectedMenu)

            const functionality = await dispatch(get_functionalities_for_menu(formData))
         
            if(get_functionalities_for_menu.fulfilled.match(functionality)){
                const { data , statusCode, message } = functionality.payload
                setListPermission(data) 
            }else if(get_functionalities_for_menu.rejected.match(functionality)){
                setListPermission([])
            }
          
            }

            fetchFunctionalities()
            
        }, [selectedMenu]);

    const addFuncForUser = async (e) => {
        e.preventDefault();
       

        try {
             const formData = new FormData();
        formData.append("user_id", selectedUser);
        formData.append("menu_id", selectedMenu);

        functionalitiesId.forEach(id => {
            formData.append("functionality_id", id);
        });

        const response = await dispatch(addUserFunctionalities(formData));
        console.log("response", response);
        if(addUserFunctionalities.fulfilled.match(response)){
            const { message, statusCode } = response.payload;
            toastSuccess(message || "")
            setMenuList([])
            setSubMenuList([])
            setBranchMenuList([])
            setSelectedMenu([])
            setSelectedRole("")
            setSelectedUser("")
            setListPermission([])
        }
        } catch (error) {
            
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
                            <p className="fw-semibold fs-5 ">Add menu functionality for user</p>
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
                            <div className="col-11">
                                <div className="row mt-3 g-3">
                                    <div className="col-xl-7 col-lg-10 col-md-12">
                                        <div className="row align-items-center">
                                            <div className="col-2 small fw-semibold">&nbsp; Role  :</div>
                                            <div className="col-10 small">
                                                <select class="form-select" aria-label="Default select example" onChange={(e) => setSelectedRole(e.target.value)}>

                                                    <option selected className="small" disabled>Select Role</option>
                                                    {listRoles && listRoles.map((role, index) => (
                                                        <option key={index} value={role._id}>
                                                            {role.role_name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-7 col-lg-10 col-md-12">
                                        <div className="row align-items-center">
                                            <div className="col-2 small fw-semibold">&nbsp; User  :</div>
                                            <div className="col-10 small">
                                                <select
                                                    className="form-select"
                                                    aria-label="Default select example"
                                                    onChange={(e) => setSelectedUser(e.target.value.trim())}
                                                    defaultValue=""
                                                >
                                                    <option value="" disabled className="small">
                                                        Select User
                                                    </option>

                                                    {loading ? (
                                                        <option disabled>Loading...</option>
                                                    ) : users && users.length > 0 ? (
                                                        users.map((user, index) => {
                                                            const name =
                                                                user.student_name ||
                                                                user.admin_name ||
                                                                user.teacher_name ||
                                                                user.parent_name ||
                                                                user.name ||
                                                                user.superadminname ||
                                                                'Unknown';

                                                            const email =
                                                                user.student_email ||
                                                                user.admin_email ||
                                                                user.teacher_email ||
                                                                user.parent_email ||
                                                                user.email ||
                                                                'N/A';

                                                            return (
                                                                <option key={index} value={user._id}>
                                                                    {name} ({email})
                                                                </option>
                                                            );
                                                        })
                                                    ) : (
                                                        <option disabled>No users found</option>
                                                    )}
                                                </select>

                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-7 col-lg-8 col-md-12 mt-4">


                                        <div className="card p-3 bg-light border-0">
                                            <div className="row g-3 mb-3 small align-items-center">
                                                <div className="col-2 fw-semibold">
                                                    All Menu List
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

                                                        {/* {!loading ? ( */}
                                                        {
                                                            selectedRole && selectedUser.trim() && allMenus && allMenus.length > 0 ? (
                                                                allMenus.map((menu, index) => (
                                                                    <option key={index} value={menu.id}>
                                                                        {menu.title}
                                                                    </option>
                                                                ))
                                                            ) : (
                                                                <option disabled>No Menus Found</option>
                                                            )
                                                        }
                                                        {/* ) : null} */}
                                                    </select>

                                                </div>
                                            </div>

                                        </div>
                                    </div>

                                </div>
                                <p className="fw-semibold fs-5 mt-4 mb-4">Permissions</p>
                                <div className="mt-4">
                                    <div className="row">
                                        <form onSubmit={addFuncForUser}>
                                            <div className="col-xl-7 col-lg-10 col-md-12">
                                                <div class="accordion" id="accordionExample">

                                                    <div class="accordion-item">
                                                        <h2 class="accordion-header">
                                                            <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                                                Permission Heading
                                                            </button>
                                                        </h2>
                                                        <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                                                            {listPermission && listPermission.length > 0 && listPermission.map((funcName, index) => (
                                                                <div class="accordion-body">
                                                                    <div className="row">
                                                                        <div className="col small fw-semibold">{funcName.functionalityname}</div>
                                                                        <div className="col text-end">
                                                                            <input
                                                                                type="checkbox"
                                                                                name={funcName.functionalityname}
                                                                                checked={functionalitiesId.includes(funcName._id)}
                                                                                onChange={() => addFunctionalities(funcName._id)}
                                                                            />
                                                                        </div>
                                                                    </div>

                                                                </div>
                                                            ))}

                                                        </div>
                                                    </div>
                                                    <div className="text-start mt-4">
                                                        <button type="submit" className="btn btn-custom px-5 rounded-2" disabled={addFuncLoading}>
                                                            {addFuncLoading ? "Loading" : "Submit"}
                                                        </button>

                                                    </div>
                                                </div>
                                            </div>
                                        </form>

                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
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
                `}
            </style>
        </div>
    );
};

export default Edit_menu_functionality;
