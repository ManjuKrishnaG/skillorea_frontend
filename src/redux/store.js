// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import studentReducer from '../redux/student/studentSlice';
import gradeReducer from './super_admin/gradesuperadminSlice';
import schoolReducer from './super_admin/schoolSlice';
import subjectReducer from './super_admin/subject_syllabus_Slice';
import superAdminStudentReducer from './super_admin/superadmin_getAllStudent';
import testReducer from './student/testSlice';
import AdminSliceReducer from './student/adminSlice'
import languageReducer from './student/languageSlice';
import TeacherSliceReducer from './super_admin/teacherSlice'
import videoSliceReducer from './super_admin/artdrawingSlice'
import skillsReducer from "./super_admin/skill_developmentSlice"
import governmentSlice from './student/govexamSlice'
import yogaSlice from './student/yogaSlice'
import GkSliceReducer from "./super_admin/generakKnowlegeSlice"
import wellnessSlice from './super_admin/wellnessSlice';
import customerSupportsSlice from './super_admin/customerSupportSuperAdminSlice';
import wellnessStudentSlice from './student/bookingSlice';
import studentDashboardReducer from './student/student_dashboard_Slice';
import loginaAtivitySlice from './student/loginActivitySlice'
import doctorSlice from './super_admin/doctorOnSlice'
import menureducer from './super_admin/menuSlice'
import userActivityReducer from './student/userActivity'
import vendorSlice from './super_admin/vendorSlice'
import mouSlice from './super_admin/moulistSlice'
import ai_supportReducer from "./student/ai_support_slice"
import liveClassReducer from "./student/liveClassSlice"
import  encryptedSubjectReducer from "./student/encryptedSubjectSlice"
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import persistchapterTestSlice from "./student/persistChapterTestSlice"
import GovernmentSlice from './super_admin/governmentExamSlice';



const persistConfig = {
  key: "encryptedSubject",
  storage,
};

const persistChapterTestConfig = {
  key: "encryptedChapterTest",
  storage,
};


const persistedEncryptedSubjectReducer = persistReducer(
  persistConfig,
  encryptedSubjectReducer
);


const persistedChapterTestReducer = persistReducer(
  persistChapterTestConfig,
  persistchapterTestSlice
);

const store = configureStore({
  reducer: {
    student: studentReducer,
    grade:gradeReducer,
    school:schoolReducer,
    subject:subjectReducer,
    superAdminStudent:superAdminStudentReducer,
    studentTest:testReducer,
    admin_list:AdminSliceReducer,
    language: languageReducer,
    Academic_Coordinator:TeacherSliceReducer,
    artsdrawingvideo:videoSliceReducer,
    skills: skillsReducer,
    governmentExams:governmentSlice,
    yogaVideos:yogaSlice,
    gkList:GkSliceReducer,
    wellness:wellnessSlice,
    customerSupportsReports: customerSupportsSlice,
    vendor:vendorSlice,
    historyWellness:wellnessStudentSlice,
    student_dashboard: studentDashboardReducer,
    loginActivities:loginaAtivitySlice,
    doctorOnCall:doctorSlice,
    menu:menureducer,
    userActivity: userActivityReducer,
    liveClass : liveClassReducer,
    governmentExam:GovernmentSlice,
    
    
    moulist:mouSlice,

    aiSupport:ai_supportReducer,
       encryptedSubject: persistedEncryptedSubjectReducer,
        persistChapterTest: persistedChapterTestReducer,




  },
});
export const persistor = persistStore(store);


export default store;