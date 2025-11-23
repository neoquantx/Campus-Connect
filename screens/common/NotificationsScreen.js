import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function NotificationsScreen({ navigation }) {
  const notificationsToday = [
    {
      id: 1,
      icon: "time-outline",
      title: "Upcoming: ‘Tech Summit 2024’ starts in 1 hour.",
      message:
        "Don’t be late! Find the agenda and speaker list here.",
      time: "2h ago",
      color: "#376BFF",
      unread: true,
    },
    {
      id: 2,
      icon: "checkmark-circle-outline",
      title: "Success! You're registered for the ‘Annual Music Fest’.",
      message: "Your ticket has been added to your profile.",
      time: "10:30 AM",
      color: "#2ECC71",
      unread: false,
    },
    {
      id: 3,
      icon: "notifications-outline",
      title: "Just Added: A workshop on ‘Public Speaking’ is now open for registration.",
      message:
        "Seats are limited, register now to secure your spot!",
      time: "9:45 AM",
      color: "#5DA8FF",
      unread: true,
    },
  ];

  const notificationsYesterday = [
    {
      id: 4,
      icon: "location-outline",
      title:
        "Location Change: The ‘Career Fair’ has been moved to the Main Auditorium.",
      message:
        "Please note the updated venue details.",
      time: "3:15 PM",
      color: "#E67E22",
      unread: false,
    },
    {
      id: 5,
      icon: "star-outline",
      title:
        "New feature alert! You can now share events with friends.",
      message:
        "Tap the share icon on any event detail page.",
      time: "11:00 AM",
      color: "#9B59B6",
      unread: false,
    },
  ];

  const renderNotification = (item) => (
    <View
      key={item.id}
      style={[
        styles.notificationCard,
        item.unread && styles.unreadCard,
      ]}
    >
      <View style={[styles.iconCircle, { backgroundColor: item.color }]}>
        <Ionicons name={item.icon} size={20} color="white" />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.notificationTitle}>{item.title}</Text>
        <Text style={styles.notificationMessage}>{item.message}</Text>
        <Text style={styles.notificationTime}>{item.time}</Text>
      </View>

      {item.unread && <View style={styles.unreadDot} />}
    </View>
  );

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Notifications</Text>

        <TouchableOpacity>
          <Text style={styles.markAll}>Mark all as read</Text>
        </TouchableOpacity>
      </View>

      {/* Today */}
      <View style={{ marginTop: 10 }}>
        {notificationsToday.map((n) => renderNotification(n))}
      </View>

      {/* Yesterday Header */}
      <Text style={styles.sectionHeader}>YESTERDAY</Text>

      {/* Yesterday Notifications */}
      {notificationsYesterday.map((n) => renderNotification(n))}

      <View style={{ height: 40 }} />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D121C",
    paddingHorizontal: 16,
    paddingTop: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },

  markAll: {
    color: "#3A7BFF",
    fontSize: 13,
  },

  sectionHeader: {
    color: "#9AA4B2",
    fontSize: 13,
    marginVertical: 10,
    marginLeft: 6,
    fontWeight: "700",
  },

  notificationCard: {
    backgroundColor: "#131A26",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1E2735",
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },

  unreadCard: {
    backgroundColor: "#162032",
  },

  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  notificationTitle: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
  },

  notificationMessage: {
    color: "#9AA4B2",
    fontSize: 13,
    marginBottom: 4,
  },

  notificationTime: {
    color: "#768095",
    fontSize: 12,
  },

  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#3A7BFF",
    marginLeft: 10,
    marginTop: 10,
  },
});
