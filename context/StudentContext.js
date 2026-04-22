import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { sampleStudents } from "../data/sampleStudents";

export const StudentContext = createContext();

const STORAGE_KEY = "lab6_students";

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadStudents = async () => {
    try {
      const savedStudents = await AsyncStorage.getItem(STORAGE_KEY);

      if (savedStudents !== null) {
        setStudents(JSON.parse(savedStudents));
      } else {
        setStudents([]);
      }
    } catch (error) {
      console.log("Error loading students:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    }
  }, [students, isLoading]);

  const addStudent = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  const updateStudent = (updatedStudent) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  const loadSampleData = () => {
    setStudents(sampleStudents);
  };

  const clearAllData = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setStudents([]);
    } catch (error) {
      console.log("Error clearing data:", error);
    }
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        isLoading,
        addStudent,
        updateStudent,
        deleteStudent,
        loadSampleData,
        clearAllData,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};