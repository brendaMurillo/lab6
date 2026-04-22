export const getAcademicStanding = (student) => {
  const gpa = Number(student.gpa);

  if (gpa >= 3.5) return "Excellent";
  if (gpa >= 2.0) return "Good";
  if (gpa >= 1.0) return "Probation";
  return "Dismissal Risk";
};

export const getEnrollmentLoad = (student) => {
  const units = Number(student.units);

  if (units >= 12) return "Full-Time";
  if (units >= 6) return "Part-Time";
  return "Underloaded";
};

export const getRegistrationHold = (student) => {
  const standing = getAcademicStanding(student);
  const unpaidDues = Number(student.unpaidDues);

  return standing === "Probation" || standing === "Dismissal Risk" || unpaidDues > 0;
};

export const getRiskLevel = (student) => {
  const gpa = Number(student.gpa);
  const units = Number(student.units);
  const unpaidDues = Number(student.unpaidDues);

  if (gpa < 2.0 || unpaidDues > 500 || units < 6) return "High";
  if (gpa < 2.5 || unpaidDues > 0 || units < 12) return "Medium";
  return "Low";
};