import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "../../stores/useAuthStore";

export default function DashboardScreen({ navigation }) {
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = async () => {
    try {
      await logout();
      navigation.reset({ index: 0, routes: [{ name: "AuthStack" }] });
    } catch (e) {
      console.log("Logout error", e);
    }
  };

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/user1.png")}
          style={styles.avatar}
        />
        <View style={styles.headerRightRow}>
          <TouchableOpacity style={{ marginRight: 12 }}>
            <Ionicons name="notifications-outline" size={26} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutBadge} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={18} color="#FF5C5C" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Greeting */}
      <Text style={styles.greeting}>Good Morning, Alex!</Text>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Active Events</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { fontSize: 22 }]}>1,204</Text>
          <Text style={styles.statLabel}>Participants</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>5</Text>
          <Text style={styles.statLabel}>Pending Tasks</Text>
        </View>
      </View>

      {/* Action Cards */}
      <View style={styles.actionContainer}>
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: "#3A7BFF" }]}
            onPress={() => navigation.navigate("AdminCreateEvent")}
          >
            <Ionicons name="add-circle-outline" size={32} color="white" />
            <Text style={styles.actionTitle}>Create Event</Text>
            <Text style={styles.actionSubtitle}>Start a new event</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("AdminEventList")}
          >
            <Ionicons name="settings-outline" size={28} color="#3A7BFF" />
            <Text style={styles.actionTitle}>Manage Events</Text>
            <Text style={styles.actionSubtitle}>Edit or view existing</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("AdminEventList")}
          >
            <Ionicons name="people-outline" size={28} color="#3A7BFF" />
            <Text style={styles.actionTitle}>View Registrations</Text>
            <Text style={styles.actionSubtitle}>From event list</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate("AdminScanner")}
          >
            <Ionicons name="qr-code-outline" size={28} color="#3A7BFF" />
            <Text style={styles.actionTitle}>Scan Attendance</Text>
            <Text style={styles.actionSubtitle}>Check-in attendees</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Upcoming Tasks */}
      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>Upcoming Tasks</Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.taskCard}>
        <View style={styles.taskRow}>
          <Ionicons name="briefcase-outline" size={22} color="#9AA4B2" />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.taskTitle}>Approve volunteer forms</Text>
            <Text style={styles.taskSubtitle}>Campus Charity Run</Text>
          </View>
          <Text style={styles.taskDue}>Tomorrow</Text>
        </View>
      </View>

      <View style={styles.taskCard}>
        <View style={styles.taskRow}>
          <Ionicons name="mail-outline" size={22} color="#9AA4B2" />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.taskTitle}>Send reminder email</Text>
            <Text style={styles.taskSubtitle}>Tech Summit 2024</Text>
          </View>
          <Text style={styles.taskDue}>Oct 28</Text>
        </View>
      </View>

      {/* Active Events */}
      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>Active Events</Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>

      {/* Event Card 1 */}
      <View style={styles.activeEventCard}>
        <View style={styles.activeHeader}>
          <Text style={styles.activeEventTitle}>Campus Charity Run</Text>
          <Ionicons name="walk-outline" size={22} color="#9AA4B2" />
        </View>

        <Text style={styles.activeEventSubtitle}>
          Sat, Oct 29 @ 9:00 AM
        </Text>

        <Text style={styles.regLabel}>Registration</Text>

        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: "90%" }]} />
        </View>

        <View style={styles.regRow}>
          <Text style={styles.regNumbers}>182 / 200</Text>
          <TouchableOpacity>
            <Text style={styles.manageText}>Manage</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.checkedIn}>56 Checked-in</Text>
      </View>

      {/* Event Card 2 */}
      <View style={styles.activeEventCard}>
        <View style={styles.activeHeader}>
          <Text style={styles.activeEventTitle}>Tech Summit 2024</Text>
          <Ionicons name="laptop-outline" size={22} color="#9AA4B2" />
        </View>

        <Text style={styles.activeEventSubtitle}>
          Mon, Nov 14 @ 10:00 AM
        </Text>

        <Text style={styles.regLabel}>Registration</Text>

        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: "75%" }]} />
        </View>

        <View style={styles.regRow}>
          <Text style={styles.regNumbers}>75 / 100</Text>
          <TouchableOpacity>
            <Text style={styles.manageText}>Manage</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.checkedIn}>0 Checked-in</Text>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D121C",
    paddingHorizontal: 16,
    paddingTop: 40,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  headerRightRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },

  logoutBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#1B2230",
    borderWidth: 1,
    borderColor: "#FF5C5C33",
  },

  logoutText: {
    color: "#FF5C5C",
    marginLeft: 4,
    fontSize: 12,
    fontWeight: "600",
  },

  greeting: {
    color: "white",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  statCard: {
    backgroundColor: "#131A26",
    padding: 16,
    borderRadius: 12,
    width: "31%",
    borderColor: "#1E2735",
    borderWidth: 1,
  },

  statNumber: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },

  statLabel: {
    color: "#9AA4B2",
    marginTop: 4,
    fontSize: 12,
  },

  actionContainer: {
    marginBottom: 30,
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  actionCard: {
    width: "48%",
    paddingVertical: 14,
    paddingHorizontal: 8,
    backgroundColor: "#131A26",
    borderRadius: 12,
    borderColor: "#1E2735",
    borderWidth: 1,
  },

  actionTitle: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
  },

  actionSubtitle: {
    color: "#9AA4B2",
    fontSize: 11,
    marginTop: 4,
  },

  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  sectionTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },

  viewAll: {
    color: "#3A7BFF",
    fontSize: 13,
  },

  taskCard: {
    backgroundColor: "#131A26",
    padding: 14,
    borderRadius: 12,
    borderColor: "#1E2735",
    borderWidth: 1,
    marginBottom: 12,
  },

  taskRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  taskTitle: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },

  taskSubtitle: {
    color: "#9AA4B2",
    fontSize: 12,
  },

  taskDue: {
    color: "#9AA4B2",
    marginLeft: "auto",
    fontSize: 13,
  },

  activeEventCard: {
    backgroundColor: "#131A26",
    borderRadius: 12,
    borderColor: "#1E2735",
    borderWidth: 1,
    padding: 14,
    marginBottom: 16,
  },

  activeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  activeEventTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },

  activeEventSubtitle: {
    color: "#9AA4B2",
    marginTop: 2,
    marginBottom: 12,
  },

  regLabel: {
    color: "#9AA4B2",
    fontSize: 12,
    marginBottom: 6,
  },

  progressBar: {
    width: "100%",
    height: 8,
    backgroundColor: "#1E2735",
    borderRadius: 10,
    marginBottom: 8,
    overflow: "hidden",
  },

  progressFill: {
    height: 8,
    backgroundColor: "#3A7BFF",
  },

  regRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  regNumbers: {
    color: "white",
    fontSize: 13,
  },

  manageText: {
    color: "#3A7BFF",
    fontSize: 13,
    fontWeight: "600",
  },

  checkedIn: {
    color: "#9AA4B2",
    fontSize: 12,
  },
});
