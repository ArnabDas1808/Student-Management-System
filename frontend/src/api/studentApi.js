import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api/students"
});

export const fetchStudentByRoll = (roll) =>
  api.get(`/get/${roll}`);

export const updateStudent = (data) =>
  api.put("/update", data);
