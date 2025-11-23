import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function AdminLoginScreen({ navigation }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.topSection}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
        />
        <Text style={styles.title}>Organizer Portal</Text>
      </View>

      {/* Email */}
      <Text style={styles.label}>Email</Text>
      <TextInput
        placeholder="Enter your email"
        placeholderTextColor="#7F8894"
        style={styles.input}
      />

      {/* Password */}
      <Text style={styles.label}>Password</Text>
      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Enter your password"
          placeholderTextColor="#7F8894"
          secureTextEntry={!showPassword}
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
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
      <TouchableOpacity
        style={styles.loginBtn}
        onPress={() => navigation.replace("AdminDashboard")}
      >
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      {/* Forgot Password */}
      <TouchableOpacity>
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D121C",
    paddingHorizontal: 24,
    paddingTop: 80,
  },

  topSection: {
    alignItems: "center",
    marginBottom: 40,
  },

  logo: {
    width: 75,
    height: 75,
    resizeMode: "contain",
    marginBottom: 14,
  },

  title: {
    color: "white",
    fontSize: 26,
    fontWeight: "700",
  },

  label: {
    color: "white",
    marginBottom: 6,
    marginTop: 15,
    fontSize: 14,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#131A26",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 13,
    color: "white",
    borderWidth: 1,
    borderColor: "#1E2735",
    marginBottom: 10,
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#131A26",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1E2735",
    marginBottom: 20,
  },

  eyeIcon: {
    paddingHorizontal: 12,
  },

  loginBtn: {
    backgroundColor: "#3A7BFF",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  loginText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  forgotText: {
    color: "#3A7BFF",
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
  },
});
