import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { registerStudentApi, loginStudentApi, forgotPasswordApi, resetPasswordApi, school_create, send_otp, verify_otp, resend_otp, school_delete, school_update, updateSchoolStatusApi, get_issue_list, create_customer_support, confirmForgotPasswordApi, get_customer_support,register_new_student, login_with_mobile, login_with_mobile_verify, student_complete_profile, customer_support_login, update_student_number, get_rewardPoint_history, get_Student_subject_list_api, get_Student_subject_syllabus_list_api, update_student_profile_image_api, get_referral_share, verify_referral_code,trail_period } from '../../api_services/apiService';

import {superadmin_deleteStudent} from "../../api_services/super_admin/apiService"

// Async thunk for student login
export const loginStudent = createAsyncThunk(
    'student/login',
    async (loginData, { rejectWithValue }) => {
        try {
            const response = await loginStudentApi(loginData);
            return response.data;  // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
);

// Async thunk for student registration
export const registerStudent = createAsyncThunk(
    'student/register',
    async (studentData, { rejectWithValue }) => {
        try {
            const response = await registerStudentApi(studentData);
            return response;  // Return the data in case of success
        } catch (error) {
            return rejectWithValue({message : error.message} || {message : 'Something went wrong!'} );
        }
    }
);  

export const completeProfile = createAsyncThunk(
    'student/completeProfile',
    async (profileData, { rejectWithValue }) => {
        try {
            const response = await student_complete_profile(profileData);
            return response;  // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error.message || { message: 'Something went wrong!' });
        }
    }
);

export const update_student_phone_number = createAsyncThunk(
    'student/update_student_phone_number',
    async (data, { rejectWithValue }) => {
        try {
             const response = await update_student_number(data);
        return response;
        } catch (error) {
            return rejectWithValue(error.message || { message : "Something went wrong!"})
        }
    }
)

export const update_student_profile_image_api_data = createAsyncThunk(
    'student/update_student_profile_image',
    async (data, { rejectWithValue }) => {
        try {
             const response = await update_student_profile_image_api(data);
        return response;
        } catch (error) {
            return rejectWithValue(error.message || { message : "Something went wrong!"})
        }
    }
)

export const login_with_mobile_otp = createAsyncThunk(
    'student/login_with_mobile_otp',
    async (data, { rejectWithValue }) => {
        try {
            const response = await login_with_mobile(data);
            return response;  // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error.message || error.response?.data || { message: 'Something went wrong!' });
        }
    }
)

export const login_with_mobile_otp_verify = createAsyncThunk(
    'student/login_with_mobile_verify',
    async (data, { rejectWithValue }) => {
        try {
            const response = await login_with_mobile_verify(data);
            return response;  // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const create_customer_support_data = createAsyncThunk(
    'customer/support/register',
    async (data, { rejectWithValue }) => {
        try {        
            const response = await create_customer_support(data);
            return response;  // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
);

// Async thunk for forgot password
export const forgotPassword = createAsyncThunk(
    'student/forgotPassword',
    async (email, { rejectWithValue }) => {
        try {
            const response = await forgotPasswordApi(email);
            return response;  // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error?.error || error?.message ||  { message: 'Something went wrong!' });
        }
    }
);

// confirm forogot password
export const confirmForgotPassword = createAsyncThunk(
    'student/confirmForgotPassword',
    async (data, { rejectWithValue }) => {
        try {
            const response = await confirmForgotPasswordApi(data);
            return response;  // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error?.error || error?.message || { message: 'Something went wrong!' });
        }
    }
)

// reset password
export const resetPassword = createAsyncThunk(
    'student/resetPassword',
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const response = await resetPasswordApi(id, data);
            return response.data; // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
);

// send otp
export const sendOtp = createAsyncThunk(
    'send otp',
    async (otp_data, { rejectWithValue }) => {
        try {
            const response = await send_otp(otp_data);
            return response.data;  // Return the data in case of success
        } catch (error) {
            console.error("sendOtp API Error:", error.response?.data || error.message); // Debugging
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
);

export const verifyOtp = createAsyncThunk(
    'verify otp',
    async (verify_otp_data, { rejectWithValue }) => {
        try {
            const response = await verify_otp(verify_otp_data);
            return response.data;  // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
);

export const resendOtp = createAsyncThunk(
    'resend otp',
    async (mobile_number, { rejectWithValue }) => {
        try {
            const response = await resend_otp(mobile_number);
            return response.data;  // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
);

// create school
export const schoolcreate = createAsyncThunk(
    'student/schoolcreate',
    async (school_data, { rejectWithValue }) => {
        try {
            const response = await school_create(school_data);
            return response; // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
);




// create school
export const schoolUpdate = createAsyncThunk(
    'student/schoolupdate',
    async (school_data, { rejectWithValue }) => {
        try {
            const response = await school_update(school_data);
            return response; // Return the data in case of success
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
);

export const updateSchoolStatus = createAsyncThunk(
  "school/updatestatus",
  async (adminData, { rejectWithValue }) => {
    try {
      const response = await updateSchoolStatusApi(adminData);
      return response.data
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Something went wrong!" }
      );
    }
  }
);

export const schoolDelete = createAsyncThunk(
  "school/delete",
  async ( id , { rejectWithValue }) => {
    try {
      const response = await school_delete(id); 
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }
);

export const get_issue_list_data = createAsyncThunk(
  "student/issue_list",
  async ( _ , { rejectWithValue }) => {
    try {
      const response = await get_issue_list(); 
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }
);

export const reg_students = createAsyncThunk(
  "student/reg_students",
  async ( data , { rejectWithValue }) => {
    try {
      const response = await register_new_student(data); 
      return response;
    } catch (error) {
      return rejectWithValue(error.message || error.response?.data || { message: "Something went wrong!" });
    }
  } 
);

//  CUSTOMER SUPPORT 

export const get_customer_support_tickets = createAsyncThunk(
    "student/get_customer_support_tickets",
    async ( data , { rejectWithValue }) => {
      try {
        const response = await get_customer_support(data); 
        return response.data;
      }catch {
        return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
      }
    }
)

export const login_customer_support = createAsyncThunk(
    "student/login_customer_support",
    async ( data , { rejectWithValue }) => {
      try {
        const response = await customer_support_login(data); 
        return response;
      }catch {
        return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
      }
    }
)

export const get_rewardpoints = createAsyncThunk(
    "student/get_reward_history",
    async ( data , { rejectWithValue }) => {        
        try {
            const response = await get_rewardPoint_history(data)
            return response.data
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const getSubjectChapters = createAsyncThunk(
    "student/get_subject_chapters",
    async ( data , { rejectWithValue }) => {
        try {
            const response = await get_Student_subject_syllabus_list_api(data)
            return response
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)


export const share_referral_code = createAsyncThunk(
    "student/generate_code",
    async ( _, {rejectWithValue }) => {
        try {
            const response = await get_referral_share()
            return response?.data
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)

export const verify_referral = createAsyncThunk(
    "student/verify_code",
    async ( data, {rejectWithValue }) => {
        try {
            const response = await verify_referral_code(data)
            return response?.data
        } catch (error) {
            return rejectWithValue(error)
        }
    }
)


export const trail_periods = createAsyncThunk(
    'student/trail_period',
    async (studentData, { rejectWithValue }) => {
        try {
            
            const response = await trail_period(studentData);
            // console.log("trail_periods response", response.data);
            return response.data;  // Return the data in case of success
        } catch (error) {
            return rejectWithValue({message : error.message} || {message : 'Something went wrong!'} );
        }1
    }
);  




const studentSlice = createSlice({
    name: 'student',
    initialState: {
        studentData: null,
        loading: false,       // For login
        reg_loading: false,   // For registration
        error: null,          // For login errors
        reg_error: null,      // For registration errors
        forgotPasswordMessage: null, // To handle forgot password messages
        forgotPassword_loading: false, // To handle forgot password loading
        forgotPassword_error: null, // To handle forgot password errors
        add_school_loading: null,
        add_School_error: null,
        otp_loading: false,   // For OTP loading
        otp_error: null,      // For OTP errors
        verify_otp_loading: false,
        verify_otp_error: null,
        resend_otp_loading: false,
        resend_otp_error: null,
        customerSupportData: null,
        customerSupport_loading: false,
        customerSupport_error: null,
        verifyChallenge_loading : false,
        rewardPointsLoading : false,
        rewardPointsData : null,
        rewardPointsError : null,
        chaptersLoading: false,
        chaptersError: null,
        chapters : null,
        referralShareLoading : false,
        referralShare : null,
        referralShareError : null,
        referralVerifyLoading : false,
        referralVerifyError : null,
        trail_periods_counts: null,

    },
    extraReducers: (builder) => {
        builder
        .addCase(schoolUpdate.pending, (state) => {
            state.loading = true;
        })
        .addCase(schoolUpdate.fulfilled, (state, action) => {
            state.loading = false;
            state.success = true;
        })
        .addCase(schoolUpdate.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload || "Something went wrong";
        })
        .addCase(schoolcreate.pending, (state) => {
            state.add_school_loading = true;
            state.add_School_error = null;
          })
          .addCase(schoolcreate.fulfilled, (state, action) => {
            state.add_school_loading = false;
            state.studentData = action.payload; 
            state.add_School_error = null;
          })
          .addCase(schoolcreate.rejected, (state, action) => {
            state.add_school_loading = false;
            state.add_School_error = action.payload || { message: 'Failed to create school.' };
          })
            // Register Student
            .addCase(registerStudent.pending, (state) => {
                state.reg_loading = true;
                state.reg_error = null;
            })
            .addCase(registerStudent.fulfilled, (state, action) => {
                state.reg_loading = false;
                state.studentData = action.payload;
                state.reg_error = null;
            })
            .addCase(registerStudent.rejected, (state, action) => {
                state.reg_loading = false;
                state.reg_error = action.payload || { message: 'Unknown error occurred during registration' };
            })
            // Login Student
            .addCase(loginStudent.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginStudent.fulfilled, (state, action) => {
                state.loading = false;
                state.studentData = action.payload;
                state.error = null;
            })
            .addCase(loginStudent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || { message: 'Login failed. Please try again.' };
            })
            // Forgot Password
            .addCase(forgotPassword.pending, (state) => {
                state.forgotPassword_loading = true;
                state.forgotPassword_error = null;
                state.forgotPasswordMessage = null;
            })
            .addCase(forgotPassword.fulfilled, (state, action) => {
                state.forgotPassword_loading = false;
                state.forgotPasswordMessage = action.payload || 'Password reset link sent!';
                state.forgotPassword_error = null;
            })
            .addCase(forgotPassword.rejected, (state, action) => {
                state.forgotPassword_loading = false;
                state.forgotPasswordMessage = null;
                state.forgotPassword_error = action.payload || { message: 'Failed to send reset link.' };
            })
            // confirm forgot password
            .addCase(confirmForgotPassword.pending, (state) => {
                state.forgotPassword_loading = true;
                state.forgotPassword_error = null;
            })
            .addCase(confirmForgotPassword.fulfilled, (state, action) => {
                state.forgotPassword_loading = false;
                state.forgotPassword_error = null;
            })
            .addCase(confirmForgotPassword.rejected, (state, action) => {
                state.forgotPassword_loading = false;
                state.forgotPassword_error = action.payload || { message: 'Failed to send reset link.' };
            })
            // send otp
            .addCase(sendOtp.pending, (state) => {
                state.otp_loading = true;
                state.otp_error = null;
            })
            .addCase(sendOtp.fulfilled, (state, action) => {
                state.otp_loading = false;
                state.studentData = action.payload;
                state.otp_error = null;
            })
            .addCase(sendOtp.rejected, (state, action) => {
                state.otp_loading = false;
                state.otp_error = action.payload || { message: 'Failed to send OTP.' };
            })
            // verify otp
            .addCase(verifyOtp.pending, (state) => {
                state.verify_otp_loading = true;
                state.verify_otp_error = null;
            })
            .addCase(verifyOtp.fulfilled, (state, action) => {
                state.verify_otp_loading = false;
                state.studentData = action.payload;
                state.verify_otp_error = null;
            })
            .addCase(verifyOtp.rejected, (state, action) => {
                state.verify_otp_loading = false;
                state.verify_otp_error = action.payload || { message: 'Failed to verify OTP.' };
            })
            // resend otp
            .addCase(resendOtp.pending, (state) => {
                state.resend_otp_loading = true;
                state.resend_otp_error = null;
            })
            .addCase(resendOtp.fulfilled, (state, action) => {
                state.resend_otp_loading = false;
                state.studentData = action.payload;
                state.resend_otp_error = null;
            })
            .addCase(resendOtp.rejected, (state, action) => {
                state.resend_otp_loading = false;
                state.resend_otp_error = action.payload || { message: 'Failed to verify OTP.' };
            })
            .addCase(get_issue_list_data.pending, (state) => {
                state.loading = true;
            })
            .addCase(get_issue_list_data.fulfilled, (state, action) => {
            state.loading = false;
            state.success = true;
            })
            .addCase(get_issue_list_data.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload || "Something went wrong";
            })          
            // Update the customer support cases
            .addCase(create_customer_support_data.pending, (state) => {
                state.customerSupport_loading = true;
                state.customerSupport_error = null;
            })
            .addCase(create_customer_support_data.fulfilled, (state, action) => {
                state.customerSupport_loading = false;
                state.customerSupportData = action.payload;
                state.customerSupport_error = null;
            })
            .addCase(create_customer_support_data.rejected, (state, action) => {
                state.customerSupport_loading = false;
                state.customerSupport_error = action.payload || { message: 'Failed to submit support request.' };
            })
            .addCase(get_customer_support_tickets.pending, (state) => {
                state.customerSupport_loading = true;
                state.customerSupport_error = null;
            })
            .addCase(get_customer_support_tickets.fulfilled, (state, action) => {
                state.customerSupport_loading = false;
                state.customerSupportData = action.payload;
                state.customerSupport_error = null;
            })
            .addCase(get_customer_support_tickets.rejected, (state, action) => {
                state.customerSupport_loading = false;
                state.customerSupport_error = action.payload || { message: 'Failed to fetch support tickets.' };
            })
             .addCase(reg_students.pending, (state) => {
                state.reg_students_loading = true;
                state.reg_students_error = null;
            })
            .addCase(reg_students.fulfilled, (state, action) => {
                state.reg_students_loading = false;
                state.studentData = action.payload;
                state.reg_students_error = null;
            })
            .addCase(reg_students.rejected, (state, action) => {
                state.reg_studentst_loading = false;
                state.reg_students_error = action.payload || { message: 'Failed to fetch support tickets.' };
            })
            .addCase(login_with_mobile_otp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(login_with_mobile_otp.fulfilled, (state, action) => {
                state.loading = false;
                state.studentData = action.payload;
                state.error = false;
            })
            .addCase(login_with_mobile_otp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
            })
            .addCase(login_with_mobile_otp_verify.pending, (state) => {
                state.verifyChallenge_loading = true;
                state.error = null;
            })
            .addCase(login_with_mobile_otp_verify.fulfilled, (state, action) => {
                state.verifyChallenge_loading = false;
                state.studentData = action.payload;
                state.error = false;
            })
            .addCase(login_with_mobile_otp_verify.rejected, (state, action) => {
                state.verifyChallenge_loading = false;
                state.error = action.payload || "Something went wrong";
            })
           .addCase(login_customer_support.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(login_customer_support.fulfilled, (state, action) => {
                state.loading = false;
                state.studentData = action.payload;
                state.error = false;
            })
            .addCase(login_customer_support.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
            })
            .addCase(get_rewardpoints.pending, (state) => {
                state.rewardPointsLoading = true;
                state.rewardPointsError = null;
            })
            .addCase(get_rewardpoints.fulfilled, (state, action) => {
                state.rewardPointsLoading = false;
                state.rewardPointsData = action.payload;
                state.rewardPointsError = false;
            })
            .addCase(get_rewardpoints.rejected, (state, action) => {
                state.rewardPointsLoading = false;
                state.rewardPointsError = action.payload;
            })
            .addCase(getSubjectChapters.pending, (state) => {
                state.chaptersLoading = true;
                state.chaptersError = null;
            })
            .addCase(getSubjectChapters.fulfilled, (state, action) => {
                state.chaptersLoading = false;
                state.chapters = action.payload;
                state.chaptersError = false;
            })
            .addCase(getSubjectChapters.rejected, (state, action) => {
                state.chaptersLoading = false;
                state.chaptersError = action.payload;
            })
            .addCase(update_student_profile_image_api_data.pending, (state) => {
                state.loading = true;
                state.success = false;
                state.error = null;
            })
            .addCase(update_student_profile_image_api_data.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.updatedProfileImage = action.payload;
            })
            .addCase(update_student_profile_image_api_data.rejected, (state, action) => {
                state.loading = false;
                state.success = false;
                state.error = action.payload?.message || 'Failed to update profile image';
            })
            .addCase(share_referral_code.pending, (state) => {
                state.referralShareLoading = true;
                state.referralShare = null;
                state.referralShareError = null;
            })
            .addCase(share_referral_code.fulfilled, (state, action) => {
                state.referralShareLoading = false;
                console.log("action", action?.payload)
                state.referralShare = action.payload?.share_messages?.web || "";
            })
            .addCase(share_referral_code.rejected, (state, action) => {
                state.referralShareLoading = false;
                state.referralShare = null;
                state.referralShareError = action.payload?.message || 'Failed to update profile image';
            })
            .addCase(verify_referral.pending, (state) => {
                state.referralVerifyLoading = true;
                state.referralShareError = null;
            })
            .addCase(verify_referral.fulfilled, (state, action) => {
                state.referralVerifyLoading = false;
            })
            .addCase(verify_referral.rejected, (state, action) => {
                state.referralVerifyLoading = false;
                state.referralVerifyError = action.payload?.message || 'Failed to update profile image';
            })
                .addCase(trail_periods.pending, (state) => {
                state.reg_loading = true;
                state.reg_error = null;
            })
            .addCase(trail_periods.fulfilled, (state, action) => {
                state.reg_loading = false;
                state.trail_periods_counts = action.payload;
                state.reg_error = null;
            })
            .addCase(trail_periods.rejected, (state, action) => {
                state.reg_loading = false;
                state.reg_error = action.payload || { message: 'Unknown error occurred during registration' };
            })




            


            
    },
});

export default studentSlice.reducer;