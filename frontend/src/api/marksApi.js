import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api/marks"
});

export const getSubjectsAPI = (branch, semester) => {
  return api.get("/subjects", {
    params: { branch, semester }
  });
};

export const uploadMarksAPI = (roll, branch, semester, marks) => {
  return api.post("/upload", marks, {
    params: { roll, branch, semester }
  });
};
