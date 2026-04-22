import React, { useContext, useMemo, useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  View,
  Pressable,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StudentContext } from "../context/StudentContext";
import { getEmptyStudent, validateStudent } from "../utils/validation";

export default function StudentFormScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { students, addStudent, updateStudent } = useContext(StudentContext);

  const editingStudent = useMemo(() => {
    return students.find((student) => student.id === id) || null;
  }, [id, students]);

  const [formData, setFormData] = useState(
    editingStudent || getEmptyStudent()
  );
  const [errors, setErrors] = useState({});

  const handleChange = (field: string, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    const validationErrors = validateStudent(
      updated,
      students,
      editingStudent?.id || null
    );
    setErrors(validationErrors);
  };

  const handleSave = () => {
    const validationErrors = validateStudent(
      formData,
      students,
      editingStudent?.id || null
    );

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      Alert.alert("Validation Error", "Please fix the form errors before saving.");
      return;
    }

    const studentToSave = {
      ...formData,
      id: editingStudent ? editingStudent.id : Date.now().toString(),
      age: Number(formData.age),
      gpa: Number(formData.gpa),
      units: Number(formData.units),
      graduationYear: Number(formData.graduationYear),
      unpaidDues: Number(formData.unpaidDues),
    };

    if (editingStudent) {
      updateStudent(studentToSave);
    } else {
      addStudent(studentToSave);
    }

    router.back();
  };

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 16,
        backgroundColor: "#f4f7fb",
        flexGrow: 1,
      }}
    >
      <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 16 }}>
        {editingStudent ? "Edit Student" : "Add Student"}
      </Text>

      <FormField
        label="Name"
        value={String(formData.name ?? "")}
        onChangeText={(value) => handleChange("name", value)}
        error={errors.name}
        placeholder="Enter full name"
      />

      <FormField
        label="Student ID"
        value={String(formData.studentId ?? "")}
        onChangeText={(value) => handleChange("studentId", value)}
        error={errors.studentId}
        placeholder="Enter student ID"
      />

      <FormField
        label="Age"
        value={String(formData.age ?? "")}
        onChangeText={(value) => handleChange("age", value)}
        error={errors.age}
        placeholder="Enter age"
        keyboardType="numeric"
      />

      <FormField
        label="GPA"
        value={String(formData.gpa ?? "")}
        onChangeText={(value) => handleChange("gpa", value)}
        error={errors.gpa}
        placeholder="Enter GPA"
        keyboardType="decimal-pad"
      />

      <FormField
        label="Major"
        value={String(formData.major ?? "")}
        onChangeText={(value) => handleChange("major", value)}
        error={errors.major}
        placeholder="Enter major"
      />

      <FormField
        label="Units"
        value={String(formData.units ?? "")}
        onChangeText={(value) => handleChange("units", value)}
        error={errors.units}
        placeholder="Enter units"
        keyboardType="numeric"
      />

      <FormField
        label="Graduation Year"
        value={String(formData.graduationYear ?? "")}
        onChangeText={(value) => handleChange("graduationYear", value)}
        error={errors.graduationYear}
        placeholder="Enter graduation year"
        keyboardType="numeric"
      />

      <FormField
        label="Unpaid Dues"
        value={String(formData.unpaidDues ?? "")}
        onChangeText={(value) => handleChange("unpaidDues", value)}
        error={errors.unpaidDues}
        placeholder="Enter unpaid dues"
        keyboardType="decimal-pad"
      />

      <View style={{ flexDirection: "row", gap: 10, marginTop: 18 }}>
        <Pressable
          onPress={handleSave}
          style={{
            backgroundColor: "#2563eb",
            paddingVertical: 12,
            paddingHorizontal: 18,
            borderRadius: 10,
          }}
        >
          <Text style={{ color: "white", fontWeight: "700" }}>
            {editingStudent ? "Update Student" : "Save Student"}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => router.back()}
          style={{
            backgroundColor: "#6b7280",
            paddingVertical: 12,
            paddingHorizontal: 18,
            borderRadius: 10,
          }}
        >
          <Text style={{ color: "white", fontWeight: "700" }}>Cancel</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

function FormField({
  label,
  value,
  onChangeText,
  error,
  placeholder,
  keyboardType = "default",
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  error?: string;
  placeholder?: string;
  keyboardType?:
    | "default"
    | "numeric"
    | "decimal-pad"
    | "email-address"
    | "phone-pad";
}) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={{ fontSize: 15, fontWeight: "600", marginBottom: 6 }}>
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        style={{
          backgroundColor: "white",
          borderWidth: 1,
          borderColor: error ? "#dc2626" : "#d1d5db",
          borderRadius: 10,
          paddingHorizontal: 12,
          paddingVertical: 12,
          fontSize: 15,
        }}
      />
      {error ? (
        <Text style={{ color: "#dc2626", marginTop: 5 }}>{error}</Text>
      ) : null}
    </View>
  );
}
