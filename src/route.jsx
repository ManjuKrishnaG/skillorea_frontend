import React from "react";
import { Routes, Route, Router } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import New_Password from "./screens/new_password";
import Reset_Password from "./screens/reset_password";
import Login_Activity from "./student/login_activity.jsx";
import Reward_Points from "./student/reward_points.jsx";
import Student_Edit_Profile from "./student/student_edit_profile";
import Syllabus from "././student/dashboard/academy/syllabus";
import Assessment from "./student/dashboard/academy/assessment.jsx";
import Assessment_Subject from "./student/dashboard/academy/assessment_subject.jsx";
import Assessment_Detail from "./student/dashboard/academy/assessment_detail.jsx";
import Student_Term from "./student/subject/term-2";
import Student_Term_1 from "./student/subject/term-1";
import Lesson_Pdf from "./student/subject/lesson_pdf";
import Qa_Pdf from "./student/subject/qa_pdf";
import GkPdf from "./student/career/gk_pdf.jsx";
import Start_Test from "./student/subject/start_test";
import Test_Question from "./student/subject/test-questions";
import Recent_Activity from "./student/recent_activity";
import Self_Learning_Books from "./student/tuition/self-learning/self_learning_books.jsx";
import Self_Learning_Subject from "./student/tuition/self-learning/self_learning_subject.jsx";
import Self_Learning_Pdf from "./student/tuition/self-learning/self_learning_pdf.jsx";
import Self_Learning_Recorded_Video from "./student/tuition/self-learning/self_learning_recorded_video.jsx";
import Self_learning_book_detail_view from "./student/tuition/self-learning/self_learning_book_detail_view.jsx";
import Self_Develop_Video_List from "./student/skilldevelopment/skilldevelop_video_list.jsx";

import Live_Class from "./student/tuition/live-class/live_class.jsx";
import Test_Screen from "./student/dashboard/academy/test_screen.jsx";
import Skill_Develop_Live_Class from "./student/skilldevelopment/skilldevelop_liveclass.jsx";
import Self_Develop_Self_Learn from "./student/skilldevelopment/skilldevelop_selfstudy.jsx";
import Self_Develop_Listen from "./student/skilldevelopment/skilldevelop_listen.jsx";
import Puzzle from "./student/games/puzzle.jsx";
import Chess from "./student/games/chess.jsx";
import ChessGame from "./student/games/chess_game.jsx";
import Ai_Support from "./student/ai_support/ai_support.jsx";
import Chat_Bot from "./student/chat_bot/chat_bot.jsx";
import Technology from "./student/career/technology.jsx";
import Yoga from "./student/career/yoga.jsx";
import Art_Drawing from "./student/career/art_drawing.jsx";
import General_Knowledge from "./student/career/gk.jsx";
import Government_Exams from "./student/career/government_exams.jsx";
import Add_Govt_Exams from "./super_admin_dashboard/career_growth/govt_exams/add_govt_exams.jsx";
import SuperAdminGovernmentExam from "./super_admin_dashboard/career_growth/govt_exams/govt_exams.jsx";
import Add_Bank_Account from "./student/add_bank_account.jsx";
import Superadmin_Profile from "./super_admin_dashboard/profile/superadmin_profile.jsx";
import SuperAdmin_Edit_Profile from "../src/super_admin_dashboard/superadmin_edit_profile.jsx";
import Self_Develop_Preview from "./student/skilldevelopment/skilldevelop_preview.jsx";
import Self_Develop_Read_List from "./student/skilldevelopment/skilldevelop_read_list.jsx";
import Self_Develop_Read_Pdf from "./student/skilldevelopment/skilldevelop_read_pdf.jsx";
import Self_Develop_Read_Test from "./student/skilldevelopment/skilldevelop_read_test.jsx";
import Terms_Condition from "./screens/terms_condition.jsx";

// OnCall
import Doctor_On_Call from "./student/on_call/doctor_on_call.jsx";
import Doctor_List from "./student/on_call/doctor_list.jsx";
import Digital_Consult from "./student/on_call/digital_consult.jsx";
import Hospital_visit from "./student/on_call/hospital_visit.jsx";
import Doctor_Profile from "./student/on_call/doctor_profile.jsx";
import Call_On_History from "./student/on_call/call_on_history.jsx";
import Counsellor_On_Call from "./student/on_call/counsellor_on_call.jsx";

import Toppers_List from "./student/toppers/toppers.jsx";

// Customer_Support
import Customer_Support from "./student/customer-support/customer_support.jsx";

// My_Subscription
import My_Subscription from "././student/my_subscription.jsx";

// 2m and 5m
import TwoMarkTest from "./student/subject/test-question2.jsx";
import Test_FiveMark from "./student/subject/test-question5.jsx";

