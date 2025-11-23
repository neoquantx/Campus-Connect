import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getAllAdminEvents, deleteEvent } from "../../services/events";

const FILTER_TABS = ["Upcoming", "Past", "Draft"];

export default function EventListScreen({ navigation }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("Upcoming");

  const loadEvents = async () => {
    try {
      setLoading(true);
      const data = await getAllAdminEvents();
      setEvents(data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      alert("Could not load events.");
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      loadEvents();
    });

    return unsubscribe;
  }, [navigation]);

  const filterEvents = () => {
    let filtered = events;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter((event) =>
        event.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by tab
    const now = new Date();
    if (activeTab === "Upcoming") {
      filtered = filtered.filter(
        (event) => new Date(event.date) >= now && event.status !== "draft"
      );
    } else if (activeTab === "Past") {
      filtered = filtered.filter((event) => new Date(event.date) < now);
    } else if (activeTab === "Draft") {
      filtered = filtered.filter((event) => event.status === "draft");
    }

    return filtered;
  };

  const filteredEvents = filterEvents();

  const handleDelete = (id) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this event?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteEvent(id);
              loadEvents();
            } catch (err) {
              alert("Failed to delete event");
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#3A7BFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.openDrawer?.()}>
            <Ionicons name="menu" size={28} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Events</Text>
        </View>
        <View style={styles.avatar}>
          <Ionicons name="person-circle" size={40} color="#3A7BFF" />
        </View>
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
            placeholder="Search events..."
            placeholderTextColor="#7F8894"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Filter Tabs */}
        <View style={styles.tabsContainer}>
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
              {activeTab === tab && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Events List */}
        <View style={styles.eventsContainer}>
          {filteredEvents.length === 0 ? (
            <Text style={styles.emptyText}>No events found.</Text>
          ) : (
            filteredEvents.map((event, index) => (
              <View key={event._id || index} style={styles.eventCard}>
                {/* Event Header with Title and Delete */}
                <View style={styles.cardHeader}>
                  <View style={styles.titleSection}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <View
                      style={[
                        styles.statusBadge,
                        activeTab === "Past"
                          ? styles.pastBadge
                          : activeTab === "Draft"
                          ? styles.draftBadge
                          : styles.upcomingBadge,
                      ]}
                    >
                      <Text style={styles.statusText}>{activeTab}</Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.actionBtn}
                    onPress={() => handleDelete(event._id)}
                  >
                    <Ionicons name="trash-outline" size={24} color="#FF5C5C" />
                  </TouchableOpacity>
                </View>

                {/* Event Details */}
                <View style={styles.detailsRow}>
                  <View style={styles.detailItem}>
                    <Ionicons
                      name="calendar-outline"
                      size={18}
                      color="#3A7BFF"
                    />
                    <Text style={styles.detailText}>
                      {new Date(event.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Ionicons name="time-outline" size={18} color="#3A7BFF" />
                    <Text style={styles.detailText}>
                      {event.startTime || "9:00 AM"}
                    </Text>
                  </View>
                </View>

                <View style={styles.detailsRow}>
                  <View style={styles.detailItem}>
                    <Ionicons
                      name="location-outline"
                      size={18}
                      color="#3A7BFF"
                    />
                    <Text style={styles.detailText}>{event.location}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Ionicons
                      name="people-outline"
                      size={18}
                      color="#3A7BFF"
                    />
                    <Text style={styles.detailText}>
                      {event.registered || 0} registered
                    </Text>
                  </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={styles.actionBtn}
                    onPress={() =>
                      navigation.navigate("AdminEditEvent", { event })
                    }
                  >
                    <Ionicons name="create-outline" size={20} color="white" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.actionBtn}
                    onPress={() =>
                      navigation.navigate("AdminParticipants", {
                        eventId: event._id,
                        event: event,
                      })
                    }
                  >
                    <Ionicons name="people-outline" size={20} color="white" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.actionBtn}
                    onPress={() =>
                      navigation.navigate("AdminScanner", { eventId: event._id })
                    }
                  >
                    <Ionicons name="qr-code-outline" size={20} color="white" />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("AdminCreateEvent")}
      >
        <Ionicons name="add" size={32} color="white" />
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
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "white",
    marginLeft: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#131A26",
    justifyContent: "center",
    alignItems: "center",
  },

  /* Search */
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#131A26",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 16,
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
    paddingHorizontal: 16,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#1E2735",
  },
  tab: {
    paddingVertical: 12,
    paddingRight: 20,
  },
  activeTab: {},
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#7F8894",
  },
  activeTabText: {
    color: "white",
  },
  tabIndicator: {
    height: 3,
    backgroundColor: "#3A7BFF",
    width: 60,
    marginTop: 8,
  },

  /* Events Container */
  scrollContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
  eventsContainer: {
    marginTop: 8,
  },
  emptyText: {
    color: "#7F8894",
    fontSize: 14,
    textAlign: "center",
    marginTop: 40,
  },

  /* Event Card */
  eventCard: {
    backgroundColor: "#131A26",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1E2735",
    padding: 16,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  titleSection: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "white",
    marginRight: 8,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  upcomingBadge: {
    backgroundColor: "#3A7BFF",
  },
  pastBadge: {
    backgroundColor: "#7F8894",
  },
  draftBadge: {
    backgroundColor: "#6A4CFF",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
    color: "white",
  },

  /* Details */
  detailsRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  detailText: {
    fontSize: 13,
    color: "#7F8894",
    marginLeft: 6,
  },

  /* Action Buttons */
  actionButtons: {
    flexDirection: "row",
    marginTop: 12,
    justifyContent: "space-between",
  },
  actionBtn: {
    backgroundColor: "#3A7BFF",
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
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
