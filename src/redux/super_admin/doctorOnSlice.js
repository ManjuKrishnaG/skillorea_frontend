import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { get_doctor_speciality } from "../../api_services/super_admin/apiService"
import { create_ticket_doc, doc_get_history, doc_get_slots_by_date, doc_list_all_doc, doc_ticket_history, doctor_booking, get_doctor_details,  reject_slot } from "../../api_services/apiService"

export const get_speciality = createAsyncThunk(
    'doctor-on-call/get-speciality',
    async (_, { rejectWithValue }) => {
        try {
            const response = await get_doctor_speciality()
            return response.data
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
)

export const get_doctor_list = createAsyncThunk(
    'doctor-on-call/get-doctor-list',
    async (data, { rejectWithValue }) => {
        try {
            const response = await doc_list_all_doc(data)
            return response.data
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
)

export const book_doctor_slot = createAsyncThunk(
    'doctor-on-call/book-doctor-slot',
    async ( data, { rejectWithValue }) => {
        try {
            const response = await doctor_booking(data)
            if (response.status === 'error') {
                return rejectWithValue(response);
            }
            return response.data
        } catch (error) {
            throw rejectWithValue(error.response?.data || error?.message || { message: 'Something went wrong!' });
        }
    }
)

export const get_booked_details = createAsyncThunk(
    'doctor-on-call/get-booked-details',
    async ( _, { rejectWithValue }) => {
        try {
            const response = await doc_get_history()
            return response.data
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
)

export const doctor_details = createAsyncThunk(
    'doctor-on-call/doctor-details',
    async ( data, { rejectWithValue }) => {
        try {
            const response = await get_doctor_details(data)
            return response.data
        } catch (error) {
        return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }}
)

export const get_slots_date = createAsyncThunk(
    "doctor-on-call/get-slots-date",
    async (data, { rejectWithValue }) => {
        try {
            const response = await doc_get_slots_by_date(data)
            return response.data
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    
    }
)

export const reject_slot_by_student = createAsyncThunk(
    "doctor-on-call/reject-reject_slot_by_student",
    async (data, { rejectWithValue }) => {
        try {
            const response = await reject_slot(data)
            return response.data
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
)


export const create_ticket = createAsyncThunk(
    "doctor-on-call/create-ticket",
    async (data, { rejectWithValue }) => {
        try {
            const response = await create_ticket_doc(data)
            return response.data
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
)

export const get_ticket = createAsyncThunk(
    "doctor-on-call/get-ticket",
    async (data, { rejectWithValue }) => {
        try {
            const response = await doc_ticket_history(data)
            return response
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
        }
    }
)

const doctorSlice = createSlice({
    name: "doctorOnCall",
    initialState: {
        speciality: [],
        bookedDetails : null,
        totalPages : 0,
        doctor_details: null,
        loading: false,
        error: null,
        ticket_loading : false,
        ticket : null,
        totalPages : 0
    },
    extraReducers: (builder) => {
        builder
            .addCase(get_speciality.pending, (state) => {
                state.loading = true;
            })
            .addCase(get_speciality.fulfilled, (state, action) => {
                state.loading = false;
                state.speciality = action.payload;
            })
            .addCase(get_speciality.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(get_doctor_list.pending, (state) => {
                state.loading = true;
            })
            .addCase(get_doctor_list.fulfilled, (state, action) => {
                state.loading = false;
                state.doctors = action.payload;
            })
            .addCase(get_doctor_list.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(book_doctor_slot.pending, (state) => {
                state.loading = true;
            })
            .addCase(book_doctor_slot.fulfilled, (state, action) => {
                state.loading = false;
                state.bookedDetails = action.payload;
            })
            .addCase(book_doctor_slot.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(doctor_details.pending, (state) => {
                state.loading = true;
            })
            .addCase(doctor_details.fulfilled, (state, action) => {
                state.loading = false;
                state.doctor_details = action.payload;
            })
            .addCase(doctor_details.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(get_booked_details.pending, (state) => {
                state.loading = true;
            })
            .addCase(get_booked_details.fulfilled, (state, action) => {
                state.loading = false;
                state.bookedDetails = action.payload;
            })
            .addCase(get_booked_details.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(get_slots_date.pending, (state) => {
                state.loading = true;
            })
            .addCase(get_slots_date.fulfilled, (state, action) => {
                state.loading = false;
                state.slots = action.payload;
            })
            .addCase(get_slots_date.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(reject_slot_by_student.pending, (state) => {
                state.loading = true;
            })
            .addCase(reject_slot_by_student.fulfilled, (state, action) => {
                state.loading = false;
            })
            .addCase(reject_slot_by_student.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(create_ticket.pending, (state) => {
                state.ticket_loading = true;
            })
            .addCase(create_ticket.fulfilled, (state, action) => {
                state.ticket_loading = false;
                // state.ticket = action.payload
            })
            .addCase(create_ticket.rejected, (state, action) => {
                state.ticket_loading = false;
                state.error = action.payload;
            })
            .addCase(get_ticket.pending, (state) => {
                state.ticket_loading = true;
            })
            .addCase(get_ticket.fulfilled, (state, action) => {
                // console.log("Ticketr from redux",action.payload)
                state.ticket_loading = false;
                state.ticket = action.payload?.data
                state.totalPages = action.payload?.totalPages
            })
            .addCase(get_ticket.rejected, (state, action) => {
                state.ticket_loading = false;
                state.error = action.payload;
            })
    }
})

export default doctorSlice.reducer