import React, { useState, useEffect } from "react";
import SuperAdminNavBar from "../../layouts/super_admin_layouts/navbar";
import "../../styles/super_admin/dashboard.css";
import { FaUserGraduate, FaUsers, FaRupeeSign, FaStore, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { super_admin_widget_data, get_users_count, get_vendorcount_graph } from "../../redux/super_admin/superadmin_getAllStudent";
import { graphStudentList } from "../../redux/super_admin/teacherSlice";
import { toastSuccess, toastError } from "../../utils/toastUtils";
import { useAuth } from "../../hooks/AuthContext";
import { useDispatch } from "react-redux";
import Sidebar from "../../layouts/sidebar";

const super_admin_dashboard = () => {

  const [isToggled, setIsToggled] = React.useState(false);
  const dispatch = useDispatch();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [widgetData, setWidgetData] = useState({
    studentCount: { total: 0, lastWeek: 0, currentWeek: 0, change: 0 },
    totalUsers: { total: 0, lastWeek: 0, currentWeek: 0, change: 0 },
    totalVendors: { total: 0, lastWeek: 0, currentWeek: 0, change: 0 },
    revenue: { total: 12987, change: 6 } // Static data for revenue
  });

  // State for vendor statistics
  const [vendorStats, setVendorStats] = useState({
    total: 0,
    approved: 0,
    unapproved: 0
  });

  // State for student chart data
  const [studentChartData, setStudentChartData] = useState({
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Total Students',
        data: Array(12).fill(0),
        borderColor: '#4e73df',
        backgroundColor: 'rgba(78, 115, 223, 0.1)', 
        tension: 0.3,
        fill: true,
      },
    ],
  });

  // State for user details data
  const [userDetails, setUserDetails] = useState({
    adminCount: 0,
    parentCount: 0,
    teacherCount: 0,
    totalUsers: 0
  });

  // State for user details chart data
  const [userData, setUserData] = useState({
    labels: ['Admin', 'Teacher', 'Parent'],
    datasets: [
      {
        data: [0, 0, 0],
        backgroundColor: [
          '#6b5b95',
          '#00cfd5',
          '#2874A6',
        ],
        borderColor: '#ffffff',
        borderWidth: 2,
        borderRadius: 20,
        spacing: 4,
        hoverOffset: 10,
      },
    ],
  });

  // Other chart data states
  const [withdrawalData] = useState({
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    datasets: [
      {
        label: 'Withdrawals',
        data: [600, 520, 580, 480, 1000, 740, 700, 730],
        borderColor: '#1cc88a',
        backgroundColor: 'rgba(28, 200, 138, 0.1)',
        tension: 0.3,
        fill: true,
      },
    ],
  });

  const [moneyStatsData] = useState({
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Profit',
        data: [400, 700, 600, 800, 500, 900],
        backgroundColor: '#B6AAFF',
        borderRadius: 8,
        barThickness: 15,
      },
      {
        label: 'Revenue',
        data: [600, 800, 700, 1000, 800, 1100],
        backgroundColor: '#A5DFEB',
        borderRadius: 8,
        barThickness: 15,
      },
      {
        label: 'Expense',
        data: [300, 400, 500, 600, 450, 500],
        backgroundColor: '#449AF1',
        borderRadius: 8,
        barThickness: 15,
      },
    ],
  });

  // Vendor circle chart data
  const [vendorCircleData, setVendorCircleData] = useState({
    datasets: [
      {
        data: [0, 0],
        backgroundColor: ["#0033A0", "#f4f4f4"],
        borderWidth: 0,
        radius: "100%",
        cutout: "70%",
      }
    ],
  });

  // super admin sidebar
  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Tooltip,
    Legend
  );

  const calculatePercentageChange = (lastWeek, currentWeek) => {
    if (lastWeek === 0 && currentWeek === 0) return 0;
    if (lastWeek === 0) return 100; // Infinite growth from 0
    
    const change = ((currentWeek - lastWeek) / lastWeek) * 100;
    return Math.round(change);
  };

  // Function to fetch student graph data
  const fetchStudentGraphData = async () => {
    try {
      // Assuming you need to pass the current year
      const currentYear = new Date().getFullYear();
      const response = await dispatch(graphStudentList({ year: currentYear })).unwrap();
      
      if (response.statusCode === 201) {
        const monthlyData = response.data.monthlyCounts;
        
        // Transform API data to chart format
        const monthlyCounts = Array(12).fill(0);
        monthlyData.forEach(item => {
          // Month is 1-indexed in API, array is 0-indexed
          monthlyCounts[item.month - 1] = item.count;
        });
        
        // Update chart data
        setStudentChartData(prev => ({
          ...prev,
          datasets: [
            {
              ...prev.datasets[0],
              data: monthlyCounts,
            },
          ],
        }));
      } else {
        toastError("Failed to fetch student graph data.");
      }
    } catch (error) {
      toastError(error.response?.data?.message || "Failed to fetch student graph data.");
    }
  };

  // Function to fetch user count data
  const fetchUserCountData = async () => {
    try {
      const response = await dispatch(get_users_count()).unwrap();
      
      let data;
      if (response.statusCode === 201) {
        data = response.data;
      } else if (response.adminCount !== undefined) {
        data = response;
      } else if (response.data) {
        data = response.data;
      } else {
        data = response;
      }
      
      setUserDetails({
        adminCount: data.adminCount || 0,
        parentCount: data.parentCount || 0,
        teacherCount: data.teacherCount || 0,
        totalUsers: data.totalUsers || 0
      });
      
      setUserData(prev => ({
        ...prev,
        datasets: [
          {
            ...prev.datasets[0],
            data: [data.adminCount || 0, data.teacherCount || 0, data.parentCount || 0],
          },
        ],
      }));
      
    } catch (error) {
     
      
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          "Failed to fetch user count data.";
      
      toastError(errorMessage);
    }
  };

  const fetchSuperAdminWidgetData = async () => {
    try {
      const response = await dispatch(super_admin_widget_data()).unwrap();
      
      if (response.statusCode === 201) {
        const data = response.data;
        
        setWidgetData(prev => ({
          ...prev,
          studentCount: {
            total: data.StudentCountdata?.totalCountStudent || 0,
            lastWeek: data.StudentCountdata?.lastWeekCountStudent || 0,
            currentWeek: data.StudentCountdata?.presentWeekCountStudent || 0,
            change: calculatePercentageChange(
              data.StudentCountdata?.lastWeekCountStudent || 0,
              data.StudentCountdata?.presentWeekCountStudent || 0
            )
          },
          totalUsers: {
            total: data.getalluserdata?.totals?.allUsers || 0,
            lastWeek: data.getalluserdata?.totals?.lastWeek || 0,
            currentWeek: data.getalluserdata?.totals?.currentWeek || 0,
            change: calculatePercentageChange(
              data.getalluserdata?.totals?.lastWeek || 0,
              data.getalluserdata?.totals?.currentWeek || 0
            )
          },
          totalVendors: {
            total: data.VendorMouCountdata?.totalVendorMouCount || 0,
            lastWeek: data.VendorMouCountdata?.lastWeekCount || 0,
            currentWeek: data.VendorMouCountdata?.presentWeekCount || 0,
            change: calculatePercentageChange(
              data.VendorMouCountdata?.lastWeekCount || 0,
              data.VendorMouCountdata?.presentWeekCount || 0
            )
          }
        }));
      } else {
        toastError("Failed to fetch super admin widget data.");
      }
    } catch (error) {
      toastError(error.response?.data?.message || "Failed to fetch super admin widget data.");
    }
  };

  // Function to fetch vendor count graph data
 // Function to fetch vendor count graph data
