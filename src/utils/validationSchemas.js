// src/utils/validationSchemas.js
import * as Yup from 'yup';

// Reusable schema for email
// export const emailValidationSchema = Yup.string()
//   .email('Invalid email format') // Built-in email validation for correct format
//   // .matches(/^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|outlook\.com)$/, 'Email must be from Gmail, Yahoo, or Outlook domain') // Custom regex for the specified domains
//   .matches(/^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|outlook\.com)$/, 'Invalid email format') // Custom regex for the specified domains
//   .required('Email is required'); // Ensures the field is not empty

// const studentNameValidationSchema = Yup.string()
//   .matches(/^[A-Za-z]+( [A-Za-z]+)*$/, 'Only letters and spaces allowed')
//   .min(3, 'Last name must be at least 3 characters')
//   .required('Student last name is required');

  // Validation for student first name (only letters & spaces, min 3 characters)
// Validation for student first name (only letters & spaces, min 3 characters)
// rekhacode
const studentNameValidationSchema = Yup.string()
  .matches(/^[A-Za-z]+(?: [A-Za-z]+)*\s*$/, 'Student First Name must contain only letters and spaces between words.')
  .matches(/^[^@]*$/, 'Special characters like "@" are not allowed.')
  .min(3, 'Student First Name must be at least 3 characters long.')
  .required('Name is required');

// Validation for student last name (only letters, no spaces, min 3 characters)
// const studentLastNameValidationSchema = Yup.string()
//   .matches(/^[A-Za-z]+(?: [A-Za-z]+)*$/, 'Only letters & spaces, min 3 chars, no leading/trailing spaces.')
//   .min(3, 'Last Name must be at least 3 characters long.')
//   .required('Student last name is required');


// const studentLastNameValidationSchema = Yup.string()
//   .matches(
//     /^(?:[A-Za-z]{1,3})(?: [A-Za-z]{1,3}){0,2}$/, 
//     'Only letters & spaces allowed. Up to 3 words, each 1-3 characters long.'
//   )
//   .required('Student last name is required');

// rekhacode
const studentLastNameValidationSchema = Yup.string()
  .matches(
    /^(?:[A-Za-z]{1,150})(?: [A-Za-z]{3,150}){0,2}$/, 
    'Only letters & spaces allowed. Up to 3 words, each 1-3 characters long.'
  )
  .matches(/^[^@]*$/, 'Special characters like "@" are not allowed.')
  .required('Student last name is required');





export const emailValidationSchemaold = Yup.string()
  .email('Invalid email format') // Built-in email validation for correct format
  .matches(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/, 'Email must only contain lowercase letters') // Custom regex for lowercase only
  .required('Email Address is required'); // Ensures the field is not empty

export const emailValidationSchema = Yup.string()
  .email('Invalid email format')
  .matches(
    /^(?!\.)[A-Za-z0-9._%+-]+(?<!\.)@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/i,
    'Email cannot start with, end with, or contain consecutive dots'
  )
  .transform((value) => value ? value.toLowerCase().trim() : value)
  .test(
    'is-allowed-domain',
    'Invalid email domain (use allowed domains like gmail.com, yahoo.com, etc.)',
    (value) => {
      if (!value) return true;
      
      const allowedDomains = [
        'cogniitec.com',
        'gmail.com',
        'outlook.com',
        'yahoo.com',
        'hotmail.com',
        'icloud.com',
        'aol.com',
        'protonmail.com',
        'zoho.com',
        'live.com',
        'edu.com',
        'gov.in',
        'ac.in',
        'kovaitechnidhi.com', // Just the domain, not the full email
      ];
      
      const emailParts = value.split('@');
      if (emailParts.length !== 2) return false;

      const emailDomain = emailParts[1].toLowerCase();

      return allowedDomains.some((domain) => {
        if (domain.startsWith('*.')) {
          const baseDomain = domain.substring(2);
          return emailDomain.endsWith(baseDomain);
        }
        return emailDomain === domain;
      });
    }
  )
  .required('Email Address is required');

