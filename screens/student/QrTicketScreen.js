import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import QRCode from "react-native-qrcode-svg";
import { getMyRegistrations } from "../../services/events";

export default function QrTicketScreen({ route, navigation }) {
  const { eventId, ticketId, status, eventTitle } = route.params || {};
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEventDetails = async () => {
      try {
        // Try to fetch the registration with event details
        const registrations = await getMyRegistrations();
        const registration = registrations.find((reg) => reg.ticketId === ticketId);
        
        if (registration && registration.event) {
          setEvent(registration.event);
        } else {
          // Fallback: create a minimal event object
          setEvent({
            _id: eventId,
            title: eventTitle || "Event",
            date: new Date().toISOString(),
            location: "TBA",
            coverImage: "https://picsum.photos/300",
          });
        }
      } catch (err) {
        console.warn("Failed to load event details", err);
        setEvent({
          _id: eventId,
          title: eventTitle || "Event",
          date: new Date().toISOString(),
          location: "TBA",
          coverImage: "https://picsum.photos/300",
        });
      } finally {
        setLoading(false);
      }
    };

    loadEventDetails();
  }, [eventId, ticketId, eventTitle]);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#3A7BFF" />
      </View>
    );
  }

  if (!event) {
    return (
      <View style={styles.container}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Event not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Top Back Button */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={26} color="white" />
      </TouchableOpacity>

      {/* Event Image */}
      <Image
        source={{ uri: event.coverImage || "https://picsum.photos/300" }}
        style={styles.cover}
      />

      <Text style={styles.title}>{event.title}</Text>

      {/* Event Details */}
      <View style={styles.detailsBox}>
        <View style={styles.row}>
          <Ionicons name="calendar-outline" size={18} color="#7F8894" />
          <Text style={styles.detailText}>
            {new Date(event.date).toDateString()}
          </Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="location-outline" size={18} color="#7F8894" />
          <Text style={styles.detailText}>{event.location}</Text>
        </View>

        <Text style={[styles.status, getStatusStyle(status)]}>
          Status: {status?.toUpperCase() || "REGISTERED"}
        </Text>
      </View>

      {/* QR Code Section */}
      <View style={styles.qrBox}>
        <Text style={styles.qrTitle}>Your Entry QR</Text>

        <QRCode
          value={ticketId}
          size={200}
          backgroundColor="#0D121C"
          color="white"
        />

        <Text style={styles.ticketId}>Ticket ID: {ticketId}</Text>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

function getStatusStyle(status) {
  switch (status) {
    case "registered":
      return { color: "#2ECC71" };
    case "checked-in":
      return { color: "#3498DB" };
    case "waitlisted":
      return { color: "#E67E22" };
    default:
      return { color: "#95A5A6" };
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D121C",
    padding: 16,
  },

  loader: {
    flex: 1,
    backgroundColor: "#0D121C",
    justifyContent: "center",
    alignItems: "center",
  },

  cover: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginTop: 16,
    marginBottom: 20,
  },

  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },

  detailsBox: {
    backgroundColor: "#131A26",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#1E2735",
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

  status: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: "700",
  },

  qrBox: {
    backgroundColor: "#131A26",
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E2735",
  },

  qrTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 20,
  },

  ticketId: {
    color: "#7F8894",
    marginTop: 16,
    fontSize: 13,
  },
});
