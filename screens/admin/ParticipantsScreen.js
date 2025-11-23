import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getParticipants, checkinParticipant } from "../../services/events";

const FILTER_TABS = ["All", "Checked-in", "Registered", "Waitlist"];

export default function AdminParticipantsScreen({ route, navigation }) {
  const { eventId, event } = route.params || {};

  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  const loadParticipants = async () => {
    try {
      setLoading(true);
      const data = await getParticipants(eventId);
      setParticipants(data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      alert("Could not load participants");
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadParticipants);
    return unsubscribe;
  }, [navigation]);

  const handleCheckin = async (regId) => {
    try {
      await checkinParticipant(regId);
      loadParticipants();
    } catch (err) {
      alert("Failed to check-in");
    }
  };

  const filterParticipants = () => {
    let filtered = participants;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (reg) =>
          (reg.user?.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
          (reg.user?.email || "").toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by tab
    if (activeTab === "Checked-in") {
      filtered = filtered.filter((reg) => reg.status === "checked-in");
    } else if (activeTab === "Registered") {
      filtered = filtered.filter((reg) => reg.status === "registered");
    } else if (activeTab === "Waitlist") {
      filtered = filtered.filter((reg) => reg.status === "waitlisted");
    }

    return filtered;
  };

  const filteredParticipants = filterParticipants();

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#3A7BFF" />
      </View>
    );
  }

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case "checked-in":
        return { backgroundColor: "#10B981", label: "Checked-in" };
      case "registered":
        return { backgroundColor: "#F59E0B", label: "Registered" };
      case "waitlisted":
        return { backgroundColor: "#EAB308", label: "Waitlisted" };
      default:
        return { backgroundColor: "#7F8894", label: status };
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{event?.title || "Participants"}</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollContent}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search"
            size={20}
            color="#7F8894"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or email..."
            placeholderTextColor="#7F8894"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Filter Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabsContainer}
        >
          {FILTER_TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab,
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Participant Count */}
        <Text style={styles.countText}>{filteredParticipants.length} Participants</Text>

        {/* Participants List */}
        {filteredParticipants.length === 0 ? (
          <Text style={styles.emptyText}>No participants found.</Text>
        ) : (
          filteredParticipants.map((reg) => {
            const statusInfo = getStatusBadgeStyle(reg.status);
            return (
              <View key={reg.id} style={styles.participantCard}>
                {/* Avatar and Info */}
                <View style={styles.cardContent}>
                  <View style={styles.avatar}>
                    <Ionicons
                      name="person-circle"
                      size={48}
                      color="#3A7BFF"
                    />
                  </View>

                  <View style={styles.info}>
                    <Text style={styles.participantName}>
                      {reg.user?.name || "Unknown User"}
                    </Text>
                    <Text style={styles.participantEmail}>
                      {reg.user?.email || "No email"}
                    </Text>
                  </View>

                  {/* Status Badge */}
                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: statusInfo.backgroundColor },
                    ]}
                  >
                    <Text style={styles.statusBadgeText}>
                      {statusInfo.label}
                    </Text>
                  </View>
                </View>
              </View>
            );
          })
        )}

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Floating Action Button - Check-in Scanner */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("AdminScanner", { eventId })}
      >
        <Ionicons name="qr-code-outline" size={32} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D121C",
  },
  loader: {
    flex: 1,
    backgroundColor: "#0D121C",
    justifyContent: "center",
    alignItems: "center",
  },

  /* Header */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#0D121C",
    borderBottomWidth: 1,
    borderBottomColor: "#1E2735",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "white",
    flex: 1,
    textAlign: "center",
  },

  /* Scroll Content */
  scrollContent: {
    flex: 1,
    paddingHorizontal: 16,
  },

  /* Search */
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#131A26",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: "#1E2735",
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    color: "white",
    fontSize: 14,
  },

  /* Tabs */
  tabsContainer: {
    flexDirection: "row",
    marginVertical: 12,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: 8,
    borderRadius: 8,
    backgroundColor: "#131A26",
    borderWidth: 1,
    borderColor: "#1E2735",
  },
  activeTab: {
    backgroundColor: "#3A7BFF",
    borderColor: "#3A7BFF",
  },
  tabText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#7F8894",
  },
  activeTabText: {
    color: "white",
  },

  /* Count */
  countText: {
    fontSize: 16,
    fontWeight: "700",
    color: "white",
    marginTop: 8,
    marginBottom: 12,
  },

  /* Participant Card */
  participantCard: {
    backgroundColor: "#131A26",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1E2735",
    padding: 12,
    marginBottom: 12,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  participantName: {
    fontSize: 15,
    fontWeight: "700",
    color: "white",
    marginBottom: 2,
  },
  participantEmail: {
    fontSize: 12,
    color: "#7F8894",
  },

  /* Status Badge */
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "white",
  },

  /* Empty State */
  emptyText: {
    color: "#7F8894",
    fontSize: 14,
    textAlign: "center",
    marginTop: 40,
  },

  /* FAB */
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#3A7BFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#3A7BFF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
});
