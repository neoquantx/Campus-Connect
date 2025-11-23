import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { registerForEvent } from "../../services/events";

export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params;
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    try {
      setLoading(true);

      // Backend returns: eventId, userId, ticketId, status
      const res = await registerForEvent(event._id);

      setLoading(false);

      // Navigate to success screen with full data
      navigation.replace("RegistrationSuccess", {
        event: event,
        ticketId: res.ticketId,
        status: res.status,
      });
    } catch (err) {
      setLoading(false);
      alert(err?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Event Image */}
      <Image
        source={{ uri: event.coverImage || "https://picsum.photos/300" }}
        style={styles.cover}
      />

      {/* Title */}
      <Text style={styles.title}>{event.title}</Text>

      {/* Date & Time */}
      <View style={styles.row}>
        <Ionicons name="calendar-outline" size={18} color="#7F8894" />
        <Text style={styles.detailText}>
          {new Date(event.date).toDateString()}
          {event.startTime ? ` • ${event.startTime}` : ""}
        </Text>
      </View>

      {/* Location */}
      <View style={styles.row}>
        <Ionicons name="location-outline" size={18} color="#7F8894" />
        <Text style={styles.detailText}>{event.location}</Text>
      </View>

      {/* Section Title */}
      <Text style={styles.sectionTitle}>About Event</Text>

      {/* Description */}
      <Text style={styles.description}>{event.description}</Text>

      {/* Register Button */}
      <TouchableOpacity
        style={styles.registerBtn}
        onPress={handleRegister}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.btnText}>Register Now</Text>
        )}
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#0D121C",
  },
  cover: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 15,
  },
  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  detailText: {
    color: "#7F8894",
    fontSize: 14,
    marginLeft: 6,
  },
  sectionTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 6,
  },
  description: {
    color: "#9AA4B2",
    lineHeight: 20,
    marginBottom: 20,
  },
  registerBtn: {
    backgroundColor: "#3A7BFF",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  btnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
});
