import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "../../stores/useAuthStore";

export default function RegisterScreen({ navigation }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("student");

  const register = useAuthStore((s) => s.register);
  const loading = useAuthStore((s) => s.loading);

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPassword) {
      alert("All fields required!");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords don't match");
      return;
    }

    try {
      await register({ name, email, password, role });
      // user is now logged in and will be redirected to Student home automatically
      // they can edit profile from the Profile tab
    } catch (err) {
      alert(err?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={26} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>Create Account</Text>

      {/* Name */}
      <Text style={styles.label}>Full Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter name"
        placeholderTextColor="#7F8894"
        value={name}
        onChangeText={setName}
      />

      {/* Email */}
      <Text style={styles.label}>University Email</Text>
      <TextInput
        style={styles.input}
        placeholder="abc@college.edu"
        placeholderTextColor="#7F8894"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      {/* Password */}
      <Text style={styles.label}>Password</Text>
      <View style={styles.passwordBox}>
        <TextInput
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
          placeholder="Enter password"
          placeholderTextColor="#7F8894"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye-off" : "eye"}
            size={22}
            color="#9AA1A9"
            style={{ paddingRight: 10 }}
          />
        </TouchableOpacity>
      </View>

      {/* Confirm */}
      <Text style={styles.label}>Confirm Password</Text>
      <View style={styles.passwordBox}>
        <TextInput
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
          placeholder="Re-enter password"
          placeholderTextColor="#7F8894"
          secureTextEntry={!showConfirmPassword}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
        <TouchableOpacity
          onPress={() => setShowConfirmPassword(!showConfirmPassword)}
        >
          <Ionicons
            name={showConfirmPassword ? "eye-off" : "eye"}
            size={22}
            color="#9AA1A9"
            style={{ paddingRight: 10 }}
          />
        </TouchableOpacity>
      </View>

      {/* Role selector */}
      <Text style={styles.label}>Role</Text>
      <View style={styles.roleRow}>
        <TouchableOpacity
          style={[
            styles.roleBtn,
            role === "student" ? styles.roleBtnActive : undefined,
          ]}
          onPress={() => setRole("student")}
        >
          <Text
            style={role === "student" ? styles.roleTextActive : styles.roleText}
          >
            Student
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.roleBtn,
            role === "teacher" ? styles.roleBtnActive : undefined,
          ]}
          onPress={() => setRole("teacher")}
        >
          <Text
            style={role === "teacher" ? styles.roleTextActive : styles.roleText}
          >
            Teacher
          </Text>
        </TouchableOpacity>
      </View>

      {/* REGISTER */}
      <TouchableOpacity style={styles.registerBtn} onPress={handleRegister}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.registerText}>Create Account</Text>
        )}
      </TouchableOpacity>

      {/* Login */}
      <TouchableOpacity
        style={{ marginTop: 20 }}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={{ color: "#3A7BFF", fontWeight: "600" }}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60, backgroundColor: "#0D121C" },
  title: { color: "#fff", fontSize: 26, fontWeight: "700", marginTop: 10 },
  label: { color: "#fff", marginTop: 15, marginBottom: 6 },
  input: {
    backgroundColor: "#131A26",
    padding: 13,
    borderRadius: 10,
    color: "#fff",
    borderColor: "#1E2735",
    borderWidth: 1,
    marginBottom: 10,
  },
  passwordBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#131A26",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1E2735",
  },
  roleRow: { flexDirection: "row", gap: 10, marginTop: 6 },
  roleBtn: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#131A26",
    borderWidth: 1,
    borderColor: "#1E2735",
    alignItems: "center",
  },
  roleBtnActive: { backgroundColor: "#213347", borderColor: "#3A7BFF" },
  roleText: { color: "#A0A6AE" },
  roleTextActive: { color: "#fff", fontWeight: "700" },
  registerBtn: {
    backgroundColor: "#3A7BFF",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  registerText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
