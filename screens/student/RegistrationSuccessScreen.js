import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function RegistrationSuccessScreen({ route, navigation }) {
  const { event, ticketId, status } = route.params;

  return (
    <View style={styles.container}>
      {/* Success Icon */}
      <View style={styles.successBox}>
        <Ionicons name="checkmark-circle" size={120} color="#3A7BFF" />
      </View>

      {/* Title */}
      <Text style={styles.title}>Registration Successful!</Text>

      <Text style={styles.subtitle}>You’re now registered for</Text>

      {/* Event Info Box */}
      <View style={styles.eventBox}>
        <Text style={styles.eventTitle}>{event.title}</Text>

        <View style={styles.row}>
          <Ionicons name="calendar-outline" size={18} color="#7F8894" />
          <Text style={styles.detail}>
            {new Date(event.date).toDateString()}
          </Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="location-outline" size={18} color="#7F8894" />
          <Text style={styles.detail}>{event.location}</Text>
        </View>

        <Text style={[styles.status, getStatusStyle(status)]}>
          Status: {status.toUpperCase()}
        </Text>
      </View>

      {/* Buttons */}
      <TouchableOpacity
        style={styles.ticketBtn}
        onPress={() =>
          navigation.navigate("QrTicket", {
            eventId: event._id || event.id,
            ticketId,
            status,
            eventTitle: event.title,
          })
        }
      >
        <Ionicons name="qr-code-outline" size={22} color="white" />
        <Text style={styles.ticketText}>View Ticket</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.homeBtn}
        onPress={() =>
          navigation.navigate("StudentHome", {
            screen: "HomeMain",
          })
        }
      >
        <Text style={styles.homeText}>Go to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

function getStatusStyle(status) {
  switch (status) {
    case "registered":
      return { color: "#2ECC71" };
    case "waitlisted":
      return { color: "#E67E22" };
    default:
      return { color: "#7F8894" };
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D121C",
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  successBox: {
    marginBottom: 20,
  },

  title: {
    color: "white",
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },

  subtitle: {
    color: "#9AA4B2",
    fontSize: 15,
    marginBottom: 20,
  },

  eventBox: {
    width: "100%",
    backgroundColor: "#131A26",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#1E2735",
    marginBottom: 30,
  },

  eventTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  detail: {
    color: "#7F8894",
    marginLeft: 8,
  },

  status: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: "700",
  },

  ticketBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3A7BFF",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
  },

  ticketText: {
    color: "white",
    marginLeft: 10,
    fontSize: 16,
    fontWeight: "700",
  },

  homeBtn: {
    marginTop: 20,
  },

  homeText: {
    color: "#7F8894",
    fontSize: 15,
    textDecorationLine: "underline",
  },
});