import Test from "./Test.jsx";

// email-template
import StudySmartEmail from "./email_template/welcome_email_content.jsx";
import PageNotFound from "./pages/errors/404.jsx";

// Super Admin

import SuperAdminLogin from "./screens/super_admin/auth/login.jsx";
import SuperAdminDashboard from "./pages/super_admin/dashboard.jsx";
// import ProtectedRoute from "./protected_route.jsx";
import LoginRestrictRoute from "./login_restrict.jsx";
import Question_Answer from "./super_admin_dashboard/q&a/q&a_view.jsx";
import Add_Question_Answer from "./super_admin_dashboard/q&a/add_q&a.jsx";
import Detail_View_Question_Answer from "./super_admin_dashboard/q&a/q&a_detail_view.jsx";

import Admin_Management from "./super_admin_dashboard/admin/admin_management.jsx";
import Add_Admin from "./super_admin_dashboard/admin/add_admin.jsx";
import View_Grade from "./super_admin_dashboard/grade/view_grade.jsx";
import Add_Grade from "./super_admin_dashboard/grade/add_grade.jsx";
import Syllabus_Management from "./super_admin_dashboard/syllabus/syllabus_management.jsx";
import Add_Syllabus from "./super_admin_dashboard/syllabus/add_syllabus.jsx";
import Edit_Syllabus from "./super_admin_dashboard/syllabus/edit_syllabus.jsx";
import Add_Chapter from "./super_admin_dashboard/syllabus/add_chapter.jsx";
import School_Management from "./super_admin_dashboard/school/school_management.jsx";
import Add_School from "./super_admin_dashboard/school/add_school.jsx";
import Student_List from "./super_admin_dashboard/student/student_list.jsx";
import Add_Student from "./super_admin_dashboard/student/add_student.jsx";
import Notification_Detail_Super_Admin from "./super_admin_dashboard/notification/notification.jsx";
import Login_Customer_Support from "./student/customer-support/Login_customer_support.jsx";

//superadmin-wellness
import Wellness_Sports_Admin from "./super_admin_dashboard/wellness/wellness_sports.jsx";
import Add_Wellness_Sports from "./super_admin_dashboard/wellness/add_wellness_sports.jsx";
import Edit_Wellness_Sports from "./super_admin_dashboard/wellness/edit_wellness_sports.jsx";

// permission import
import Permission_List from "./super_admin_dashboard/permission/permission_management.jsx";
import Add_Permission_List from "./super_admin_dashboard/permission/add_new_permission.jsx";
import Edit_Permission_List from "./super_admin_dashboard/permission/edit_new_permission.jsx";
import Role_Permission from "./super_admin_dashboard/permission/role_management.jsx";
import User_Permission from "./super_admin_dashboard/permission/user_permission/user_permission.jsx";
import Menu_List from "./super_admin_dashboard/menu's/menu_list.jsx";
import Create_Menu_List from "./super_admin_dashboard/menu's/create_menu.jsx";
import Edit_Menu_List from "./super_admin_dashboard/menu's/edit_menu.jsx";
import Teacher_List from "./super_admin_dashboard/teacher_old/teacher_list.jsx";
import Create_Teacher from "./super_admin_dashboard/teacher_old/create_teacher.jsx";

import Skill_Development_List from "./super_admin_dashboard/skill_development_old/old_skill_dev_list.jsx";

// notification detail
import Notification_Detail from "./student/notification_detail.jsx";
import Art_Drawings from "./super_admin_dashboard/arts_drawing/arts_drawing.jsx";
import Test_Screen_Skill_Development from "./student/skilldevelopment/skilldevelop_test.jsx";
import Certificate from "./student/skilldevelopment/certificate.jsx";
import PublicRoute from "./PublicRoutes.jsx";
import Confirm_Account from "./screens/confirmEmail.jsx";
import Wellness_Sports from "./student/wellness_sports/wellness_sports.jsx";
import Wellness_Detail_Page from "./student/wellness_sports/wellness_detail_page.jsx";
import Games_Detail_Second_Page from "./student/wellness_sports/games_detail_secreen_2.jsx";
import Games_Detail_Page from "./student/wellness_sports/games_detail_page.jsx";
import Book_Now_Screen from "./student/wellness_sports/book_now_screen.jsx";
import Billing_Wellness from "./student/wellness_sports/billing_wellness.jsx";
import History_Wellness from "./student/wellness_sports/history_wellness.jsx";
import TestValidationScreen from "./student/dashboard/academy/TestValidationScreen.jsx";
import Booking_confirm_details_Screen from "./student/wellness_sports/booking_confirm_details.jsx";
import Tickets from "././student/customer-support/tickets.jsx";

