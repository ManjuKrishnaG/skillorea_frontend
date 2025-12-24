import General_Knowledge from "../../student/career/gk";

export const API_ENDPOINTS = {
  SUPERADMIN_REGISTER: {
    url: "/register-superadmin",
    method: "POST",
  },

  VIEW_GRADE: {
    url: "utils/grade/list",
    method: "GET",
  },

  CREATE_GRADE: {
    url: "utils/grade/create",
    method: "POST",
  },

  UPDATE_GRADE: { method: "PUT", url: "/utils/grade" },

  DELETE_GRADE: {
    method: "DELETE", url: "utils/grade"
  },
  SUPERADMIN_LOGIN: {
    url: '/login-superadmin',
    method: 'POST',
  },

  SUPERADMIN_LOGOUT: {
    url: '/superadmin/logout',
    method: 'POST',
  },

  // subject
  ADD_SUBJECT: {
    url: "/subjects/create-subject",
    method: "POST",
  },

  // chapter
  ADD_CHAPTER: {
    url: "/syllabus",
    method: "POST",
  },

  // syllabus
  VIEW_SYLLABUS: {
    url: "/superAdmin/syllabus/get-all-subjects",
    method: "POST"
  },


  // syllabus
  FILTER_SYLLABUS: {
    url: "/superAdmin/syllabus/get-filtered-subjects",
    method: "POST"
  },

  UPDATE_SYLLABUS: {
    url: "/superAdmin/syllabus/update-subject",
    method: "POST"
  },



  DELETE_SYLLABUS: {
    url: "/subjects/delete/:id"
  },

  CHECK_HAS_QUESTION_COLLECTIONS: {
    url: "/superAdmin/syllabus/hasQuestionCollection",
    method: "POST"
  },
  CLONE_QUESTION_COLLECTION: {
    url: "/superAdmin/syllabus/cloneQuestions",
    method: "POST"
  },


  CREATE_QUESTION: {
    url: "/superAdmin/syllabus/upload-questions",
    method: "POST"
  },
  // FILTER_SYLLABUS: {
  //   url: "/subjects/get-subjects",
  //   method: "POST"
  // },

  DELETE_SYLLABUS: {
    url: "/subjects/delete-subject",
    method: "POST"
  },


  CHAPTER_QUESTION_ANSWER_LIST: {
    url: "/superAdmin/syllabus/getAllQuestions",
    method: "GET"
  },

  CHAPTER_QUESTION_UPDATE: {
    url: "/superAdmin/syllabus/updateQuestion",
    method: "POST"
  },


  CHAPTER_QUESTION_DELETE: {
    url: "/superAdmin/syllabus/deleteQuestion",
    method: "POST"
  },

  CHAPTER_QUESTION_ANSWER_DETAILS: {
    url: "/superAdmin/syllabus/getQuestionDetails",
    method: "GET"
  },

  CHAPTER_QUESTION_ANSWER_DELETE: {
    url: "/test/chapter_questions_answers_delete",
    method: "PUT"
  },

  //superadmin login
  SUPER_LOGIN: {
    url: "/admin/login",
    method: "POST"
  },

  SUPER_ADMIN_PROFILE: {
    url: "/superadmin-profile",
    method: "POST"
  },

  SUPER_ADMIN_LOGOUT: {
    url: "/superAdmin_logout",
    method: "POST"
  },

  // SUPER_ADMIN_PROFILE : {
  //   url : "/superadmin-profile",
  //   method : "POST"
  // },

  STUDENT_LIST: {
    url: "/students/getall",
    method: "GET"
  },

  STUDENT_STATUS: {
    url: "/students/status-count",
    method: "POST"
  },

  STUDENT_DELETE: {
    url: "/students/delete",
    method: "POST"
  },

  SUPERADMIN_STUDENT_DELETE: {
    url: "/superadmin/student/remove-student",
    method: "POST"
  },


  STUDENT_EDIT: {
    url: "/students/delete",
    method: "POST"
  },

  STUDENT_UPDATE: {
    url: "/student/update",
    method: "POST"
  },

  STUDENT_PROFILE_IMAGE_UPDATE: {
    url: "/update-superadmin/profile-image",
    method: "POST"
  },

  SUPERADMIN_DASHBOARD_WIDGET: {
    url: "/dashboard/superadmin-widgets",
    method: "POST",
  },


  // Teacher

  TEACHER_LIST: {
    url: "/teacher/getallteachers",
    method: "GET"
  },

  TEACHER_UPDATE: {
    url: "/teacher/editteacher",
    method: "PUT"
  },

  TEACHER_VIEW: {
    url: "/teacher/getteacher",
    method: "GET"
  },

  CREATE_TEACHER: {
    url: "/teacher/teacherregister",
    method: "POST"
  },

  REMOVE_TEACHER: {
    url: "/teacher/removeteacher/:id",
    method: "PUT"
  },

  // arts_drawings_video-fetch

  FETCH_ARTS_VIDEO: {
    url: "/artdrawing/all_videos",
    method: "GET"
  },

  GET_ALL_SKILLS: {
    url: "/skill/getallskill",
    method: "GET"
  },

  GET_SKILL_DETAIL: {
    url: "/skill/getinnerskill",
    method: "GET"
  },

  GET_PDF_LIST: {
    url: "/skill/get_pdf_list_by_id",
    method: "POST"
  },

  GET_GK: {
    url: "/gk/readallgksuperadmin",
    method: "POST"
  },

  GET_GOVERNMANT_EXAM: {
    url: "/gov/exams/super-admin-list",
    method: "POST"
  },


  UPDATE_GK: {
    url: "/gk/editgk",
    method: "POST"
  },

  CREATE_GK: {
    url: "/gk/creategk",
    method: "POST"
  },


  CREATE_GROVERNMENT_EXAM: {
    url: "/gov/exams/add/images",
    method: "POST"
  },

  UPDATE_GOVERNMENT_EXAM: {
    url: "/gov/exams/edit",
    method: "POST"
  },

  DELETE_GK: {
    url: "/gk/deltegk",
    method: "PUT"
  },

  DELETE_GROVERNMENT_EXAM: {
    url: "/gov/exams/delete",
    method: "PUT"
  },

  MARK_READ_PDF: {
    url: "/skill/markreadpdf",
    method: "POST"
  },

  GET_AUDIO: {
    url: "/skill/get_all_audio_by_id",
    method: "POST"
  },

  MARK_READ_AUDIO: {
    url: "/skill/markreadaudio",
    method: "POST"
  },

  // WELLNESS AND SPORTS

  GET_GAMES_BY_LOCATION: {
    url: "/vendor/getgamesbylocation",
    method: "POST"
  },

  CREATE_SUBCATEGORY: {
    url: "/vendor/createsubcategory",
    method: "POST"
  },


  GET_SUBCATEGORY: {
    url: "/vendor/getsubcategorylist",
    method: "POST"
  },

  GET_AREA: {
    url: "/utils/locality/list/new",
    method: "POST"

  },

  GET_NEAR_BY_AREA: {
    url: "/academybooking/nearby_localities",
    method: "POST"
  },

  GET_SLOTS_DATA: {
    url: "/vendor/timeslotdetails",
    method: "POST"
  },

  GET_AVAILABLE_SLOTS: {
    url: "/academybooking/getslotforacademy",
    method: "POST"
  },

  GET_MAIN_CATEGORY: {
    url: "/vendor/listmaincategory/student",
    method: "GET"
  },

  MAIN_CATEGORY: {
    url: "/vendor/listmaincategory",
    method: "GET"
  },

  VENDOR_DASHBOARD: {
    url: "/vendor/vendor-bookinglist",
    method: "POST"
  },

  VENDOR_DASHBOARD_LIST: {
    url: "/vendor/vendor-list",
    method: "POST"
  },

  BOOK_SLOT: {
    url: "/academybooking/bookingslot",
    method: "POST"
  },

  VIEW_SLOT_FOR_USER: {
    url: "/academybooking/readuserdetail",
    method: "GET"
  },

  // VENDOR LIST

  LIST_VENDORS: {
    url: "vendor/get-all-vendor",
    method: "POST",
  },

  APPROVED_VENDORS: {
    url: "vendor/approvedvendor",
    method: "POST",
  },

  DELETE_VENDOR: {
    url: "vendor/removevendor",
    method: "PUT",
  },

  LIST_DECLINE: {
    url: "academybooking/approvedslot",
    method: "PUT",
  },


  VENDORS_BOOKING_HISTORY: {
    url: "academybooking/getbookingsforadmin",
    method: "POST"
  },

  VENDOR_COUNT: {
    url: "academybooking/bookingscount",
    method: "POST"
  },
  // DOCTOR ON CALL

  // SPECIALITY

  GET_SPECIALITY: {
    url: "/speciality/readallspeciality",
    method: "GET"
  },

  MENUBAR_FOR_USER: {
    url: "/menu/get_menus_by_user",
    method: "POST",
  },
  FETCH_ROLE: {
    url: "role/all-role",
    method: "GET",
  },

  GET_FUNCTIONALITIES_FOR_MENU: {
    url: "/userpermission/list-menu-functionalities",
    method: "POST"
  },


  CREATE_MENUS: {
    url: "menu/menucreate",
    method: "POST",
  },

  GET_ALL_MENUS: {
    url: "menu/getall",
    method: "GET",
  },

  UPDATE_MENUS: {
    url: "menu/edit",
    method: "PUT",
  },
  DELETE_MENUS: {
    url: "menu/delete",
    method: "POST",
  },

  GENERAL_KNOWLEDGE_PDF: {
    url: "gk/get-pdf",
    method: "POST",
  },

  DOCTOR_BOOKING_CONFIRMATION: {
    url: "doctor/booking/confirm",
    method: "GET",
  },

  UPLOAD_YOGA: {
    url: "yoga/upload-video",
    method: "POST",
  },

  UPDATE_YOGA_DATA: {
    url: "yoga/update-video",
    method: "PUT",
  },


  UPDATE_VENDOR_MOU_CATEGORY_DETAIL: {
    url: "vendor/updatesubcategory",
    method: "PUT",
  },

  CAREEER_GROWTH_YOGA_LIST: {
    url: "yoga/get_all_career_growth_yogas",
    method: "POST",
  },


  YOGA_GET_ALL_TEST_RESULT_DETAILS: {
    url: "yoga/get_all_test_result_details",
    method: "POST",
  },


  GET_ALL_STUDENT_CUSTOMER_REPORTS: {
    url: "/reports/all",
    method: "POST",
  },


  GET_ONE_STUDENT_CUSTOMER_REPORTS: {
    url: "/get-one-student-reports",
    method: "POST",
  },

  UPDATE_STUDENT_CUSTOMER_REPORTS: {
    url: "/tickets/update-status",
    method: "POST",
  },
  GET_ALL_VENDOR_MOU_CATEGORY_LIST_DETAILS: {
    url: "vendor/getsubcategorylist",
    method: "POST",
  },

  DELETE_YOGA: {
    url: "yoga/delete_yoga",
    method: "PUT",
  },

  DELETE_YOGA_TEST_RESULT_DETAILS: {
    url: "yoga/delete_yoga_test_result_details",
    method: "POST",
  },

  GET_YOGA_TEST_DETAILS_COUNT: {
    url: "yoga/get_all_test_result_details_count",
    method: "POST",
  },

  DELETE_VENDOR_MOU_CATEGORY_DETAIL: {
    url: "vendor/delete-sub-category",
    method: "POST",
  },
  // USER PERMISSION

  GET_ALL_ROLES: {
    url: "menu/get-roles",
    method: "GET",
  },
  // LIST MENU BY ROLE

  LIST_MENU_BY_ROLE: {
    url: "menu/get-menu-role",
    method: "POST",
  },

  ADD_FUNCTIONALITIES_TO_MENU: {
    url: "userpermission/add_functionality",
    method: "POST"
  },

  GET_USERS_BY_ROLE: {
    url: "menu/get-user-by-role",
    method: "POST"
  },

  ADD_FUNCTIONALITIES_TO_USER: {
    url: "userpermission/add_functionality_for_user",
    method: "POST"
  },

  ADD_MENU_FOR_USER: {
    url: "userPermission/add_menu_for_user",
    method: "POST"
  },

  MOU_LIST: {
    url: "/vendormou/listvendormou",
    method: "POST"
  },
  MOU_GRAPH: {
    url: "/vendormou/vendormou/graph",
    method: "POST"
  },

  ADD_MOU: {
    url: "vendormou/createmou",
    method: "POST"
  },

  VIEW_PDF_MOU: {
    url: "vendormou/moupdfview",
    method: "POST"
  },

  VENDOR_COUNT_DASHBOARD: {
    url: "vendormou/vendor_mou_counts",
    method: "POST"
  },


  REG_ACADEMIC_COORDINATOR: {
    url: "/academicCoordinator/auth/create",
    method: "POST"
  },

  GET_ALL_AC: {
    url: "/academicCoordinator/auth/ac",
    method: "GET"
  },

  STUDENT_LIST_GRAPH: {
    url: "dashboard/students/graph-counts",
    method: "POST"
  },

  USER_COUNT_GRAPH: {
    url: "/dashboard/counts/users",
    method: "POST"
  },


  VENDOR_COUNT_GRAPH: {
    url: "/dashboard/counts/vendors-doctors",
    method: "POST"
  },


};


