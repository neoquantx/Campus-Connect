import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "../../stores/useAuthStore";

export default function LoginScreen({ navigation }) {
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = useAuthStore((state) => state.login);
  const loading = useAuthStore((state) => state.loading);

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Email & password required");
      return;
    }

    try {
      await login(email, password);
    } catch (err) {
      alert(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <View style={styles.container}>
      {/* LOGO */}
      <View style={styles.topSection}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
        />
        <Text style={styles.title}>Welcome Back!</Text>
        <Text style={styles.subtitle}>Sign in to continue</Text>
      </View>

      {/* Email */}
      <Text style={styles.label}>University Email</Text>
      <TextInput
        placeholder="abc@college.edu"
        placeholderTextColor="#7F8894"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      {/* Password */}
      <Text style={styles.label}>Password</Text>

      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Enter password"
          placeholderTextColor="#7F8894"
          secureTextEntry={!showPassword}
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
          style={styles.eyeIcon}
        >
          <Ionicons
            name={showPassword ? "eye-off" : "eye"}
            size={22}
            color="#9AA1A9"
          />
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.loginText}>Login</Text>
        )}
      </TouchableOpacity>

      {/* Register */}
      <TouchableOpacity
        onPress={() => navigation.navigate("Register")}
        style={styles.registerRow}
      >
        <Text style={styles.regularText}>Don't have an account? </Text>
        <Text style={styles.registerLink}>Register</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D121C", padding: 24, paddingTop: 60 },
  topSection: { alignItems: "center", marginBottom: 40 },
  logo: { width: 70, height: 70, marginBottom: 12 },
  title: { color: "#fff", fontSize: 26, fontWeight: "700" },
  subtitle: { color: "#A0A6AE", fontSize: 14, marginTop: 6 },
  label: { color: "#fff", marginTop: 15, marginBottom: 6 },
  input: {
    backgroundColor: "#131A26",
    color: "#fff",
    borderRadius: 10,
    padding: 13,
    borderColor: "#1E2735",
    borderWidth: 1,
    marginBottom: 10,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#131A26",
    borderWidth: 1,
    borderColor: "#1E2735",
    borderRadius: 10,
  },
  eyeIcon: { paddingHorizontal: 12 },
  loginBtn: {
    backgroundColor: "#3A7BFF",
    padding: 14,
    marginTop: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  loginText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  registerRow: { flexDirection: "row", justifyContent: "center", marginTop: 25 },
  regularText: { color: "#A0A6AE" },
  registerLink: { color: "#3A7BFF", fontWeight: "700" },
});
