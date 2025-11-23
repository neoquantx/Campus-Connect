import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getMyRegistrations } from "../../services/events";

export default function MyEventsScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [registrations, setRegistrations] = useState([]);

  const fetchMyEvents = async () => {
    try {
      setLoading(true);
      const data = await getMyRegistrations();
      setRegistrations(data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      alert("Failed to load your registrations.");
    }
  };

  useEffect(() => {
    // Load events on initial mount
    fetchMyEvents();

    // Also refresh when the screen comes into focus (after registration)
    const unsubscribe = navigation.addListener("focus", () => {
      fetchMyEvents();
    });

    return unsubscribe;
  }, [navigation]);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#3A7BFF" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>My Registered Events</Text>

      {registrations.length === 0 ? (
        <Text style={styles.emptyText}>You haven't registered for any events yet.</Text>
      ) : (
        registrations.map((reg) => (
          <TouchableOpacity
            key={reg._id}
            style={styles.card}
            onPress={() =>
              navigation.navigate("StudentHome", {
                screen: "QrTicket",
                params: {
                  eventId: reg.eventId || reg.event?._id,
                  ticketId: reg.ticketId,
                  status: reg.status,
                  eventTitle: reg.event?.title,
                },
              })
            }
          >
            <Image
              source={{ uri: reg.event.coverImage || "https://picsum.photos/300" }}
              style={styles.cover}
            />

            <View style={styles.info}>
              <Text style={styles.title}>{reg.event.title}</Text>

              <View style={styles.row}>
                <Ionicons name="calendar-outline" size={16} color="#7F8894" />
                <Text style={styles.detail}>
                  {new Date(reg.event.date).toDateString()}
                </Text>
              </View>

              <Text style={[styles.status, getStatusStyle(reg.status)]}>
                {reg.status.toUpperCase()}
              </Text>
            </View>
          </TouchableOpacity>
        ))
      )}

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
  heading: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0D121C",
  },
  emptyText: {
    color: "#7F8894",
    fontSize: 14,
    textAlign: "center",
    marginTop: 40,
  },
  card: {
    backgroundColor: "#131A26",
    borderRadius: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#1E2735",
    overflow: "hidden",
  },
  cover: {
    width: "100%",
    height: 160,
  },
  info: {
    padding: 14,
  },
  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  detail: {
    color: "#7F8894",
    marginLeft: 6,
  },
  status: {
    marginTop: 8,
    fontWeight: "700",
    fontSize: 14,
  },
});