import UpcomingFeatures from "./student/upcoming_features/upcoming_features.jsx";
import DoctorBookingConfirmDetailsScreen from "./student/on_call/doctor_booking_confirm.jsx";

// New Login for Student
import Student_Login from "./screens/auth_screens/login.jsx";
import Student_Register from "./screens/auth_screens/register.jsx";
import Student_Login_With_Otp from "./screens/auth_screens/login_with_otp.jsx";
import Otp_Login from "./screens/auth_screens/otp.jsx";
import MyLearning from "./student/skilldevelopment/my-learning.jsx";
import Yoga_screen_One from "./student/career/wellness_yoga/yoga_screen_1.jsx";
import Yoga_screen_Two from "./student/career/wellness_yoga/yoga_screen_2.jsx";
import Yoga_Screen_Test_Three from "./student/career/wellness_yoga/yoga_screen_test_3.jsx";

// SuperAdmin New Designs
import Yoga_Details from "./super_admin_dashboard/wellness/yoga/yoga.jsx";
import AddYoga from "./super_admin_dashboard/wellness/yoga/add_yoga.jsx";
import Career_General_Knowledge from "./super_admin_dashboard/career_growth/general_knowledge/general_knowledge.jsx";
import Career_Add_General_Knowledge from "./super_admin_dashboard/career_growth/general_knowledge/add_general_knowledge.jsx";
import Superadmin_Vendor_Dashboard from "./super_admin_dashboard/vendor/vendor_dashboard.jsx";
import Superadmin_All_Vendor from "./super_admin_dashboard/vendor/all_vendors.jsx";
import Superadmin_Approve_Vendors from "./super_admin_dashboard/vendor/approve_vendors.jsx";
import Mou_Detail_List from "./super_admin_dashboard/mou/mou_detail_list.jsx";
import Mou_Add_Form from "./super_admin_dashboard/mou/mou_add_form.jsx";
import Mou_Preview from "./super_admin_dashboard/mou/mou_preview.jsx";
import View_Detail from "./super_admin_dashboard/q&a/q&a_view_new.jsx";

import Government_exams_pdf from "./student/career/govExams_pdf.jsx";
import TermContent from "./student/test_screen/accordion.jsx";
import Screen_Test from "./student/test_screen/test_screens.jsx";
import New_Customer_Support from "./student/customer-support/new_customer_support.jsx";
import Leaderboard from "./pages/rank/rank.jsx";
import Student_Dashboard from "./student/dashboard/student_dashboard/student_dashboard.jsx";
import ProfileStudent from "./student/profile_student/profile_student.jsx";
import Yoga_History_Screen from "./student/career/wellness_yoga/yoga_history.jsx";
import Rea_Ai_Support from "./student/rea_ai_support/rea_ai_support.jsx";
import Intro_Rea_Ai from "./student/rea_ai_support/intro_page_rea_ai.jsx";
import Test_Result_Modal from "./student/test_screen/test_score_modal.jsx";
import Skilldevelop_Video_Screen from "./student/skilldevelopment/skilldevelop_video_screen.jsx";
import NaturalCoinJar from "./layouts/jar-coin.jsx";
import Edit_menu_functionality from "./super_admin_dashboard/permission/user_permission/user_edit_menu_functionality.jsx";
import User_add_menu from "./super_admin_dashboard/permission/user_permission/user_add_menu.jsx";
import UploadScreen from "./student/test_screen/upload_screen.jsx";
import GeneralKnowledgeHomeScreen from "./student/career/general_knowledge/general_knowledge.jsx";
import GeneralKnowledgeGridScreen from "./student/career/general_knowledge/general_knowledge_cards.jsx";
import GeneralKnowledgeCourseDetails from "./student/career/general_knowledge/general_knowledge_course_detail.jsx";
import GovernmentExamHomeScreen from "./student/career/government_exams/government_exam.jsx";
import GovernmentExamGridScreen from "./student/career/government_exams/government_exam_card.jsx";
import GovernmentExamCourseDetails from "./student/career/government_exams/government_exam_course_detail.jsx";
import Mou_List from "./super_admin_dashboard/mou/mou_list.jsx";
import ProtectedRoute from "./protectedRoute.jsx";
import Unauthorized from "./unauthorized.jsx";
import SuperAdminProtectedRoute from "./superAdminProtectedRoute.jsx";
import Live_Class_Schedule_Student from "./student/tuition/live-class/live_class_schedule_Student.jsx";

