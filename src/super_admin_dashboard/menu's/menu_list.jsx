import React, { useEffect, useState } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import SuperAdminSideBar from "../../layouts/super_admin_layouts/sidebar";
import "../../styles/dashboard.css";
import { Modal } from "bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { deleteMenu, getMenus } from "../../redux/super_admin/menuSlice";
import { Link, useNavigate } from "react-router-dom";
import { toastError, toastSuccess } from "../../utils/toastUtils";
import Sidebar from "../../layouts/sidebar";

const Menu_List = () => {
  const [selectededitMenu, setSelectedEditMenu] = useState([]);
  const dispatch = useDispatch();
  const { data: menus, loading, error } = useSelector((state) => state.menu);
  const [isToggled, setIsToggled] = useState(false);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const navigate = useNavigate();

  const handleEdit = (menuItem) => {
    navigate("/superadmin/menu/edit_menu", { state: { menu: menuItem } });
  };

  const handleDeleteMenu = (menuId, action, status) => {

    dispatch(deleteMenu({ menuId: menuId, action: action, status: status }))
      .unwrap()
      .then((response) => {
        // Show success toast message
        toastSuccess(response.message || "Menu successfully deleted");
      })
      .catch((error) => {
        // Show error toast message
        toastError(error.message || "Failed to delete menu");
      });
  };

  const handleDelete = (menuItem) => {
    setSelectedEditMenu(menuItem);
  };

  const handleDetail = (menuItem) => {
    setSelectedEditMenu(menuItem);
  };

  useEffect(() => {
    const fetchMenus = async () => {
      const resultAction = await dispatch(getMenus());

      if (getMenus.fulfilled.match(resultAction)) {
      } else {
        console.error("Error fetching menus:", resultAction.payload);
      }
    };
    fetchMenus();
  }, [dispatch]);


  return (
    <div className="dashboard">
      <SuperAdminNavBar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container mt-5">
            <div className="d-flex justify-content-between w-100 mt-4">
              <p className="fw-semibold fs-5">Menu List</p>
              <div className="text-center">
                <div className="text-center">
                  <Link
                    to="/superadmin/menu/create_menu"
                    className="btn px-3 me-2 py-2"
                    style={{
                      background: "#170645",
                      color: "#fff",
                      fontSize: "14px",
                    }}
                  >
                    <i class="fa-solid fa-plus text-white"></i>Add New
                  </Link>
                </div>{" "}
              </div>
            </div>

            <div className="card">
              <div
                className="card-header text-white d-flex justify-content-between align-items-center"
                style={{ backgroundColor: "#170645" }}
              >
                <p className="mb-0">Menu List Details</p>
                <div className="d-flex">
                  <input
                    type="text"
                    className="form-control me-2"
                    placeholder="Search"
                  />
                  <button className="btn btn-light me-2">
                    <i className="fas fa-search"></i>
                  </button>
                  <button className="btn btn-light">
                    <i
                      className="fa-solid fa-filter"
                      style={{ color: "#170645" }}
                    ></i>
                  </button>
                </div>
              </div>
              <div className="table-responsive">
                <table className="table table-striped mb-0">
                  <thead className="table-dark">
                    <tr className="bg-light text-dark">
                      <th className="p-2 text-dark small text-center">S.No</th>
                      <th className="p-2 text-dark small text-center">
                        Menu Title
                      </th>
                      <th className="p-2 text-dark small text-center">Role</th>
                      <th className="p-2 text-dark small text-center">
                        Sub Menu count
                      </th>
                      <th className="p-2 text-dark small text-center">
                        Sub Branch count
                      </th>
                      <th className="p-2 text-dark small text-center">
                        Status
                      </th>
                      <th className="p-2 text-dark small text-center">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {menus?.map((item, index) => (
                      <tr key={item._id}>
                        <td className="text-center">{index + 1}</td>
                        <td className="text-center">{item.title}</td>
                        <td className="text-center">{item.roleName}</td>
                        <td className="text-center">{item.submenuCount}</td>
                        <td className="text-center">{item.branchCount}</td>
                        <td className="text-center">
                          <div className="checkbox">
                            <input
                              type="checkbox"
                              id={`toggle-${item._id}`}
                              checked={item.status === 1}
                              onChange={() =>
                                handleDeleteMenu(item._id, "edit",item.status)
                              }
                            />
                            <label htmlFor={`toggle-${item._id}`}></label>
                          </div>
                        </td>
                        <td className="text-center">
                          <a
                            onClick={() => handleDetail(item)}
                            data-bs-toggle="modal"
                            data-bs-target="#exampleModal"
                            className="btn btn-primary btn-sm"
                          >
                            <i className="fas fa-eye"></i>
                          </a>

                          <a
                            href="/superadmin/menu/edit_menu
                            "
                            onClick={() => handleEdit(item)}
                            data-bs-toggle="modal"
                            data-bs-target="#EditModal"
                            className="btn btn-warning text-white btn-sm mx-xl-2 mx-lg-0 mx-md-0"
                          >
                            <i className="fas fa-edit"></i>
                          </a>

                          <a
                            onClick={() => handleDelete(item)}
                            data-bs-toggle="modal"
                            data-bs-target="#deleteModal"
                            className="btn btn-danger btn-sm"
                          >
                            <i className="fas fa-trash"></i>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* View Modal */}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body">
              <p className="text-dark fw-semibold">Menu Detail</p>
              <dl className="row">
                <dt className="col-sm-5 fw-semibold small">Menu Title</dt>
                <dd className="col-sm-7 small">{selectededitMenu?.title}</dd>

                <dt className="col-sm-5 fw-semibold small">Role</dt>
                <dd className="col-sm-7 small">{selectededitMenu?.roleName}</dd>

                <dt className="col-sm-5 fw-semibold small">Sub Menu Count</dt>
                <dd className="col-sm-7 small">
                  {selectededitMenu?.submenuCount}
                </dd>

                <dt className="col-sm-5 fw-semibold small">Branch Count</dt>
                <dd className="col-sm-7 small">
                  {selectededitMenu?.branchCount}
                </dd>
                <dt className="col-sm-5 fw-semibold small">Status</dt>
                <dd className="col-sm-7 small">
                  {selectededitMenu?.status === 1 ? "Active" : "Inactive"}
                </dd>
              </dl>
              <div className="w-100 text-center">
                <button
                  className="btn btn-custom mt-3 small px-5"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      <div
        className="modal fade"
        id="deleteModal"
        tabIndex="-1"
        aria-labelledby="deleteModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body">
              <p className="fw-semibold mb-4">Delete Student Detail</p>
              <p className="text-center">Are you sure you want to delete?</p>
              <p className="text-center fw-semibold">
                {selectededitMenu.title}
              </p>
              <div className="w-100 d-flex justify-content-center">
                <div
                  className="alert alert-danger alert-dismissible fade show m-0 text-center p-2"
                  role="alert"
                >
                  <p className="text-center text-muted mb-0 small">
                    <i
                      className="fas fa-exclamation-triangle text-danger"
                      style={{ backgroundColor: "transparent" }}
                    ></i>{" "}
                    You cannot recover the data after deleting.
                  </p>
                </div>
              </div>
            </div>
            <div className="modal-footer d-flex justify-content-center">
              <button
                onClick={() =>
                  handleDeleteMenu(selectededitMenu._id, "delete", selectededitMenu.status)
                }
                type="button"
                className="btn btn-custom"
                data-bs-dismiss="modal"
              >
                Delete
              </button>
              <button
                type="button"
                className="btn border border-2"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
                    .checkbox {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }

                    .checkbox input[type=checkbox] {
                        display: none;
                    }

                    .checkbox label {
                        position: relative;
                        width: 50px;
                        height: 25px;
                        border-radius: 12.5px;
                        background-color: #ccc;
                        transition: background-color 0.3s ease-in-out;
                        box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.4);
                        cursor: pointer;
                        display: block;
                    }

                    .checkbox input[type=checkbox]:checked + label {
                        background-color: #170645;
                    }

                    .checkbox label::after {
                        content: "";
                        position: absolute;
                        left: 3px;
                        top: 3.5px;
                        height: 18px;
                        width: 18px;
                        border-radius: 50%;
                        background-color: white;
                        transition: all 0.3s ease-in-out;
                        box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.4);
                    }

                    .checkbox input[type=checkbox]:checked + label::after {
                        left: 27px;
                    }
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

export default Menu_List;
