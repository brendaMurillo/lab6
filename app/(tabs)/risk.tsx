import React, { useContext, useMemo } from "react";
import { FlatList, Text, View } from "react-native";
import { StudentContext } from "../../context/StudentContext";
import {
  getAcademicStanding,
  getRegistrationHold,
  getRiskLevel,
} from "../../utils/derived";

export default function RiskScreen() {
  const { students, isLoading } = useContext(StudentContext);

  const flaggedStudents = useMemo(() => {
    return students
      .filter((student) => {
        const risk = getRiskLevel(student);
        const hold = getRegistrationHold(student);
        return risk === "High" || risk === "Medium" || hold;
      })
      .sort((a, b) => {
        const riskOrder: Record<string, number> = {
          High: 3,
          Medium: 2,
          Low: 1,
        };

        const riskA = riskOrder[getRiskLevel(a)] || 0;
        const riskB = riskOrder[getRiskLevel(b)] || 0;

        if (riskB !== riskA) {
          return riskB - riskA;
        }

        return Number(a.gpa) - Number(b.gpa);
      });
  }, [students]);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <Text>Loading risk view...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Risk View</Text>

      <FlatList
        data={flaggedStudents}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No students currently flagged.</Text>
        }
        renderItem={({ item }) => {
          const standing = getAcademicStanding(item);
          const hold = getRegistrationHold(item);
          const risk = getRiskLevel(item);

          return (
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>ID: {item.studentId}</Text>
              <Text>Major: {item.major}</Text>
              <Text>GPA: {item.gpa}</Text>
              <Text>Standing: {standing}</Text>
              <Text>Risk Level: {risk}</Text>
              <Text>Registration Hold: {hold ? "Yes" : "No"}</Text>

              <Text style={styles.reasonTitle}>Why flagged:</Text>
              {Number(item.gpa) < 2.0 ? <Text>- GPA below 2.0</Text> : null}
              {Number(item.unpaidDues) > 0 ? (
                <Text>- Unpaid dues: ${item.unpaidDues}</Text>
              ) : null}
              {Number(item.units) < 12 ? (
                <Text>- Low enrollment load</Text>
              ) : null}
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f4f7fb",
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
  emptyText: {
    marginTop: 20,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: "700" as const,
    marginBottom: 6,
  },
  reasonTitle: {
    marginTop: 10,
    fontWeight: "700" as const,
  },
};