import Teacher_Dashboard from "./super_admin_dashboard/teacher/teacher_dashboard.jsx";
import Teacher_Live_History from "./super_admin_dashboard/teacher/teacher_live_history.jsx";
import Teacher_Login_Activity from "./super_admin_dashboard/teacher/teacher_login_activity.jsx";
import Teacher_Usermanagement from "./super_admin_dashboard/teacher/teacher_usermanagement.jsx";
import Teacher_Usermanagement_Add from "./super_admin_dashboard/teacher/teacher_usermanagement_add.jsx";
import Teacher_Usermanagement_Edit from "./super_admin_dashboard/teacher/teacher_usermanagement_edit.jsx";
import Teacher_Syllabus_Activity from "./super_admin_dashboard/teacher/teacher_syllabus_activity.jsx";

import Superadmin_Yoga from "./super_admin_dashboard/career_growth/yoga/yoga.jsx";
import Superadmin_Add_Yoga from "./super_admin_dashboard/career_growth/yoga/add_yoga.jsx";
import Superadmin_Edit_Yoga from "./super_admin_dashboard/career_growth/yoga/edit_yoga.jsx";
import Superadmin_Art_Drawing from "./super_admin_dashboard/career_growth/art&drawing/art&drawing.jsx";
import Superadmin_Add_Art_Drawing from "./super_admin_dashboard/career_growth/art&drawing/add_art&drawing.jsx";
import Sports_History from "./super_admin_dashboard/wellness/sports_history/sports_history.jsx";
import Yoga_history from "./super_admin_dashboard/wellness/yoga_history/yoga_history.jsx";
import Detail_Sports_History from "./super_admin_dashboard/wellness/sports_history/detail_sports_history.jsx";
import Detail_Yoga_History from "./super_admin_dashboard/wellness/yoga_history/detail_yoga_history.jsx";
import CategoryList from "./super_admin_dashboard/category-list/category-list.jsx";
import Edit_Category_List from "./super_admin_dashboard/category-list/edit_category_list.jsx";
import Liveclass_history from "./student/tuition/live-class/live_class_history.jsx";
import Question_Answer_Clone from "./super_admin_dashboard/q&a/q&a_clone.jsx";
import SuperAdminCustomerSupport from "./super_admin_dashboard/customer_support/customer_support_list.jsx";
import SuperAdminSkillDevelopment from "./super_admin_dashboard/skill_development/skill_development_list.jsx";
import SuperAdminSkillDevelopmentAdd from "./super_admin_dashboard/skill_development/add_skill_development.jsx";
import SuperAdminSkillDevelopmentEdit from "./super_admin_dashboard/skill_development/edit_skill_development.jsx";

import WellnessNoResult from "./student/wellness_sports/no_result_wellness.jsx";
import SuperAdminCustomerSupportDetailedView from "./super_admin_dashboard/customer_support/customer_support_detailed_view.jsx";
import SuperAdminStudentEnquirySupport from "./super_admin_dashboard/enquiry_support/student_enquiry_support.jsx";
import SuperAdminParentEnquirySupport from "./super_admin_dashboard/enquiry_support/parent_enquiry_support.jsx";
import SuperAdminVendorEnquirySupport from "./super_admin_dashboard/enquiry_support/vendor_enquiry_support.jsx";
import SuperAdminTeacherEnquirySupport from "./super_admin_dashboard/enquiry_support/teacher_enquiry_support.jsx";

