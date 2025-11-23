import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={26} color="white" />
      </TouchableOpacity>

      <Text style={styles.header}>About CampusConnect</Text>

      <View style={styles.card}>
        <Text style={styles.title}>CampusConnect App</Text>
        <Text style={styles.desc}>
          CampusConnect is a college event management platform that allows
          students to browse events, register instantly, receive e-tickets, and
          get their QR codes scanned at the venue.
        </Text>

        <Text style={styles.info}>Version: 1.0.0</Text>
        <Text style={styles.info}>Developed by: Himanshu Nikam</Text>
        <Text style={styles.info}>Guided by: Sofia (AI Assistant)</Text>
        <Text style={styles.info}>© 2025 CampusConnect</Text>
      </View>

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
    fontSize: 24,
    fontWeight: "700",
    marginVertical: 20,
  },
  card: {
    backgroundColor: "#131A26",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1E2735",
  },
  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
  },
  desc: {
    color: "#9AA4B2",
    lineHeight: 20,
    marginBottom: 20,
  },
  info: {
    color: "#7F8894",
    marginBottom: 6,
  },
});
