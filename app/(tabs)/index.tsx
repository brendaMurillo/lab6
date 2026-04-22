import React, { useContext, useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { StudentContext } from "../../context/StudentContext";
import {
  getAcademicStanding,
  getEnrollmentLoad,
  getRegistrationHold,
  getRiskLevel,
} from "../../utils/derived";
import { processStudents } from "../../utils/filterSort";

export default function StudentsScreen() {
  const { students, isLoading, loadSampleData, clearAllData, deleteStudent } =
    useContext(StudentContext);

  const router = useRouter();

  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("name-asc");
  const [filters, setFilters] = useState({
    major: "All",
    standing: "All",
    risk: "All",
    holdOnly: false,
  });

  const uniqueMajors = useMemo(() => {
    return ["All", ...new Set(students.map((s) => s.major).filter(Boolean))];
  }, [students]);

  const processedStudents = useMemo(() => {
    return processStudents(students, searchText, sortBy, filters);
  }, [students, searchText, sortBy, filters]);

  const handleDelete = (id: string, name: string) => {
    Alert.alert(
      "Delete Student",
      `Are you sure you want to delete ${name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteStudent(id),
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <Text>Loading students...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Student Records</Text>

      {/* ACTION BUTTONS */}
      <View style={styles.actionRow}>
        <Pressable
          onPress={() => router.push("/student-form")}
          style={[styles.button, styles.primaryButton]}
        >
          <Text style={styles.buttonText}>Add Student</Text>
        </Pressable>

        <Pressable
          onPress={loadSampleData}
          style={[styles.button, styles.successButton]}
        >
          <Text style={styles.buttonText}>Load Sample Data</Text>
        </Pressable>

        <Pressable
          onPress={clearAllData}
          style={[styles.button, styles.dangerButton]}
        >
          <Text style={styles.buttonText}>Clear All</Text>
        </Pressable>
      </View>

      {/* SEARCH */}
      <TextInput
        value={searchText}
        onChangeText={setSearchText}
        placeholder="Search name, ID, or major"
        style={styles.searchInput}
      />

      {/* SORT */}
      <OptionGroup
        label="Sort"
        options={[
          { label: "Name A-Z", value: "name-asc" },
          { label: "Name Z-A", value: "name-desc" },
          { label: "GPA High-Low", value: "gpa-desc" },
          { label: "GPA Low-High", value: "gpa-asc" },
          { label: "Grad Year Asc", value: "year-asc" },
          { label: "Grad Year Desc", value: "year-desc" },
        ]}
        selected={sortBy}
        onSelect={setSortBy}
      />

      {/* MAJOR FILTER */}
      <OptionGroup
        label="Major"
        options={uniqueMajors.map((m) => ({ label: m, value: m }))}
        selected={filters.major}
        onSelect={(value) =>
          setFilters((prev) => ({ ...prev, major: value }))
        }
      />

      {/* STANDING FILTER */}
      <OptionGroup
        label="Standing"
        options={[
          { label: "All", value: "All" },
          { label: "Excellent", value: "Excellent" },
          { label: "Good", value: "Good" },
          { label: "Probation", value: "Probation" },
          { label: "Dismissal Risk", value: "Dismissal Risk" },
        ]}
        selected={filters.standing}
        onSelect={(value) =>
          setFilters((prev) => ({ ...prev, standing: value }))
        }
      />

      {/* RISK FILTER */}
      <OptionGroup
        label="Risk"
        options={[
          { label: "All", value: "All" },
          { label: "High", value: "High" },
          { label: "Medium", value: "Medium" },
          { label: "Low", value: "Low" },
        ]}
        selected={filters.risk}
        onSelect={(value) =>
          setFilters((prev) => ({ ...prev, risk: value }))
        }
      />

      {/* HOLD SWITCH */}
      <View style={styles.switchRow}>
        <Text style={styles.groupLabel}>Hold Only</Text>
        <Switch
          value={filters.holdOnly}
          onValueChange={(value) =>
            setFilters((prev) => ({ ...prev, holdOnly: value }))
          }
        />
      </View>

      {/* RESULTS */}
      <Text style={styles.resultsText}>
        Showing {processedStudents.length} of {students.length} students
      </Text>

      {processedStudents.length === 0 ? (
        <Text>No students match the filters.</Text>
      ) : (
        processedStudents.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardId}>{item.studentId}</Text>
            </View>

            <Text>Age: {item.age}</Text>
            <Text>Major: {item.major}</Text>
            <Text>Units: {item.units}</Text>
            <Text>Grad Year: {item.graduationYear}</Text>
            <Text>Dues: ${item.unpaidDues}</Text>
            <Text>GPA: {item.gpa}</Text>
            <Text>Standing: {getAcademicStanding(item)}</Text>
            <Text>Load: {getEnrollmentLoad(item)}</Text>
            <Text>Hold: {getRegistrationHold(item) ? "Yes" : "No"}</Text>
            <Text>Risk: {getRiskLevel(item)}</Text>

            <View style={styles.cardActions}>
              <Pressable
                onPress={() =>
                  router.push({
                    pathname: "/student-form",
                    params: { id: item.id },
                  })
                }
                style={[styles.smallButton, styles.editButton]}
              >
                <Text style={styles.buttonText}>Edit</Text>
              </Pressable>

              <Pressable
                onPress={() => handleDelete(item.id, item.name)}
                style={[styles.smallButton, styles.deleteButton]}
              >
                <Text style={styles.buttonText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

function OptionGroup({ label, options, selected, onSelect }) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupLabel}>{label}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.optionRow}>
          {options.map((option) => {
            const isSelected = selected === option.value;
            return (
              <Pressable
                key={option.value}
                onPress={() => onSelect(option.value)}
                style={[
                  styles.optionButton,
                  isSelected && styles.selectedOptionButton,
                ]}
              >
                <Text
                  style={[
                    styles.optionButtonText,
                    isSelected && styles.selectedOptionButtonText,
                  ]}
                >
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = {
  container: {
    padding: 16,
    backgroundColor: "#f4f7fb",
    flexGrow: 1,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 12,
  },
  actionRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
    flexWrap: "wrap",
  },
  searchInput: {
    backgroundColor: "white",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#d1d5db",
    padding: 10,
    marginBottom: 12,
  },
  group: {
    marginBottom: 12,
  },
  groupLabel: {
    fontWeight: "700",
    marginBottom: 6,
  },
  optionRow: {
    flexDirection: "row",
    gap: 8,
  },
  optionButton: {
    backgroundColor: "#e5e7eb",
    padding: 8,
    borderRadius: 20,
  },
  selectedOptionButton: {
    backgroundColor: "#2563eb",
  },
  optionButtonText: {
    color: "#111827",
  },
  selectedOptionButtonText: {
    color: "white",
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "white",
    padding: 10,
    borderRadius: 10,
    marginBottom: 12,
  },
  resultsText: {
    marginBottom: 10,
    fontWeight: "600",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  cardHeader: {
    marginBottom: 8,
  },
  cardName: {
    fontSize: 18,
    fontWeight: "700",
  },
  cardId: {
    color: "#4b5563",
  },
  cardActions: {
    flexDirection: "row",
    gap: 8,
    marginTop: 10,
  },
  button: {
    padding: 10,
    borderRadius: 8,
  },
  smallButton: {
    padding: 8,
    borderRadius: 8,
  },
  primaryButton: {
    backgroundColor: "#2563eb",
  },
  successButton: {
    backgroundColor: "#059669",
  },
  dangerButton: {
    backgroundColor: "#dc2626",
  },
  editButton: {
    backgroundColor: "#f59e0b",
  },
  deleteButton: {
    backgroundColor: "#ef4444",
  },
  buttonText: {
    color: "white",
    fontWeight: "700",
  },
};