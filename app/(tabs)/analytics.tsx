import React, { useContext, useMemo } from "react";
import { ScrollView, Text, View } from "react-native";
import { StudentContext } from "../../context/StudentContext";
import {
  getAcademicStanding,
  getRegistrationHold,
} from "../../utils/derived";

export default function AnalyticsScreen() {
  const { students, isLoading } = useContext(StudentContext);

  const analytics = useMemo(() => {
    const totalStudents = students.length;

    const averageGPA =
      totalStudents === 0
        ? 0
        : students.reduce((sum, student) => sum + Number(student.gpa), 0) /
          totalStudents;

    const topStudent =
      totalStudents === 0
        ? null
        : students.reduce((best, current) =>
            Number(current.gpa) > Number(best.gpa) ? current : best
          );

    const standingDistribution = students.reduce((acc, student) => {
      const standing = getAcademicStanding(student);
      acc[standing] = (acc[standing] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const holdCount = students.filter((student) =>
      getRegistrationHold(student)
    ).length;

    const groupedByMajor = students.reduce((acc, student) => {
      const major = student.major || "Undeclared";
      if (!acc[major]) {
        acc[major] = {
          count: 0,
          totalGpa: 0,
        };
      }

      acc[major].count += 1;
      acc[major].totalGpa += Number(student.gpa);
      return acc;
    }, {} as Record<string, { count: number; totalGpa: number }>);

    return {
      totalStudents,
      averageGPA,
      topStudent,
      standingDistribution,
      holdCount,
      groupedByMajor,
    };
  }, [students]);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <Text>Loading analytics...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Analytics</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>System Summary</Text>
        <Text>Total Students: {analytics.totalStudents}</Text>
        <Text>Average GPA: {analytics.averageGPA.toFixed(2)}</Text>
        <Text>
          Highest Performing Student:{" "}
          {analytics.topStudent
            ? `${analytics.topStudent.name} (${analytics.topStudent.gpa})`
            : "None"}
        </Text>
        <Text>Students With Holds: {analytics.holdCount}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Distribution by Standing</Text>
        {Object.keys(analytics.standingDistribution).length === 0 ? (
          <Text>No data available.</Text>
        ) : (
          Object.entries(analytics.standingDistribution).map(
            ([standing, count]) => (
              <Text key={standing}>
                {standing}: {count}
              </Text>
            )
          )
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Grouped Metrics by Major</Text>
        {Object.keys(analytics.groupedByMajor).length === 0 ? (
          <Text>No data available.</Text>
        ) : (
          Object.entries(analytics.groupedByMajor).map(([major, data]) => (
            <View key={major} style={styles.groupRow}>
              <Text style={styles.groupTitle}>{major}</Text>
              <Text>Students: {data.count}</Text>
              <Text>Average GPA: {(data.totalGpa / data.count).toFixed(2)}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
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
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  title: {
    fontSize: 26,
    fontWeight: "700" as const,
    marginBottom: 16,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700" as const,
    marginBottom: 10,
  },
  groupRow: {
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  groupTitle: {
    fontWeight: "700" as const,
  },
};