const fetchVendorCountGraph = async () => {
  try {
    const response = await dispatch(get_vendorcount_graph()).unwrap();
    
   
    
    // Check if response has statusCode property (wrapped response)
    if (response.statusCode === 201) {
      // Response is wrapped in a standard format with data property
      const data = response.data;
      
      // Update vendor stats - use only vendor data, not doctors
      setVendorStats({
        total: data.vendors?.total || 0,
        approved: data.vendors?.approved || 0,
        unapproved: data.vendors?.unapproved || 0
      });
      
      // Update vendor circle chart data - show only vendor total count
      setVendorCircleData({
        datasets: [
          {
            data: [data.vendors?.total || 0, 0], // Only show total count
            backgroundColor: ["#0033A0", "transparent"], // Make second part transparent
            borderWidth: 0,
            radius: "100%",
            cutout: "70%",
          }
        ],
      });
      
      setCenterText(`${data.vendors?.total || 0}`);
    } else if (response.vendors) {
      // Response is the raw data object (doctors, vendors, vendorDoctorTotalCount)
      const data = response;
      
      // Update vendor stats - use only vendor data, not doctors
      setVendorStats({
        total: data.vendors?.total || 0,
        approved: data.vendors?.approved || 0,
        unapproved: data.vendors?.unapproved || 0
      });
      
      // Update vendor circle chart data - show only vendor total count
      setVendorCircleData({
        datasets: [
          {
            data: [data.vendors?.total || 0, 0], // Only show total count
            backgroundColor: ["#0033A0", "transparent"], // Make second part transparent
            borderWidth: 0,
            radius: "100%",
            cutout: "70%",
          }
        ],
      });
      
      setCenterText(`${data.vendors?.total || 0}`);
    } else {
   
      toastError("Failed to fetch vendor count data.");
      
      // Set fallback values to prevent UI errors
      setVendorStats({
        total: 0,
        approved: 0,
        unapproved: 0
      });
      
      setVendorCircleData({
        datasets: [
          {
            data: [0, 0],
            backgroundColor: ["#0033A0", "transparent"],
            borderWidth: 0,
            radius: "100%",
            cutout: "70%",
          }
        ],
      });
      
      setCenterText("0");
    }
  } catch (error) {
   
    
    const errorMessage = error.response?.data?.message || 
                        error.message || 
                        "Failed to fetch vendor count data.";
    
    toastError(errorMessage);
    
    // Set fallback values to prevent UI errors
    setVendorStats({
      total: 0,
      approved: 0,
      unapproved: 0
    });
    
    setVendorCircleData({
      datasets: [
        {
          data: [0, 0],
          backgroundColor: ["#0033A0", "transparent"],
          borderWidth: 0,
          radius: "100%",
          cutout: "70%",
        }
      ],
    });
    
    setCenterText("0");
  }
};

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        await Promise.all([
          fetchSuperAdminWidgetData(),
          fetchStudentGraphData(),
          fetchUserCountData(),
          fetchVendorCountGraph()
        ]);
      } catch (err) {
        setError("Failed to load dashboard data");
       
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [user]);

  // Dynamic card data
  const cardData = [
    {
      icon: <FaUserGraduate size={18} style={{ color: '#DE070B' }} />,
      title: 'Student Count',
      value: widgetData.studentCount.total,
      arrow: widgetData.studentCount.change >= 0 ? <FaArrowUp className="me-1" /> : <FaArrowDown className="me-1" />,
      change: `${Math.abs(widgetData.studentCount.change)}%`,
      color: widgetData.studentCount.change >= 0 ? '#1DAD00' : '#DE070B',
      bgColor: widgetData.studentCount.change >= 0 ? '#E7F6E7' : '#FDEAEA'
    },
    {
      icon: <FaUsers size={18} style={{ color: '#0635AB' }} />,
      title: 'Total Users',
      value: widgetData.totalUsers.total,
      arrow: widgetData.totalUsers.change >= 0 ? <FaArrowUp className="me-1" /> : <FaArrowDown className="me-1" />,
      change: `${Math.abs(widgetData.totalUsers.change)}%`,
      color: widgetData.totalUsers.change >= 0 ? '#1DAD00' : '#DE070B',
      bgColor: '#E6EEFF'
    },
    {
      icon: <FaRupeeSign size={18} style={{ color: '#1DAD00' }} />,
      title: 'Revenue',
      value: `₹${widgetData.revenue.total.toLocaleString()}`,
      arrow: <FaArrowUp className="me-1" />,
      change: `${widgetData.revenue.change}%`,
      color: '#1DAD00',
      bgColor: '#E7F6E7'
    },
    {
      icon: <FaStore size={18} style={{ color: '#F4B700' }} />,
      title: 'Total Vendors',
      value: widgetData.totalVendors.total,
      arrow: widgetData.totalVendors.change >= 0 ? <FaArrowUp className="me-1" /> : <FaArrowDown className="me-1" />,
      change: `${Math.abs(widgetData.totalVendors.change)}%`,
      color: widgetData.totalVendors.change >= 0 ? '#1DAD00' : '#DE070B',
      bgColor: '#FFF8E2'
    }
  ];

  // Chart plugins and data
  const [centerText, setCenterText] = useState("0");
  const centerTextPlugin = {
    id: "centerText",
    beforeDraw: (chart) => {
      const { width, height, ctx } = chart;
      ctx.save();
      ctx.font = "bold 15px sans-serif";
      ctx.fillStyle = "#666";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(centerText, width / 2, height / 2);
    },
  };

  const chartOptions = {
    cutout: "80%",
    rotation: -90,
    circumference: 360,
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      tooltip: {
        enabled: false, // Disable tooltip since we're only showing total count
      },
      legend: { display: false },
    },
  };

  const user_data_options = {
    cutout: '60%',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      },
    },
    maintainAspectRatio: true,
  };

  const userRows = [
    ['1', 'Sharon Noronha', 'sharon@example.com', 'Super Admin', 'Active'],
    ['2', 'Michael Ryan', 'michael@example.com', 'Admin', 'Active'],
    ['3', 'Jessica Brown', 'jessica@example.com', 'Teacher', 'Inactive'],
    ['4', 'Arun Express', 'arun@example.com', 'Vendor', 'Active'],
    ['5', 'Robin Test', 'robin@example.com', 'Teacher', 'Inactive'],
  ];

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="alert alert-danger" role="alert">
          {error}
          <button 
            className="btn btn-sm btn-primary ms-3" 
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="dashboard">
        <SuperAdminNavBar toggleSidebar={toggleSidebar} />
        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">

            <div className="container-fluid p-4 min-vh-100">
              {/* Summary Cards */}
              <div className="row">
                {cardData.map((card, i) => (
                  <div className="col-xl-3 col-lg-6 col-md-6 mb-3" key={i}>
                    <div className="card border-0 shadow-sm p-3" style={{ backgroundColor: "#fafaff" }}>
                      <div className="d-flex align-items-center">
                        <span className="me-2" style={{
                          backgroundColor: card.bgColor, borderRadius: "50px", padding: '6px 10px'
                        }}> {card.icon}</span>
                        <h6 className="text-muted mb-0">{card.title}</h6>
                      </div>

                      <h4 className="my-3 fw-bold">{card.value}</h4>
                      <small className="fw-semibold" style={{ color: card.color, display: 'flex', alignItems: 'center' }}>
                        {card.arrow} {card.change} <span className="text-muted ms-2">on this week</span>
                      </small>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Section */}
              <div className="row mt-4">
                <div className="col-xl-6 col-lg-6 col-md-12 mb-3">
                  <div className="card shadow-sm border-0 p-3" style={{ backgroundColor: "#fafaff" }}>
                    <h6>Total Students</h6>
                    <Line data={studentChartData} />
                  </div>
                </div>
                <div className="col-xl-6 col-lg-6 col-md-12 mb-3">
                  <div className="card shadow-sm border-0 p-3" style={{ backgroundColor: "#fafaff" }}>
                    <h6>Withdrawal</h6>
                    <Line data={withdrawalData} />
                  </div>
                </div>
              </div>

              {/* Money Statistics + Vendor Circle */}
              <div className="row mt-4">
                <div className="col-xl-8 col-lg-6 col-md-12 mb-3">
                  <div className="card shadow-sm p-3 border-0" style={{ backgroundColor: "#fafaff" }}>
                    <h6>Money Statistics</h6>
                    <Bar data={moneyStatsData} />
                  </div>
                </div>
                <div className="col-xl-4 col-lg-6 col-md-12 mb-3">
                  <div className="card shadow-sm border-0 p-3" style={{ backgroundColor: "#fafaff" }}>
                    <h6 className="fw-semibold">Vendors</h6>
                    <div style={{ height: "250px", margin: "0 auto" }}>
                      {vendorStats.total > 0 ? (
                        <Doughnut data={vendorCircleData} options={chartOptions} plugins={[centerTextPlugin]} />
                      ) : (
                        <div className="d-flex justify-content-center align-items-center h-100">
                          <span className="text-muted">No vendors available</span>
                        </div>
                      )}
                    </div>
                    <div className="px-2 py-2 mt-4" style={{ maxWidth: '300px' }}>
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                          <span
                            className="me-2"
                            style={{
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              backgroundColor: '#666',
                              display: 'inline-block',
                            }}
                          ></span>
                          <span style={{ fontWeight: 600, fontSize: '14px' }}>Total Vendor</span>
                        </div>
                        <span style={{ color: '#666', fontWeight: 600, fontSize: '14px' }}>
                          {vendorStats.total}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* User Breakdown + User Table */}
              <div className="row mt-4">
                <div className="col-xl-5 col-lg-12 col-md-12 mb-3">
                  <div className="card shadow-sm border-0 p-3" style={{ backgroundColor: "#fafaff" }}>
                    <h6 className="fw-semibold small">User Details</h6>
                    <div className="row">
                      <div className="col">
                        <div className="px-2 py-2 mt-4" style={{ maxWidth: '300px' }}>
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <div className="d-flex align-items-center">
                              <span
                                className="me-2"
                                style={{
                                  width: '8px',
                                  height: '8px',
                                  borderRadius: '50%',
                                  backgroundColor: '#554A9B',
                                  display: 'inline-block',
                                }}
                              ></span>
                              <span style={{ fontWeight: 600, fontSize: '14px' }}>Admin</span>
                            </div>
                            <span style={{ color: '#92929D', fontWeight: 600, fontSize: '14px' }}>{userDetails.adminCount}</span>
                          </div>
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <div className="d-flex align-items-center">
                              <span
                                className="me-2"
                                style={{
                                  width: '8px',
                                  height: '8px',
                                  borderRadius: '50%',
                                  backgroundColor: '#0CCFF7',
                                  display: 'inline-block',
                                }}
                              ></span>
                              <span style={{ fontWeight: 600, fontSize: '14px' }}>Teacher</span>
                            </div>
                            <span style={{ color: '#92929D', fontWeight: 600, fontSize: '14px' }}>{userDetails.teacherCount}</span>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                              <span
                                className="me-2"
                                style={{
                                  width: '8px',
                                  height: '8px',
                                  borderRadius: '50%',
                                  backgroundColor: '#006EDC',
                                  display: 'inline-block',
                                }}
                              ></span>
                              <span style={{ fontWeight: 600, fontSize: '14px' }}>Parent</span>
                            </div>
                            <span style={{ color: '#92929D', fontWeight: 600, fontSize: '14px' }}>{userDetails.parentCount}</span>
                          </div>
                        </div>
                      </div>
                      <div className="col">
                        <div style={{ height: "250px", margin: "0 auto" }}>
                          <Doughnut data={userData} options={user_data_options} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-xl-7 col-lg-12 col-md-12 mb-3">
                  <div className="card shadow-sm border-0 p-3" style={{ backgroundColor: "#fafaff" }}>
                    <h6>User Details</h6>
                    <table className="table table-hover mt-3">
                      <thead className="table-light">
                        <tr>
                          <th className="p-2"><input type="checkbox" />#</th>
                          <th>Name</th>
                          <th>Email ID</th>
                          <th>Role</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {userRows.map(([id, name, email, role, status], index) => (
                          <tr key={index}>
                            <td><input type="checkbox" />{id}</td>
                            <td>{name}</td>
                            <td>{email}</td>
                            <td>{role}</td>
                            <td>
                              <span className={`badge py-2 bg-${status === 'Active' ? 'success' : 'danger'}`} style={{ width:"70px"}}>
                                {status}
                              </span>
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
        </div>
      </div>
    </>
  );
};
export default super_admin_dashboard;