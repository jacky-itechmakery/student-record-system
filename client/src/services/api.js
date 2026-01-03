import axios from 'axios';

const API_URL = 'http://localhost:5000/api/students';
const ATTENDANCE_URL = 'http://localhost:5000/api/attendance';

export const getStudents = () => axios.get(API_URL);
export const getStudent = (id) => axios.get(`${API_URL}/${id}`);
export const createStudent = (data) => axios.post(API_URL, data);
export const updateStudent = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteStudent = (id) => axios.delete(`${API_URL}/${id}`);
export const importStudents = (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return axios.post(`${API_URL}/import`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
};

export const getAttendance = (date) => axios.get(`${ATTENDANCE_URL}?date=${date}`);
export const updateAttendance = (data) => axios.post(ATTENDANCE_URL, data);