function AppRoutes() {
  return (
    <Routes>
      {/* Unauthorized page */}

      <Route path="/unauthorized" element={<Unauthorized />} />

      <Route path="/student/customer-support" element={<Customer_Support />} />
      <Route
        path="/doctor/booking/confirm/:id"
        element={<DoctorBookingConfirmDetailsScreen />}
      />

      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Student_Login />} />
        <Route path="/" element={<Student_Login />} />
        <Route path="/register" element={<Student_Register />} />
        <Route path="/confirm-account" element={<Confirm_Account />} />
        <Route path="/login-with-otp/otp" element={<Otp_Login />} />
        <Route path="/login-with-otp" element={<Student_Login_With_Otp />} />
        <Route
          path="/login/customer_support"
          element={<Login_Customer_Support />}
        />
      </Route>

      {/* Student Protected Routes for payment based menus */}

      <Route element={<ProtectedRoute />}>
        <Route
          path="/student-dashboard"
          element={<ProtectedRoute element={<Dashboard />} />}
        />
        <Route path="/ai-support" element={<Ai_Support />} />
        <Route path="/academy/syllabus" element={<Syllabus />} />
        <Route path="/academy/assessment" element={<Assessment />} />
        <Route
          path="/academy/assessment-subject/:title/:id"
          element={<Assessment_Subject />}
        />

        <Route path="/dashboard" element={<Student_Dashboard />} />

        <Route
          path="/academy/assessment-subject/assessment_detail"
          element={<Assessment_Detail />}
        />
        <Route
          path="/academy/assessment-subject/assessment_detail/test_screen"
          element={<Test_Screen />}
        />
        <Route path="/test" element={<Test />} />

        <Route path="/login-activity" element={<Login_Activity />} />
        <Route path="/reward-points" element={<Reward_Points />} />
        <Route path="/academy/syllabus/term-2" element={<Student_Term />} />
        <Route path="/academy/syllabus/term-1" element={<Student_Term_1 />} />
        <Route
          path="/academy/syllabus/term-2/lesson"
          element={<Lesson_Pdf />}
        />
        <Route path="/academy/syllabus/term-2/qa" element={<Qa_Pdf />} />
        <Route path="/career/general_knowledge/:id" element={<GkPdf />} />
        <Route
          path="/career/government_exams/:id"
          element={<Government_exams_pdf />}
        />

        <Route
          path="/academy/syllabus/term-2/lesson/2test"
          element={<TwoMarkTest />}
        />
        <Route
          path="/academy/syllabus/term-2/lesson/5test"
          element={<Test_FiveMark />}
        />
        <Route
          path="/academy/syllabus/term-2/lesson/start-test"
          element={<Start_Test />}
        />
        <Route
          path="/academy/syllabus/term-2/lesson/start-test/test-question"
          element={<Test_Question />}
        />
        <Route
          path="/profile/student-edit-profile"
          element={<Student_Edit_Profile />}
        />
        <Route path="/student/recent-activity" element={<Recent_Activity />} />
        {/* tution */}
        <Route
          path="/tuition/self-learning"
          element={<Self_Learning_Books />}
        />
        <Route path="/tuition/self-learning/term-2/qa" element={<Qa_Pdf />} />

        <Route
          path="/tuition/self-learning/subject/:id"
          element={<Self_Learning_Subject />}
        />
        <Route
          path="/tuition/self-learning/subject/pdf"
          element={<Self_Learning_Pdf />}
        />
        <Route
          path="/tuition/self-learning/subject/pdf/video"
          element={<Self_Learning_Recorded_Video />}
        />
        <Route
          path="/tuition/self-learning/subject/view"
          element={<Self_learning_book_detail_view />}
        />
        <Route path="/tuition/live-class" element={<Live_Class />} />

        {/* Skill development */}
        <Route
          path="/skills/live-class"
          element={<Skill_Develop_Live_Class />}
        />
        <Route
          path="/skills/self_learn"
          element={<Self_Develop_Self_Learn />}
        />

        {/* Games */}
        <Route path="/games/puzzle" element={<Puzzle />} />
        <Route path="/games/chess" element={<Chess />} />
        <Route path="/games/chess/chessgame" element={<ChessGame />} />

        {/* Ai_Support */}
        <Route path="/chat_bot" element={<Chat_Bot />} />

        {/* OnCall */}
        <Route path="/doctor-on-call" element={<Doctor_On_Call />} />
        <Route path="/doctor-on-call/doctor-list" element={<Doctor_List />} />
        <Route
          path="/doctor-on-call/doctor-list/digital-consult"
          element={<Digital_Consult />}
        />
        <Route
          path="/doctor-on-call/doctor-list/hospital-visit"
          element={<Hospital_visit />}
        />
        <Route
          path="/doctor-on-call/doctor-list/doctor-profile"
          element={<Doctor_Profile />}
        />
        <Route path="/doctor-on-call/history" element={<Call_On_History />} />
        <Route path="/counsellor-on-call" element={<Counsellor_On_Call />} />

        {/* ToppersList */}
        <Route path="/toppers-list" element={<Toppers_List />} />

        {/* Career */}
        <Route path="/career/technology" element={<Technology />} />
        <Route path="/career/art_drawing" element={<Art_Drawing />} />

        <Route
          path="/skills/live-class"
          element={<Skill_Develop_Live_Class />}
        />

        {/* My_Subscription */}
        <Route path="/my-subscription" element={<My_Subscription />} />

        {/* Wellness and sports */}
        <Route path="/wellness_sports" element={<Wellness_Sports />} />
        <Route
          path="/wellness_sports_category"
          element={<Wellness_Detail_Page />}
        />
        <Route path="/wellness_sports/game" element={<Games_Detail_Page />} />
        <Route
          path="/wellness_sports/game/detail"
          element={<Games_Detail_Second_Page />}
        />
        <Route
          path="/wellness_sports/game/detail/book_now"
          element={<Book_Now_Screen />}
        />
        <Route
          path="/wellness_sports/game/detail/payment"
          element={<Billing_Wellness />}
        />
        <Route path="/wellness_sports/history" element={<History_Wellness />} />
        <Route path="/wellness_sports/:id" element={<Wellness_Detail_Page />} />
        <Route path="/wellness/yoga" element={<Yoga />} />

        <Route path="/email-welcome" element={<StudySmartEmail />} />

        {/* Page Not Found */}
        <Route path="*" element={<PageNotFound />} />

        {/* Skill Development */}
        <Route path="/skills/preview/:id" element={<Self_Develop_Preview />} />
        <Route
          path="/skills/preview/listen/:id"
          element={<Self_Develop_Listen />}
        />

        <Route
          path="/skills/preview/read/modal/:id"
          element={<Self_Develop_Read_List />}
        />
        <Route
          path="/skills/preview/read/pdf"
          element={<Self_Develop_Read_Pdf />}
        />
        <Route
          path="/skills/preview/read/test"
          element={<Self_Develop_Read_Test />}
        />
        <Route
          path="/skills/preview/read/test/certificate/:id"
          element={<Certificate />}
        />
        <Route
          path="/skills/test_screen/:id"
          element={<Test_Screen_Skill_Development />}
        />
        <Route
          path="/skills/testValidation"
          element={<TestValidationScreen />}
        />
        <Route
          path="/skills/video/read/list"
          element={<Self_Develop_Video_List />}
        />
      </Route>

      {/* End of Student Protected Routes for payment based menus */}

      {/* </Route> */}

      <Route path="/your-tickets" element={<Tickets />} />
      {/* </Route> */}

      {/* </Route> */}

      <Route element={<LoginRestrictRoute />}></Route>
      <Route path="/login/new_password" element={<New_Password />} />
      <Route path="/login/Reset_Password" element={<Reset_Password />} />
      <Route path="/reset-password/:id" element={<New_Password />} />
      <Route path="/new_password" element={<New_Password />} />

      {/* Customer_Support */}
      <Route
        path="/profile/student-profile/add-bank-account"
        element={<Add_Bank_Account />}
      />

      {/* Wellness_sports_Admin */}

      {/* skil development */}

      {/* super-admin  */}
      {/* super-admin  */}
      <Route path="/superadmin/login" element={<SuperAdminLogin />} />
      <Route path="/superadmin/permission" element={<Permission_List />} />
      <Route
        path="/superadmin/permission/add_permission"
        element={<Add_Permission_List />}
      />
      <Route
        path="/superadmin/permission/edit_permission"
        element={<Edit_Permission_List />}
      />
      <Route
        path="/superadmin/permission/role_permission"
        element={<Role_Permission />}
      />
      {/* dummy submenu */}
      <Route
        path="/superadmin/permission/user_permission"
        element={<User_Permission />}
      />
      {/* user permission - branch menu */}
      <Route
        path="/superadmin/permission/user_add_menu_functionality"
        element={<Edit_menu_functionality />}
      />
      <Route
        path="/superadmin/permission/user_add_menu"
        element={<User_add_menu />}
      />

      {/* end user permission - branch menu */}
      <Route path="/superadmin/menu" element={<Menu_List />} />
      <Route
        path="/superadmin/menu/create_menu"
        element={<Create_Menu_List />}
      />
      <Route path="/superadmin/menu/edit_menu" element={<Edit_Menu_List />} />

      {/*  */}
      <Route
        path="/superadmin/student_list/add_student"
        element={<Add_Student />}
      />
      <Route
        path="/superadmin/notification"
        element={<Notification_Detail_Super_Admin />}
      />
      {/* Q&A */}
      <Route path="/superadmin/Q&a" element={<Question_Answer />} />
      <Route path="/superadmin/Q&a/clone" element={<Question_Answer_Clone />} />
      <Route path="/superadmin/Q&a/add_q&a" element={<Add_Question_Answer />} />
      <Route
        path="/superadmin/Q&a/:id"
        element={<Detail_View_Question_Answer />}
      />
      <Route path="/superadmin/Q&a/view" element={<View_Detail />} />

      <Route path="/superadmin/art_drawing" element={<Art_Drawings />} />

      {/* Terms & Condition */}
      <Route path="/terms-condition" element={<Terms_Condition />} />

      {/* notification detail */}
      <Route
        path="/career/general-knowledge-list"
        element={<General_Knowledge />}
      />
      <Route path="/career/government_exams" element={<Government_Exams />} />

      <Route path="/notification-detail" element={<Notification_Detail />} />
      {/* Protected Routes */}
      {/* <Route element={<ProtectedRoute />}> */}
      <Route path="/career/general_knowledge" element={<General_Knowledge />} />
      {/* </Route> */}

      {/* Start of superadmin Routes */}

      <Route element={<ProtectedRoute />}>
        <Route path="/superadmin/dashboard" element={<SuperAdminDashboard />} />
        <Route path="/superadmin/student_list" element={<Student_List />} />

        <Route
          path="superadmin/career/general_knowledge"
          element={<General_Knowledge />}
        />
        <Route
          path="/superadmin/government-exams"
          element={<SuperAdminGovernmentExam />}
        />
        <Route
          path="/superadmin/career/add_government_exam"
          element={<Add_Govt_Exams />}
        />

        <Route
          path="/superadmin/wellness/add"
          element={<Add_Wellness_Sports />}
        />
        <Route
          path="/superadmin/wellness/Edit"
          element={<Edit_Wellness_Sports />}
        />
        <Route
          path="/superadmin/teacher/dashboard"
          element={<Teacher_Dashboard />}
        />
        <Route
          path="/superadmin/teacher/live-history"
          element={<Teacher_Live_History />}
        />
        <Route
          path="/superadmin/teacher/login-activity"
          element={<Teacher_Login_Activity />}
        />
        <Route
          path="/superadmin/teacher/syllabus-activity"
          element={<Teacher_Syllabus_Activity />}
        />
        <Route
          path="/superadmin/teacher/usermanagement"
          element={<Teacher_Usermanagement />}
        />
        <Route
          path="/superadmin/teacher/usermanagement/add"
          element={<Teacher_Usermanagement_Add />}
        />
        <Route
          path="/superadmin/teacher/usermanagement/edit/:id"
          element={<Teacher_Usermanagement_Edit />}
        />
      </Route>

      {/* End of superadmin routes */}

      <Route
        path="/superadmin/admin-management"
        element={<Admin_Management />}
      />
      <Route path="/superadmin/gk" element={<Career_General_Knowledge />} />

      <Route path="/superadmin/yoga" element={<Yoga_Details />} />
      <Route path="/superadmin/yoga/add" element={<AddYoga />} />
      <Route
        path="/superadmin/gk/add"
        element={<Career_Add_General_Knowledge />}
      />

      {/* Superadmin Teacher */}

      <Route path="/superadmin/teacher" element={<Teacher_List />} />
      <Route path="/superadmin/create/teacher" element={<Create_Teacher />} />

      <Route
        path="/superadmin/admin-management/add_admin"
        element={<Add_Admin />}
      />
      <Route
        path="/superadmin/syllabus_management"
        element={<Syllabus_Management />}
      />
      <Route
        path="/superadmin/syllabus_management/add_syllabus"
        element={<Add_Syllabus />}
      />
      <Route
        path="/superadmin/syllabus_management/add_chapter"
        element={<Add_Chapter />}
      />
      <Route
        path="/superadmin/syllabus_management/edit_syllabus"
        element={<Edit_Syllabus />}
      />

      <Route path="/superadmin/grade/list" element={<View_Grade />} />
      <Route path="/superadmin/grade/add_grade" element={<Add_Grade />} />

      <Route
        path="/superadmin/school_management"
        element={<School_Management />}
      />
      <Route
        path="/superadmin/school_management/add_school"
        element={<Add_School />}
      />
      <Route
        path="/superadmin-profile/settings"
        element={<Superadmin_Profile />}
      />
      <Route
        path="/superadmin-edit-profile/settings"
        element={<SuperAdmin_Edit_Profile />}
      />

      <Route
        path="/superadmin/skill/development"
        element={<Skill_Development_List />}
      />

      <Route path="/upcoming-features" element={<UpcomingFeatures />} />

      {/* New Student Login  */}
      <Route
        path="/student/skill/self-learning/my-learning"
        element={<MyLearning />}
      />
      <Route path="/wellness/yoga/grid" element={<Yoga_screen_One />} />
      <Route path="/wellness/yoga/video" element={<Yoga_screen_Two />} />
      <Route
        path="/wellness/yoga/test/:id"
        element={<Yoga_Screen_Test_Three />}
      />
      <Route
        path="/academy/syllabus/assessment/term-content"
        element={<TermContent />}
      />
      <Route path="/assessment/term-content/test" element={<Screen_Test />} />
      <Route path="/customer-support" element={<New_Customer_Support />} />
      <Route path="/rank" element={<Leaderboard />} />
      <Route path="/student/profile" element={<ProfileStudent />} />
      <Route path="/student/yoga/history" element={<Yoga_History_Screen />} />
      <Route path="/student/rea-ai-support/chat" element={<Rea_Ai_Support />} />
      <Route path="/student/rea-ai-support/intro" element={<Intro_Rea_Ai />} />
      <Route path="/student/result" element={<Test_Result_Modal />} />
      <Route
        path="/student/skills/video"
        element={<Skilldevelop_Video_Screen />}
      />

      {/* SuperAdmin New designs */}
      {/* <Route path="/superadmin/yoga" element={<Yoga_Details />} /> */}
      {/* <Route path="/superadmin/yoga/add" element={<AddYoga />} /> */}
      <Route
        path="/superadmin/general-knowledge"
        element={<Career_General_Knowledge />}
      />
      <Route
        path="/superadmin/gk/add"
        element={<Career_Add_General_Knowledge />}
      />

      {/* <Route
          path="/superadmin/category-list"
          element={<Wellness_Sports_Admin />}
        /> */}

      <Route path="/superadmin/category-list" element={<CategoryList />} />
      <Route
        path="/superadmin/category-list/edit"
        element={<Edit_Category_List />}
      />
      <Route
        path="/superadmin/mou/list"
        element={<Superadmin_Vendor_Dashboard />}
      />
      <Route
        path="/superadmin/vendor/all-vendor"
        element={<Superadmin_All_Vendor />}
      />
      <Route
        path="/superadmin/vendor/approve-vendor"
        element={<Superadmin_Approve_Vendors />}
      />
      <Route path="/upload/:sessionId" element={<UploadScreen />} />
      <Route path="/superadmin/mou/list" element={<Mou_Detail_List />} />
      <Route path="/superadmin/mou/list/detail" element={<Mou_List />} />
      <Route path="/superadmin/mou/list/Add" element={<Mou_Add_Form />} />
      <Route path="/superadmin/mou/preview" element={<Mou_Preview />} />
      <Route
        path="/booking/confirm/:id"
        element={<Booking_confirm_details_Screen />}
      />

      <Route
        path="/career/general-knowledge-list"
        element={<GeneralKnowledgeHomeScreen />}
      />
      <Route
        path="/career/general-knowledge-list/grid"
        element={<GeneralKnowledgeGridScreen />}
      />
      <Route
        path="/career/general-knowledge-list/details"
        element={<GeneralKnowledgeCourseDetails />}
      />
      <Route
        path="/career/government-exam-list"
        element={<GovernmentExamHomeScreen />}
      />
      <Route
        path="/career/government-exam-list/grid"
        element={<GovernmentExamGridScreen />}
      />
      <Route
        path="/career/government-exam-list/details"
        element={<GovernmentExamCourseDetails />}
      />

      {/* <Route
        path="/superadmin/yoga"
        element={<Superadmin_Yoga />}
      />
      <Route
        path="/superadmin/yoga/add"
        element={<Superadmin_Add_Yoga />}
      /> */}
      <Route path="/super-admin/customer-support/:customerReportId" element={<SuperAdminCustomerSupportDetailedView />} />
      <Route path="/superadmin/yoga/edit" element={<Superadmin_Edit_Yoga />} />
      {/* <Route
        path="/superadmin/yoga-history"
        element={<Superadmin_Edit_Yoga />}
      /> */}
      <Route path="/superadmin/yoga-history" element={<Yoga_history />} />

      <Route
        path="/superadmin/career-growth/art-drawing"
        element={<Superadmin_Art_Drawing />}
      />

      <Route
        path="/superadmin/career-growth/art-drawing/add"
        element={<Superadmin_Add_Art_Drawing />}
      />
      <Route path="/superadmin/sports-history" element={<Sports_History />} />
      {/* <Route
        path="/superadmin/student-yoga-history"
        element={<Yoga_history />}
      /> */}
      <Route
        path="/superadmin/yoga-history/detail"
        element={<Detail_Yoga_History />}
      />
      <Route
        path="/superadmin/sports-history/detail"
        element={<Detail_Sports_History />}
      />

      <Route
        path="/tuition/live-class/schedule"
        element={<Live_Class_Schedule_Student />}
      />

      <Route path="/liveClass/history" element={<Liveclass_history />} />

      <Route path="/no-result" element={<WellnessNoResult />} />
      <Route path="/superadmin/customer-support" element={<SuperAdminCustomerSupport />} />
      <Route path="/superadmin/skill-development" element={<SuperAdminSkillDevelopment />} />
      <Route path="/superadmin/skill-development/add" element={<SuperAdminSkillDevelopmentAdd />} />
      <Route path="/superadmin/skill-development/edit" element={<SuperAdminSkillDevelopmentEdit />} />
      <Route path="/superadmin/student-enquiry-support" element={<SuperAdminStudentEnquirySupport />} />
      <Route path="/superadmin/parent-enquiry-support" element={<SuperAdminParentEnquirySupport />} />
      <Route path="/superadmin/vendor-enquiry-support" element={<SuperAdminVendorEnquirySupport />} />
      <Route path="/superadmin/teacher-enquiry-support" element={<SuperAdminTeacherEnquirySupport />} />
    </Routes>
  );
}

export default AppRoutes;
