import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getMyRegistrations } from "../../services/events";

export default function PastRegistrationsScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const regs = await getMyRegistrations();
      setRegistrations(regs);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={registrations}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('EventDetails', { eventId: item.eventId || item.event?._id })}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.event?.title || item.eventId}</Text>
              <Text style={styles.subtitle}>{item.ticketId}</Text>
            </View>
            <Text style={styles.status}>{item.status}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No registrations found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D121C", padding: 12, paddingTop: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0D121C" },
  item: { backgroundColor: "#131A26", padding: 14, borderRadius: 10, marginBottom: 10, flexDirection: "row", alignItems: "center" },
  title: { color: "#fff", fontWeight: "700" },
  subtitle: { color: "#9AA4B2", marginTop: 6 },
  status: { color: "#3A7BFF", fontWeight: "700" },
  empty: { color: "#9AA4B2", textAlign: "center", marginTop: 20 },
});
