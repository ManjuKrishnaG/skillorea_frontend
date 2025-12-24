import * as Yup from 'yup';

export const emailValidationSchema = Yup.string()
  .email('Invalid email format') // Built-in email validation for correct format
  .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Invalid email format') // Custom regex for general email format
  .required('Email is required'); // Ensures the field is not empty

  // Reusable schema for mobile number
export const mobileNumberValidationSchema = Yup.string()
  .matches(/^[6789]\d{9}$/, 'Mobile number must start with 6, 7, 8, or 9 and be exactly 10 digits')
  .required('Mobile number is required');




    // Reusable schema for password validation
    export const passwordValidationSchema = Yup.string()
    .min(8, 'Password must be at least 8 characters long')
    .max(15, 'Password must not exceed 15 characters')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/\d/, 'Password must contain at least one number')
    .matches(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character')
    .required('Password is required');
  

    export const admin_registration_Validation_Schema = Yup.object({
      admin_name: Yup.string().required('Admin name is required'),
      email: emailValidationSchema,
      phone_number: mobileNumberValidationSchema.required('Phone number is required'),
      country_name: Yup.string().required('Country name is required'),
      state_name: Yup.string().required('State name is required'),
      city_name: Yup.string().required('City name is required'),
      address: Yup.string().required('Address is required'),
      password: passwordValidationSchema,
      confirm_password: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
        .required('Confirm password is required'),
      role_id: Yup.string().required('Role ID is required'),
      status: Yup.string().required('Status is required'),
      pincode: Yup.string().required('pincode is required'),
    });
    



export const admin_updation_Validation_Schema = Yup.object({
  adminname: Yup.string().required('Student name is required'),
  email: emailValidationSchema,
  phone_number: mobileNumberValidationSchema.required('Student mobile number is required'),
  country_name:Yup.string().required('Country name is required'),
  state_name:Yup.string().required('State name is required'),
  city_name:Yup.string().required('City name is required'),  
  address:Yup.string().required('Country name is required') ,
  password: passwordValidationSchema ,
  role_name:Yup.string().required('Student board is required'),
  status: Yup.mixed().oneOf(["2", "1"]).required('Status is required'),
  _id:Yup.string().required('Admin ID is required'),
});




export const schoolupdationValidationSchema = Yup.object().shape({
  school_name: Yup.string().required("School name is required"),
  country_id: Yup.string().required("Country ID is required"),
  country_name: Yup.string().required("Country name is required"),
  state_id: Yup.string().required("State ID is required"),
  state_name: Yup.string().required("State name is required"),
  city_id: Yup.string().required("City ID is required"),
  city_name: Yup.string().required("City name is required"),
  board_name: Yup.string().required("Board name is required"),
  school_address: Yup.string().required("School address is required"),
  status: Yup.number()
    .required("Status is required")
    .oneOf([1, 2], "Status must be either  (Active) or (Inactive)"),
});

