import { request } from "./http.js";

export const login = (username, password) => request("/auth/login", { method: "POST", body: { username, password } });
export const createUser = (user) => request("/auth/users", { method: "POST", body: user });

export const listStudents = () => request("/students");
export const createStudent = (student) => request("/students", { method: "POST", body: student });
export const deleteStudent = (id) => request(`/students/${id}`, { method: "DELETE" });
export const getStudent = (id) => request(`/students/${id}`);
export const enroll = (studentId, courseId) => request(`/students/${studentId}/courses/${courseId}`, { method: "POST" });
export const notifications = (studentId) => request(`/students/${studentId}/notifications`);

export const listCourses = () => request("/courses");
export const createCourse = (course) => request("/courses", { method: "POST", body: course });
export const deleteCourse = (id) => request(`/courses/${id}`, { method: "DELETE" });

export const listMarks = () => request("/marks");
export const report = (studentId) => request(`/marks/report/${studentId}`);
export const addMarks = (marks) => request("/marks", { method: "POST", body: marks });
export const updateScore = (id, value) => request(`/marks/${id}/score?value=${encodeURIComponent(value)}`, { method: "PATCH" });
