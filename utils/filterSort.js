import {
  getAcademicStanding,
  getRegistrationHold,
  getRiskLevel,
} from "./derived";

export const processStudents = (
  students,
  searchText = "",
  sortBy = "name-asc",
  filters = {}
) => {
  let result = [...students];

  const query = searchText.trim().toLowerCase();

  if (query) {
    result = result.filter((student) => {
      return (
        student.name?.toLowerCase().includes(query) ||
        student.studentId?.toLowerCase().includes(query) ||
        student.major?.toLowerCase().includes(query)
      );
    });
  }

  if (filters.major && filters.major !== "All") {
    result = result.filter((student) => student.major === filters.major);
  }

  if (filters.standing && filters.standing !== "All") {
    result = result.filter(
      (student) => getAcademicStanding(student) === filters.standing
    );
  }

  if (filters.holdOnly) {
    result = result.filter((student) => getRegistrationHold(student));
  }

  if (filters.risk && filters.risk !== "All") {
    result = result.filter((student) => getRiskLevel(student) === filters.risk);
  }

  result.sort((a, b) => {
    switch (sortBy) {
      case "name-asc":
        return a.name.localeCompare(b.name);

      case "name-desc":
        return b.name.localeCompare(a.name);

      case "gpa-desc":
        return Number(b.gpa) - Number(a.gpa);

      case "gpa-asc":
        return Number(a.gpa) - Number(b.gpa);

      case "year-asc":
        return Number(a.graduationYear) - Number(b.graduationYear);

      case "year-desc":
        return Number(b.graduationYear) - Number(a.graduationYear);

      case "units-desc":
        return Number(b.units) - Number(a.units);

      case "units-asc":
        return Number(a.units) - Number(b.units);

      default:
        return a.name.localeCompare(b.name);
    }
  });

  return result;
};