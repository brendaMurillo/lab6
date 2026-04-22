export const validateStudent = (student, existingStudents = [], editingId = null) => {
  const errors = {};

  const name = student.name?.trim() || "";
  const studentId = student.studentId?.trim() || "";
  const major = student.major?.trim() || "";

  const age = Number(student.age);
  const gpa = Number(student.gpa);
  const units = Number(student.units);
  const graduationYear = Number(student.graduationYear);
  const unpaidDues = Number(student.unpaidDues);

  if (!name) {
    errors.name = "Name is required";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (!studentId) {
    errors.studentId = "Student ID is required";
  } else {
    const duplicateStudent = existingStudents.find(
      (s) =>
        s.studentId.trim().toLowerCase() === studentId.toLowerCase() &&
        s.id !== editingId
    );

    if (duplicateStudent) {
      errors.studentId = "Student ID must be unique";
    }
  }

  if (student.age === "" || student.age === null || student.age === undefined) {
    errors.age = "Age is required";
  } else if (Number.isNaN(age)) {
    errors.age = "Age must be a number";
  } else if (age < 16 || age > 100) {
    errors.age = "Age must be between 16 and 100";
  }

  if (student.gpa === "" || student.gpa === null || student.gpa === undefined) {
    errors.gpa = "GPA is required";
  } else if (Number.isNaN(gpa)) {
    errors.gpa = "GPA must be a number";
  } else if (gpa < 0 || gpa > 4) {
    errors.gpa = "GPA must be between 0.0 and 4.0";
  }

  if (!major) {
    errors.major = "Major is required";
  }

  if (student.units === "" || student.units === null || student.units === undefined) {
    errors.units = "Units are required";
  } else if (Number.isNaN(units)) {
    errors.units = "Units must be a number";
  } else if (units < 0 || units > 24) {
    errors.units = "Units must be between 0 and 24";
  }

  if (
    student.graduationYear === "" ||
    student.graduationYear === null ||
    student.graduationYear === undefined
  ) {
    errors.graduationYear = "Graduation year is required";
  } else if (Number.isNaN(graduationYear)) {
    errors.graduationYear = "Graduation year must be a number";
  } else if (graduationYear < 2024 || graduationYear > 2035) {
    errors.graduationYear = "Graduation year must be between 2024 and 2035";
  }

  if (
    student.unpaidDues === "" ||
    student.unpaidDues === null ||
    student.unpaidDues === undefined
  ) {
    errors.unpaidDues = "Unpaid dues are required";
  } else if (Number.isNaN(unpaidDues)) {
    errors.unpaidDues = "Unpaid dues must be a number";
  } else if (unpaidDues < 0) {
    errors.unpaidDues = "Unpaid dues cannot be negative";
  }

  return errors;
};

export const getEmptyStudent = () => ({
  id: "",
  name: "",
  studentId: "",
  age: "",
  gpa: "",
  major: "",
  units: "",
  graduationYear: "",
  unpaidDues: "",
});