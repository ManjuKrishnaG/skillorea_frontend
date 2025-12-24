import * as Yup from 'yup';

export const consultationSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string()
    .matches(/^[6-9]\d{9}$/, 'Invalid phone number')
    .required('Phone number is required'),
  date: Yup.date().required('Date is required'),
  time: Yup.date().required('Time is required'),
  speciality: Yup.string().required('Specialty is required'),
  illness: Yup.string().required('Illness is required'),
  note: Yup.string().required('Note is required'),
});
