import * as Yup from 'yup';

export const emailValidationSchema_old = Yup.string()
  .email('Invalid email format') // Built-in email validation for correct format
  .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Invalid email format') // Custom regex for general email format
  .required('Email is required'); // Ensures the field is not empty


export const emailValidationSchema = Yup.string()
  .email('Invalid email format') // Standard email structure check
  .matches(
    /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/, 
    'Invalid email domain (use a valid email format with lowercase letters only)'
  )
  .test(
    'valid-tld',
    'Only specific domains are allowed (.com, .org, .net, .in, .co.in)',
    (value) => {
      if (!value) return false;

      // Extract domain part
      const domain = value.split('@')[1]?.toLowerCase() || '';

      // Define allowed TLDs
      const allowedTlds = ['com', 'org', 'net', 'in', 'co.in'];

      // Match end of domain against allowed TLDs
      return allowedTlds.some((tld) => domain.endsWith(tld));
    }
  )
  .required('Email is required');
// Reusable schema for mobile number
export const mobileNumberValidationSchema = Yup.string()
  .matches(/^[0-9]{10}$/, 'Mobile number must be 10 digits')
  .required('Mobile number is required');

// Reusable schema for password validation
export const passwordValidationSchema = Yup.string()
  .min(8, 'Password must be at least 8 characters long')
  .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .matches(/\d/, 'Password must contain at least one number')
  .matches(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character')
  .required('Password is required');




// Reusable image validation schema
export const imagevalidation = Yup.mixed()
  .required("File upload is required")
  .test("fileSize", "File size must be less than 2MB", (value) => {
    return value && value.size <=4  * 1024 * 1024; // 2MB
  })
  .test("fileType", "Only JPG, JPEG, PNG formats are allowed", (value) => {
    return (
      value &&
      ["image/jpeg", "image/jpg", "image/png"].includes(value.type)
    );
  });

export const fileValidator = Yup.mixed()
  .required("File upload is required")
  .test("fileSize", "File size must be less than 50MB", (value) => {
    return value && value.size <= 50 * 1024 * 1024; // 50MB
  })
  .test("fileType", "Only PDF format is allowed", (value) => {
    return value && value.type === "application/pdf";
  });

// Main form validation schema
export const subject_create_Validation_Schema = Yup.object({
  title: Yup.string().required("Title is required"),
  studentGrade: Yup.string().required("Student grade is required"),
  studentBoarded: Yup.string().required("Student Board is required"),
  fileUploadImg: imagevalidation, // Using the image validation here
});

export const chapter_create_Validation_Schema = Yup.object({
   grade: Yup.string().required("Grade is required"),
  board: Yup.string().required("Student board is required"),
  subjectName: Yup.array()
  .of(Yup.string().required("Subject name cannot be empty"))
  .min(1, "At least one subject is required")
  .required("Subject list is required"),
  chapterName: Yup.string().required("Chapter Name is required"),
     chapterNumber: Yup.number()
  .typeError("Only numbers are allowed")
  .required("Chapter Name is required"),

  // sub_title: Yup.string().required("Sub Title is required"),
 

  sub_heading: Yup.string().required("Sub heading is required"),
  // school_name: Yup.string().required("School name is required"),
  question_answerFiles: fileValidator, // Using the image validation here
  // question_answerFiles: imagevalidation, // Using the image validation here
});

export const question_Validation_Schema = Yup.object({
  board_id: Yup.string().required("Student board is required"),
  grade_id: Yup.string().required("Student Grade is required"),
  subject_id: Yup.string().required("Subject Name is required"),
  chapter_id: Yup.string().required("Chapter Name is required"),
  questions: Yup.array()
    .of(Yup.object()) // Changed from Yup.string() to Yup.object()
    .min(1, "At least one question is required")
    .required("Question Field is required"),
});

export const question_list_Validation_Schema1 = Yup.object({   
  question: Yup.string().required("Question is required"),
  questionType: Yup.string().required("Please select a question type"),
  answer: Yup.string().required("Answer is required"),
  keyPoints: Yup.string().when("questionType", {
    is: (type) => ["Fill in the Blanks", "Short Answer", "Long Answer", "Matching"].includes(type),
    then: (schema) => schema.required("Key points are required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  mark: Yup.number().min(1, "Mark should be at least 1").max(20, "Max mark is 20").required("Mark is required"),   
})

export const question_list_Validation_Schema = Yup.object({
  question: Yup.string().required("Question is required"),
  questionType: Yup.string().required("Please select a question type"),
  correctAnswer: Yup.string().when("questionType", {
    is: (type) => ["Short Answer", "Long Answer"].includes(type),
    then: (schema) => schema.required("Answer is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  answerKeyword: Yup.string().when("questionType", {
    is: (type) => ["Short Answer", "Long Answer"].includes(type),
    then: (schema) => schema.required("Key points are required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  options: Yup.array().when("questionType", {
    is: "MCQ",
    then: (schema) =>
      schema
        .of(Yup.string().required("Each option is required"))
        .min(2, "At least two options are required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  correctOptionIndex: Yup.number().when("questionType", {
    is: "MCQ",
    then: (schema) => schema.required("Select a correct answer"),
    otherwise: (schema) => schema.notRequired(),
  }),
  trueFalseAnswer: Yup.string().when("questionType", {
    is: "True/False",
    then: (schema) => schema.required("Please select True or False"),
    otherwise: (schema) => schema.notRequired(),
  }),
  mark: Yup.number()
    .min(1, "Mark should be at least 1")
    .max(20, "Max mark is 20")
    .required("Mark is required"),
});


export const teacher_registration_Validation_Schema = Yup.object({
  teacher_name: Yup.string().required('Teacher name is required'),
  gender: Yup.string().required('Gender is required'),
  date_of_birth: Yup.string().required('Date of birth is required'),
  date_of_joining: Yup.string().required('Date of joining is required'),
  department: Yup.string().required('Department is required'),
  designation: Yup.string().required('Designation is required'),
  address: Yup.string().required('Address is required'),
  email: emailValidationSchema,
  phone_number: mobileNumberValidationSchema.required('Phone number is required'),
  // slot_time: Yup.string().required('slot time is required'),
  // grade: Yup.string().required('grade name is required'),
  // subject: Yup.string().required('subject is required'),
  // board: Yup.string().required('board is required'),
  // country_name: Yup.string().required('Country name is required'),
  // state_name: Yup.string().required('State name is required'),
  // city_name: Yup.string().required('City name is required'),
  // status: Yup.string().required('Status is required'),
  // pincode: Yup.string().required('pincode is required'),
  // profile_image: imagevalidation,
});



export const acRegValidationSchema = Yup.object().shape({
  teacher_name: Yup.string().required("Teacher name is required"),
  gender: Yup.string()
    .required("Gender is required"),
  email: emailValidationSchema,
  teacher_mobile: Yup.string()
    .matches(/^[6-9]\d{9}$/, 'Mobile number must start with 6-9 and be 10 digits long')
    .required('Mobile number is required'),
  address: Yup.string().required("Address is required"),
  boardId: Yup.string().required("Board is required")
});