export const emailValidationSchemaParent = Yup.string()
  .email('Invalid email format')
  .matches(
    /^(?!\.)[A-Za-z0-9._%+-]+(?<!\.)@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/i,
    'Email cannot start with, end with, or contain consecutive dots'
  )
  .transform((value) => value ? value.toLowerCase().trim() : value)
  .test(
    'is-allowed-domain',
    'Invalid email domain (use allowed domains like gmail.com, yahoo.com, etc.)',
    (value) => {
      if (!value) return true;
      const allowedDomains = [
        'cogniitec.com',
        'gmail.com',
        'outlook.com',
        'yahoo.com',
        'hotmail.com',
        'icloud.com',
        'aol.com',
        'protonmail.com',
        'zoho.com',
        'live.com',
        'edu.com',
        'gov.in',
        'ac.in',
        '*.ac.in',
      ];
      
      const emailParts = value.split('@');
      if (emailParts.length !== 2) return false;

      const emailDomain = emailParts[1].toLowerCase();

      return allowedDomains.some((domain) => {
        if (domain.startsWith('*.')) {
          const baseDomain = domain.substring(2);
          return emailDomain.endsWith(baseDomain);
        }
        return emailDomain === domain;
      });
    }
  )
  .required('Parent email is required');

// Reusable schema for password validation
export const passwordValidationSchema = Yup.string()
  .min(8, 'Password must be at least 8 characters long')
  .test(
    'password-requirements',
    'Password must be at least 8 characters long, contain an uppercase letter, a lowercase letter, a number, and a special character',
    (value) =>
      /[A-Z]/.test(value) && // At least one uppercase letter
      /[a-z]/.test(value) && // At least one lowercase letter
      /\d/.test(value) && // At least one number
      /[!@#$%^&*(),.?":{}|<>]/.test(value) // At least one special character
  )
  .required('Password is required');


// Reusable schema for mobile number
export const mobileNumberValidationSchema = Yup.string()
  .matches(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit mobile number starting with 6-9")
  .required("Phone number is required")

// export const mobileNumberValidationSchema = Yup.string()
//   .matches(/^[6789]\d{9}$/, 'Mobile number must start with 6, 7, 8, or 9 and be exactly 10 digits')
//   .required('Mobile number is required');


// Reusable schema for required fields
export const requiredFieldValidation = Yup.string().required('This field is required');

// Reusable schema for selecting a gender
export const genderValidation = Yup.string().required('Gender is required');

// Reusable schema for student grade
export const studentGradeValidation = Yup.string().required('Student grade is required');

// You can also create a more complex one using the reusable pieces:
export const student_registration_Validation_Schema = Yup.object({
  student_name: studentNameValidationSchema,
  student_last_name: studentLastNameValidationSchema,
  student_email: emailValidationSchema,
  parent_email: emailValidationSchema,
  student_mobile_number: Yup.string()
    .matches(/^[6-9]\d{9}$/, 'Student mobile number must start with 6-9 and be 10 digits long')
    .required('Mobile number is required'),
  parent_mobile_number: Yup.string()
    .matches(/^[6-9]\d{9}$/, 'Parent mobile number must start with 6-9 and be 10 digits long')
    .required('Parent mobile number is required'),
  // gender: genderValidation,
  country_name:Yup.string().required('Country name is required'),
  state_name:Yup.string().required('State name is required'),
  city_name:Yup.string().required('City name is required'),  
  school_name:Yup.string().required('School name is required'),  
  student_grade_name: studentGradeValidation,
  student_board_name:Yup.string().required('Student board is required'),
  terms_and_conditions: Yup.boolean()
        .oneOf([true], "You must accept the Terms and Conditions") ,
  medium: Yup.string()
    .required('Medium is required')
    .test(
      'is-english-medium',
      'Please choose English, as Tamil Medium is under development',
      (value) => value !== 'Tamil Medium'
    ),
  password: passwordValidationSchema 
});

// student login validation
export const student_login_validation_Schema=Yup.object({
    email: emailValidationSchema,
    password: passwordValidationSchema,
    
});

// forgot password email validation
export const forgot_password_email_validation_Schema=Yup.object({student_email: emailValidationSchema})

// forgot password mobile validation
// export const forgot_password_mobile_validation_Schema=Yup.object({mobile_number: mobileNumberValidationSchema})


//otp validation 
// export const send_otp_validation_Schema=Yup.object({student_mobile_number: mobileNumberValidationSchema})

// OTP validation schema (6 digits)
export const otp_verification_Schema = Yup.object({
  otp: Yup.string()
    .length(6, 'OTP must be exactly 6 digits')
    .matches(/^[0-9]{6}$/, 'OTP must be a 6-digit number')
    .required('OTP is required'),
});



// add school form validation
export const add_school_validation_Schema=Yup.object({  
    school_name:Yup.string().required('School name is required'),      
    // country_name:Yup.string().required('Country name is required'),      
    // state_name:Yup.string().required('State name is required'),       
    // city_name:Yup.string().required('City name is required'),
})


// reset password validation
export const reset_password_validation_Schema=Yup.object({
  newPassword: passwordValidationSchema,
  confirmPassword: Yup.string()
  .oneOf([Yup.ref('newPassword'), null], 'Passwords must match') // Check if confirmPassword matches newPassword
  .required('Confirm Password is required')
})


export const superadmin_login_validation_Schema=Yup.object({
  email: emailValidationSchema,
  password: passwordValidationSchema 
});


export const gradeValidationSchema = Yup.object().shape({
  grade_name: Yup.string()
    .matches(/^(6th|7th|8th|9th|10th|11th|12th) standard$/, 'Grade must be between "6th standard" and "12th standard".')
    .required('Grade is required'),
    description: Yup.string().optional(),
});



export const schoolvalidationSchema = Yup.object().shape({
  school_name: Yup.string().required("School name is required"),
  board_name:Yup.string().required("Board name is required"),
  city_name: Yup.string().required("City name is required"),
  city_id: Yup.string()
    .required("City ID is required"),
    // school_address: Yup.string().required("School address is required"),
});

export const studentRegistrationSchema = Yup.object().shape({
  first_name: Yup.string().required("First name is required"),
  second_name: Yup.string()
  .matches(/^[A-Za-z]+(?: [A-Za-z]+)*$/, 'Last name must contain only letters and spaces between words.')
  .required("Last name is required"),
  student_email:emailValidationSchema,
    password: Yup.string()
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{8,}$/,
      "Password must be at least 8 characters long, contain one uppercase, one lowercase, and one special character"
    )
    .required("Password is required"),
  student_mobile_number:  Yup.string()
    .matches(/^[6-9]\d{9}$/, 'Student mobile number must start with 6-9 and be 10 digits long')
    .required('Mobile number is required')  
});


// Reusable image validation schema
export const imagevalidation = Yup.mixed()
  .required("File upload is required")
  .test("fileSize", "File size must be less than 2MB", (value) => {
    return value && value.size <= 2 * 1024 * 1024; // 2MB
  })
  .test("fileType", "Only JPG, JPEG, PNG formats are allowed", (value) => {
    return (
      value &&
      ["image/jpeg", "image/jpg", "image/png"].includes(value.type)
    );
  });

// Main form validation schema
export const subject_create_Validation_Schema = Yup.object({
  title: Yup.string().required("Title is required"),
  studentGrade: Yup.string().required("Student grade is required"),
  studentBoarded: Yup.string().required("Student Board is required"),
  fileUploadImg: imagevalidation, // Using the image validation here
});

export const create_customer_support_Schema = Yup.object({
  name: studentNameValidationSchema, 
  email: emailValidationSchema,
  mobile: Yup.string()
    .matches(/^[6-9]\d{9}$/, 'Student mobile number must start with 6-9 and be 10 digits long')
    .required('Mobile number is required'),
  issue: Yup.string().required("Issue is required"),
  message: Yup.string()
    .max(200, "Message must be at most 500 characters long")
    .required("Message is required"),
});


export const login_customer_support_validation_schema = Yup.object({
  name: studentNameValidationSchema, 
  email: emailValidationSchema,
  mobile: Yup.string()
    .matches(/^[6-9]\d{9}$/, 'Student mobile number must start with 6-9 and be 10 digits long')
    .required('Mobile number is required'),
  message: Yup.string()
    .max(200, "Message must be at most 500 characters long")
    .required("Message is required"),
});

export const student_profile_update_Schema = Yup.object({
  parent_email: emailValidationSchemaParent,
  parent_mobile_number: mobileNumberValidationSchema,
  country_name:Yup.string().required('Country name is required'),
  state_name:Yup.string().required('State name is required'),
  city_name:Yup.string().required('City name is required'),  
  school_name:Yup.string().required('School name is required'),  
  student_grade_name: studentGradeValidation,
  student_board_name:Yup.string().required('Student board is required'),
  // medium: Yup.string()
  //   .required('Medium is required')
  //   .test(
  //     'is-english-medium',
  //     'Please choose English, as Tamil Medium is under development',
  //     (value) => value !== 'Tamil Medium'
  //   ),
});



export const login_with_mobile_otp_validationSchema = Yup.object({
  phoneNumber : mobileNumberValidationSchema
})