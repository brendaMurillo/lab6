import React from "react";
import { StudentProvider } from "./context/StudentContext";
import StudentsScreen from "./screens/StudentsScreen";

export default function App() {
  return (
    <StudentProvider>
      <StudentsScreen />
    </StudentProvider>
  );
}