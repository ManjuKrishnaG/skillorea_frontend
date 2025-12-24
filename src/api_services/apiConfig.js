// import { LOD } from "three";

// import { Trail } from "@react-three/drei";

export const API_ENDPOINTS = {
  STUDENT_LOGIN: {
    url: "/login",
    method: "POST",
  },

  CHECK_CURRENT_USER: {
    url: "/getUserStatus",
    method: "GET",
  },

  LOGIN_WITH_OTP: {
    url: "/login-with-otp",
    method: "POST",
  },

  VERIFY_OTP_LOGIN: {
    url: "/verify-challenge",
    method: "POST",
  },

  SEND_OTP: {
    url: "/student/sendOtp",
    method: "POST",
  },

  // VERIFY_OTP_LOGIN: {
  //   url: '/student/otpLogin',
  //   method: 'POST',
  // },

  RESEND_OTP_LOGIN: {
    url: "/student/resendOtp/:mobile_number",
    method: "POST",
  },

  STUDENT_REGISTER: {
    url: "/student/register",
    method: "POST",
  },

  CONFIRM_REGISTER: {
    url: "/student/confirmRegistration",
    method: "POST",
  },

  STUDENT_PROFILE_COMPLETE: {
    url: "/student/profile_update",
    method: "PUT",
  },

  RESEND_CONFIRMATION_CODE: {
    url: "/student/resendConfirmationCode",
    method: "POST",
  },

  STUDENT_GRADE_LIST: {
    url: "/utils/grade/list",
    method: "GET",
  },

  STUDENT_BOARD_LIST: {
    url: "/utils/student_board/list",
    method: "GET",
  },

  FORGOT_PASSWORD: {
    url: "/forgot-password",
    method: "POST",
  },

  CONFIRM_FORGOT_PASSWORD: {
    url: "/confirm-forgot-password",
    method: "POST",
  },

  RESET_PASSWORD: {
    url: "/resetPassword/:id",
    method: "POST",
  },

  STUDENT_PROFILE_DATA: {
    url: "/student/profile",
    method: "GET",
  },

  STUDENT_PROFILE_IMAGE_UPDATE: {
    // url: '/student/profile',
    method: "PUT",
  },

  STUDENT_SUBJECT_LIST: {
    url: "/subjects/get-subjects",
    method: "POST",
  },

  STUDENT_SUBJECT_SYLLABUS_LIST: {
    url: "/chapters",
    method: "POST",
  },



  LOGIN_ACTIVITY: {
    url: "loginActivity/list",
    method: "POST",
  },
  // STUDENT_LOGIN_ACTIVITY: {
  //   url: "/student-login-activity",
  //   method: "POST",
  // },

  // STUDENT_LOGIN_ACTIVITY_FILTER: {
  //   url: "/activities",
  //   method: "POST",
  // },

  COUNTRY_LIST: {
    url: "/utils/country/list",
    method: "GET",
  },

  STATE_LIST: {
    url: "/utils/state/list",
    method: "POST",
  },

  CITY_LIST: {
    url: "/utils/city/list",
    method: "POST",
  },

  AREA_LIST: {
    url: "/utils/area/list",
    method: "POST",
  },

  SCHOOL_CREATE: {
    url: "/school/create",
    method: "POST",
  },

  SCHOOL_LIST: {
    url: "/school/allschool",
    method: "POST",
  },

  SCHOOL_FILTER: {
    url: "/school/filter",
    method: "GET",
  },

  REWARD_POINT_MAIL: {
    url: "/submit-test",
    method: "POST",
  },

  GET_REWARD_HISTORY: {
    url: "/rewardPoints/rewardpoint-history",
    method: "POST"
  },

  //  STUDENT LOGOUT
  STUDENT_LOGOUT: {
    url: "/logout",
    method: "POST",
  },

  SUPERADMIN_LOGIN: {
    url: "/login-superadmin",
    method: "POST",
  },

  LOGOUT_SUPER: {
    url: "/superadmin/logout",
    method: "POST",
  },

  SUPERADMIN_SYLLABUS: {
    url: "/superAdmin/syllabus/getChapters",
    method: "POST"
  },

  SCHOOL_DELETE: {
    url: "/school",
    method: "DELETE",
  },

  SCHOOL_UPDATE: {
    url: "/school",
    method: "PUT",
  },

  UPDATE_SCHOOl_STATUS: {
    url: "/school/editStatus",
    method: "PUT",
  },

  STUDENT_FETCH_TEST_DETAILS: {
    url: "/studentTestDetail",
    method: "POST",
  },

  STUDENT_GET_QUESTION: {
    url: "/get-questions",
    method: "POST",
  },

  STUDENT_CHECK_VALID_TEST: {
    url: "/checkValidTest",
    method: "POST",
  },

  GET_STUDENT_REWARD_POINT: {
    url: "/reward-points",
    method: "POST",
  },

  STUDENT_TEST_HISTORY: {
    url: "/get-Student-Test-Response",
    method: "POST",
  },

  STUDENT_TEST_RESPONSE: {
    url: "/get-Student-Test-Response",
    method: "POST",
  },

  STUDENT_TEST_SUBMIT: {
    url: "/ai_validate_answers",
    method: "POST",
  },

  STUDENT_NUMBER_OF_ATTEMPTS: {
    url: "/test/attempts",
    method: "GET",
  },

  STUDENT_SAVE_LIVE_TEST_RESPONSE: {
    url: "/save-live-test-response",
    method: "POST",
  },

  STUDENT_CHECK_TEST_AVAILABLE: {
    url: "/checkLiveTestResponse",
    method: "POST",
  },

  STUDENT_DASHBOARD_GRAPH: {
    url: "/dashboard-graph",
    method: "POST",
  },

  STUDENT_DASHBOARD_PROGRESS: {
    url: "/test-performance/month",
    method: "POST",
  },

  // DASHBOARD POINTS

  PROGRESS_POINTS: {
    url: "/progress",
    method: "POST",
  },

  TIME_SPENT: {
    url: "/time-spend",
    method: "POST",
  },

  ASSESMENT: {
    url: "/count-assessments",
    method: "POST",
  },

  STUDENT_STATUS: {
    url: "/dashboard-widgets",
    method: "POST",
  },

  FETCH_GOV_EXAM_LIST: {
    url: "/gov/exams/list",
    method: "POST",
  },

  REMOVE_GOV_EXAM: {
    url: "gov/exams/delete",
    method: "PUT",
  },

  CREATE_GOV_EXAM: {
    url: "gov/exams/add/images",
    method: "POST",
  },


  FETCH_YOGA_VIDOES: {
    url: "yoga/all_videos",
    method: "POST",
  },

  UPDATE_YOGA_STATUS: {
    url: "yoga/yoga-video-status",
    method: "POST"
  },


  GET_YOGA_QUESTION: {
    url: "yoga/get-question-yoga",
    method: "POST"
  },

  EVALUATE_YOGA: {
    url: "yoga/evaluate-answers-yoga",
    method: "POST"
  },

  SKILL_DEVELOPMENT_ISVALID: {
    url: "/skill/isValidTest",
    method: "POST"
  },

  SKILL_DEVELOPMENT_GETQUESTION: {
    url: "skill/get-question-skill-development",
    method: "POST",
  },

  SKILL_DEVELOPMENT_SUBMIT_ANSWER: {
    url: "skill/evaluate-answers-skill-development",
    method: "POST",
  },

  SKILL_DEVELOPMEN_TEST_RESPONSE: {
    url: "skill/get-test-response-skill-development",
    method: "POST",
  },

  SKILL_DEVELOPMENT_VIEW_CERTIFICATE: {
    url: "skill/view-certificate-skill-development",
    method: "POST",
  },

  WELLNESS_DETAIL_LIST: {
    url: "academybooking/readallgames",
    method: "POST",
  },

  WELLNESS_CATEGORY_DETAIL: {
    url: "vendor/readacademydetails/student",
    method: "POST",
  },

  WELLNESS_SLOT_LIST: {
    url: "academybooking/getslots",
    method: "POST",
  },

  RESCHEDULE_SLOT_DATA: {
    url: "/academybooking/availableslots",
    method: "POST",
  },

  TOP_STUDENT_RANKING_LIST: {
    url: "/rankings/top-students",
    method: "POST",
  },

  HISTORY_WELLNESS: {
    url: "/academybooking/getslotforstudent",
    method: "POST",
  },

HISTORY_WELLNESS_CANCEL_BOOKING: {
    url: "academybooking/approvedslot",
    method: "PUT",
  },

  LOGIN_ACTIVITY: {
    url: "loginActivity/list",
    method: "POST",
  },

  UPDATE_PHONE_NUMBER: {
    url: "/updatePhoneNumber",
    method: "POST"
  },

  GET_VERIFY_PHONE_NUMBER: {
    url: "/getOtpToPhone",
    method: "GET",
  },

  VERIFY_MOBILE_NUMBER: {
    url: "/verifyPhoneNumber",
    method: "POST",
  },

  GET_VERIFY_EMAIL_ID: {
    url: "/getOtpToEmail",
    method: "GET",
  },

  VERIFY_EMAIL_ID: {
    url: "/email/verifyEmailId",
    method: "POST",
  },

  // DOCTOR ON CALL

  DOC_LIST: {
    url: "/doctor/getAllDoctor",
    method: "POST",
  },

  BOOK_DOCTOR: {
    url: "/doctor/bookDoctor",
    method: "POST",
  },

  GET_SINGLE_DOCTOR: {
    url: "/doctor/getSingleDoctor",
    method: "POST",
  },

  GET_BOOKING_HISTORY_DOCTOR: {
    url: "doctor/student-booking-history",
    method: "GET",
  },

  DOC_GET_SLOT_BY_DATE: {
    url: "/doctor/get-slots-by-date",
    method: "POST",
  },

  GET_DECLINE_REASONS: {
    url: "/utils/getDeclineReasons",
    method: "POST",
  },

  REJECT_SLOT_BY_STUDENT: {
    url: "/doctor/rejectDoctorSlot",
    method: "POST",
  },

  CREATE_TICEKT: {
    url: "/doctor/create_ticket",
    method: "POST",
  },

  GET_TICKET_DOC: {
    url: "/doctor/get_doctor_ticket_student",
    method: "POST",
  },
  // CREDIT POINT

  GET_CREDIT_POINT: {
    url: "/creditPoints/show-credit-points",
    method: "GET",
  },

  GET_ISSUE_LIST: {
    url: "/issue/getall",
    method: "POST",
  },

  CUSTOMER_SUPPORT: {
    url: "/customer-support",
    method: "POST",
  },

  CUSTOMER_SUPPORT_LOGIN: {
    url: "/customer-support-login",
    method: "POST",
  },

  GET_CUSTOMER_SUPPORT_STUDENT: {
    url: "/student-reports",
    method: "POST",
  },

  LOCALITY_LIST: {
    url: "/utils/locality/list",
    method: "POST",
  },

  NOTIFICATION_LIST: {
    url: "/utils/getnotifications",
    method: "POST",
  },
  MARK_AS_READ: {
    url: "/utils/readallnotifications",
    method: "PUT"
  },
  MARK_SINGLE_AS_READ: {
    url: "/utils/readnotifications",
    method: "PUT"
  },

  REGISTER_STUDENT: {
    url: "/student_register",
    method: "POST",
  },
  STUDENT_USER_ACTIVITY: {
    url: "/user/activity/log",
    method: "POST",
  },
  STUDENT_USER_ACTIVITY_HEARTBEAT: {
    url: "/user/activity",
    method: "POST",
  },
  STUDENT_USER_ACTIVITY_GRAPH: {
    url: "/user/activity/graph",
    method: "POST"
  },
  STUDENT_USER_ACTIVITY_MONTH: {
    url: "/activity-summary",
    method: "POST"
  },
  STUDENT_SKILLDEVELOPMENT_HISTORY: {
    url: "/skill/get-coursestatus",
    method: "GET"
  },
  STUDENT_YOGA_HISTORY: {
    url: "/yoga/history",
    method: "GET"
  },
  STUDENT_YOGA_VALID_TEST: {
    url: "/yoga/isValidTest",
    method: "POST"
  },
  STUDENT_YOGA_TEST_DETAILS: {
    url: "/yoga/yogaTestDetails",
    method: "POST"
  },
  STUDENT_GET_STREAM: {
    url: "/stream/getstreams",
    method: "GET"
  },
  STUDENT_GET_GROUPS: {
    url: "/getallgroups",
    method: "POST"
  },
  STUDENT_GET_GROUPS: {
    url: "/getallgroups",
    method: "POST"
  },
  STUDENT_DELETE: {
    url: "/students/delete",
    method: "POST"
  },
  AI_SUPPORT_GET_SUBJECTS: {
    url: "/ai_support/getSubjectAi",
    method: "POST"
  },
  TEXT_TRANSCRIPT: {
    url: "/ai_support/transcribe-audio",
    method: "POST"
  },
  AI_SEND_MESSAGE: {
    url: "/ai_support/rea-subject",
    method: "POST"
  },
  AI_CHAT_HISTORY: {
    url: "/ai_support/get_all_chat_history",
    method: "GET"
  },
  AI_SPECIFIC_CHAT: {
    url: "/ai_support/get_specific_chat",
    method: "POST"
  },
  AI_DELETE_SPECIFIC_CHAT: {
    url: "/ai_support/delete_specific_chat",
    method: "POST"
  },

  AI_DELETE_ALL_CHAT: {
    url: "/ai_support/delete_all_chat",
    method: "DELETE"
  },

  STUDENT_PROFILE_IMAGE_UPDATE: {
    url: "/uploadprofileimage",
    method: "POST"
  },

  SKILL_DEVELOPMENT_VIDEO_LIST: {
    url: "/skill/skill-videos-get",
    method: "POST"
  },

  SKILL_DEVELOPMENT_UPDATE_WATCH_STATUS: {
    url: "/skill/mark-video-watch",
    method: "POST"
  },

  SKILL_DEVELOPMENT_CREATE_VIDEO: {
    url: "/skill/create-skill-video",
    method: "POST"
  },

  SKILL_DEVELOPMENT_UPDATE_VIDEO_PROGRESS: {
    url: "/skill/mark-video-timing",
    method: "POST"
  },

  REFERRAL_SHARE: {
    url: "/share/referral",
    method: "GET"
  },

  REFERRAL_VERIFY: {
    url: "/referral/verify",
    method: "POST"
  },
  TRAIL_PERIOD: {
    url: "/student/trail-period/status",
    method: "POST"
  },
  TEST_INSTRUCTIONS: {
    url: "/instruction/getInstructions",
    method: "GET"
  },
  UPDATE_INSTRUCTIONS: {
    url: "/instruction/user/update",
    method: "POST"
  },

  // Live Class

  GET_MEETINGS: {
    url: "/liveClass/meetings",
    method: "GET"
  },
  JOIN_MEETING: {
    url: "/liveClass/join/meeting",
    method: "GET"
  },
  MEETING_HISTORY: {
    url: "/liveClass/meeting/history",
    method: "GET"
  },

  YOGA_VIDEO_STATUS_UPDATE: {
    url: "/yoga/video/status-update",
    method: "POST"
  },
  YOGA_VIDEO_STATUS: {
    url: "/yoga/video/status",
    method: "POST"
  },
  STUDENT_SUBSCRIBERS_LIST: {
    url: "/student/subscribed/list",
    method: "GET"
  }



};
