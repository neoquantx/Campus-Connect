import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import useAuth from "../../hooks/useAuth";

export default function SettingsScreen({ navigation }) {
  const { logout, user } = useAuth();
  const [notify, setNotify] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Settings</Text>

      {/* Profile */}
      <View style={styles.card}>
        <View>
          <Text style={styles.label}>Logged in as</Text>
          <Text style={styles.value}>{user?.name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>
      </View>

      {/* Toggle Options */}
      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.option}>Notifications</Text>
          <Switch value={notify} onValueChange={setNotify} />
        </View>

        <View style={styles.divider} />

        <View style={styles.rowBetween}>
          <Text style={styles.option}>Dark Mode</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
      </View>

      {/* Options */}
      <View style={styles.card}>
        <TouchableOpacity
          style={styles.rowOption}
          onPress={() => navigation.navigate("About")}
        >
          <Ionicons name="information-circle-outline" size={22} color="#3A7BFF" />
          <Text style={styles.optionText}>About App</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity
          style={styles.rowOption}
          onPress={() => alert("Feature Coming Soon")}
        >
          <Ionicons name="lock-closed-outline" size={22} color="#3A7BFF" />
          <Text style={styles.optionText}>Change Password</Text>
        </TouchableOpacity>
      </View>

      {/* Logout */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={logout}
      >
        <Ionicons name="log-out-outline" size={22} color="white" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D121C",
    padding: 16,
  },
  header: {
    color: "white",
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#131A26",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1E2735",
    marginBottom: 20,
  },
  label: {
    color: "#7F8894",
    fontSize: 12,
  },
  value: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
  email: {
    color: "#7F8894",
    marginTop: 4,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
  },
  option: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  optionText: {
    color: "white",
    fontSize: 16,
    marginLeft: 12,
  },
  rowOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  divider: {
    height: 1,
    backgroundColor: "#1E2735",
    marginVertical: 10,
  },
  logoutBtn: {
    backgroundColor: "#FF4D4D",
    paddingVertical: 14,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  logoutText: {
    color: "white",
    fontWeight: "700",
    marginLeft: 8,
    fontSize: 16,
  },
});
