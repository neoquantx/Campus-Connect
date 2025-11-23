import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
  Image,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { getAllEvents, saveEventForUser, unsaveEventForUser, getSavedEventsForUser } from "../../services/events";

const CATEGORIES = ["All", "Technical", "Non-Technical"];

export default function HomeScreen({ navigation }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [bookmarkedEvents, setBookmarkedEvents] = useState([]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await getAllEvents();
      setEvents(data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      alert("Could not load events");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    // load saved/bookmarked events for this user
    const loadSaved = async () => {
      try {
        const saved = await getSavedEventsForUser();
        const ids = saved.map((s) => s.eventId).filter(Boolean);
        setBookmarkedEvents(ids);
      } catch (err) {
        console.warn("Failed to load saved events", err?.message);
      }
    };
    loadSaved();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchEvents().finally(() => setRefreshing(false));
  };

  const filterEvents = () => {
    let filtered = events;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter((event) =>
        event.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (activeCategory !== "All") {
      filtered = filtered.filter(
        (event) => event.category?.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    return filtered;
  };

  const toggleBookmark = (eventId) => {
    // optimistic UI update + persist to Firestore
    if (bookmarkedEvents.includes(eventId)) {
      setBookmarkedEvents((prev) => prev.filter((id) => id !== eventId));
      unsaveEventForUser(eventId).catch((err) => console.warn("unsave failed", err));
    } else {
      setBookmarkedEvents((prev) => [...prev, eventId]);
      const evt = events.find((e) => e._id === eventId);
      saveEventForUser(evt).catch((err) => console.warn("save failed", err));
    }
  };

  const filteredEvents = filterEvents();

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#3A7BFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer?.()}>
          <Ionicons name="menu" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>UniEvents</Text>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={26} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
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

        {/* Category Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
        >
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryBtn,
                activeCategory === category && styles.categoryBtnActive,
              ]}
              onPress={() => setActiveCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Events List */}
        {filteredEvents.length === 0 ? (
          <Text style={styles.emptyText}>No events available.</Text>
        ) : (
          filteredEvents.map((item) => (
            <TouchableOpacity
              key={item._id}
              style={styles.eventCard}
              onPress={() => navigation.navigate("EventDetails", { event: item })}
            >
              {/* Event Image with Bookmark */}
              <View style={styles.imageContainer}>
                <Image
                  source={{ uri: item.coverImage || "https://picsum.photos/300" }}
                  style={styles.eventImage}
                />
                <TouchableOpacity
                  style={styles.bookmarkBtn}
                  onPress={() => toggleBookmark(item._id)}
                >
                  <Ionicons
                    name={
                      bookmarkedEvents.includes(item._id)
                        ? "bookmark"
                        : "bookmark-outline"
                    }
                    size={24}
                    color={
                      bookmarkedEvents.includes(item._id) ? "#3A7BFF" : "white"
                    }
                  />
                </TouchableOpacity>
              </View>

              {/* Event Info */}
              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>{item.title}</Text>

                <View style={styles.row}>
                  <Ionicons name="calendar-outline" size={16} color="#7F8894" />
                  <Text style={styles.eventDate}>
                    {new Date(item.date).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })},
                    {" "}
                    {new Date(item.date).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Text>
                </View>

                <View style={styles.row}>
                  <Ionicons name="location-outline" size={16} color="#7F8894" />
                  <Text style={styles.eventLocation}>{item.location}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}

        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D121C",
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0D121C",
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

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "white",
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

  /* Categories */
  categoriesContainer: {
    flexDirection: "row",
    marginBottom: 16,
  },

  categoryBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: "#131A26",
    borderWidth: 1,
    borderColor: "#1E2735",
  },

  categoryBtnActive: {
    backgroundColor: "#3A7BFF",
    borderColor: "#3A7BFF",
  },

  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#7F8894",
  },

  categoryTextActive: {
    color: "white",
  },

  /* Events */
  emptyText: {
    color: "#7F8894",
    fontSize: 14,
    textAlign: "center",
    marginTop: 40,
  },

  eventCard: {
    backgroundColor: "#131A26",
    borderRadius: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#1E2735",
    overflow: "hidden",
  },

  imageContainer: {
    position: "relative",
    width: "100%",
    height: 160,
  },

  eventImage: {
    width: "100%",
    height: 160,
  },

  bookmarkBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
  },

  eventInfo: {
    padding: 14,
  },

  eventTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },

  eventDate: {
    color: "#7F8894",
    marginLeft: 6,
    fontSize: 13,
  },

  eventLocation: {
    color: "#7F8894",
    marginLeft: 6,
    fontSize: 13,
  },
});
