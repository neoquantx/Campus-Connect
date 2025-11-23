import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Switch,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "../../stores/useAuthStore";
import { fetchUserProfile } from "../../services/auth";
import { auth } from "../../firebase/config";

export default function ProfileScreen({ navigation }) {
  const [eventAlerts, setEventAlerts] = useState(true);
  const [reminderAlerts, setReminderAlerts] = useState(false);
  const storeUser = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const [profile, setProfile] = useState({ major: "", graduationYear: "" });

  const loadProfile = async () => {
    const uid = storeUser?.id || auth?.currentUser?.uid;
    if (!uid) return;
    const data = await fetchUserProfile(uid);
    setProfile({
      major: data?.major || "",
      graduationYear: data?.graduationYear || "",
      avatar: data?.avatar || null,
    });
  };

  React.useEffect(() => {
    loadProfile();
  }, [storeUser]);

  // reload profile when screen comes into focus (after EditProfile returns)
  React.useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      loadProfile();
    });
    return unsubscribe;
  }, [navigation]);

  const pickAndUploadAvatar = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        alert("Permission to access media library is required!");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.8,
      });

      if (result.cancelled) return;

      const uid = storeUser?.id || auth?.currentUser?.uid;
      if (!uid) return;

      setAvatarUploading(true);
      const { uploadUserAvatar } = await import("../../services/auth");
      const url = await uploadUserAvatar(uid, result.uri);
      setProfile((p) => ({ ...p, avatar: url }));
      setAvatarUploading(false);
    } catch (err) {
      console.warn(err);
      setAvatarUploading(false);
      alert("Failed to upload avatar");
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 26 }} />
      </View>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        <TouchableOpacity style={styles.avatarContainer} onPress={() => navigation.navigate('EditProfile')}>
          {profile.avatar ? (
            <Image source={{ uri: profile.avatar }} style={styles.avatar} />
          ) : (
            <Image source={require("../../assets/images/avatar.png")} style={styles.avatar} />
          )}
          <View style={styles.checkBadge}>
            <Ionicons name="checkmark" size={16} color="white" />
          </View>
        </TouchableOpacity>

        <Text style={styles.name}>{storeUser?.name || "Alex Taylor"}</Text>
        <Text style={styles.email}>{storeUser?.email || "alex.taylor@university.edu"}</Text>
      </View>

      {/* Personal Information */}
      <Text style={styles.sectionTitle}>Personal Information</Text>

      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Ionicons name="school-outline" size={22} color="#3A7BFF" />
          <View style={styles.cardContent}>
            <Text style={styles.cardLabel}>Major</Text>
            <Text style={styles.cardValue}>{profile.major || "Computer Science"}</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Ionicons name="calendar-outline" size={22} color="#3A7BFF" />
          <View style={styles.cardContent}>
            <Text style={styles.cardLabel}>Graduation Year</Text>
            <Text style={styles.cardValue}>{profile.graduationYear || "2025"}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("EditProfile") }>
        <View style={styles.cardRow}>
          <Ionicons name="create-outline" size={22} color="#3A7BFF" />
          <Text style={styles.cardValue}>Edit Profile</Text>
          <Ionicons
            name="chevron-forward"
            size={20}
            color="#7F8894"
            style={styles.chevron}
          />
        </View>
      </TouchableOpacity>

      {/* Activity & History */}
      <Text style={styles.sectionTitle}>Activity & History</Text>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('PastRegistrations')}>
        <View style={styles.cardRow}>
          <Ionicons name="time-outline" size={22} color="#3A7BFF" />
          <Text style={styles.cardValue}>Past Registrations</Text>
          <Ionicons
            name="chevron-forward"
            size={20}
            color="#7F8894"
            style={styles.chevron}
          />
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('SavedEvents')}>
        <View style={styles.cardRow}>
          <Ionicons name="bookmark-outline" size={22} color="#3A7BFF" />
          <Text style={styles.cardValue}>Saved Events</Text>
          <Ionicons
            name="chevron-forward"
            size={20}
            color="#7F8894"
            style={styles.chevron}
          />
        </View>
      </TouchableOpacity>

      {/* Preferences */}
      <Text style={styles.sectionTitle}>Preferences</Text>

      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Ionicons name="notifications-outline" size={22} color="#3A7BFF" />
          <Text style={styles.cardValue}>New Event Alerts</Text>

          <Switch
            value={eventAlerts}
            onValueChange={setEventAlerts}
            trackColor={{ false: "#1E2735", true: "#3A7BFF" }}
            thumbColor="#f4f3f4"
            style={styles.switch}
          />
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Ionicons name="alarm-outline" size={22} color="#3A7BFF" />
          <Text style={styles.cardValue}>Reminder Notifications</Text>

          <Switch
            value={reminderAlerts}
            onValueChange={setReminderAlerts}
            trackColor={{ false: "#1E2735", true: "#3A7BFF" }}
            thumbColor="#f4f3f4"
            style={styles.switch}
          />
        </View>
      </View>

      {/* Account Section */}
      <Text style={styles.sectionTitle}>Account</Text>

      <TouchableOpacity style={styles.card}>
        <View style={styles.cardRow}>
          <Ionicons name="help-circle-outline" size={22} color="#3A7BFF" />
          <Text style={styles.cardValue}>Help & Support</Text>
          <Ionicons
            name="chevron-forward"
            size={20}
            color="#7F8894"
            style={styles.chevron}
          />
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={async () => {
          try {
            await logout();
          } catch (err) {
            console.warn("Logout failed", err);
          }
        }}
      >
        <View style={styles.cardRow}>
          <Ionicons name="log-out-outline" size={22} color="#FF4C4C" />
          <Text style={[styles.cardValue, { color: "#FF4C4C" }]}>
            Log Out
          </Text>
        </View>
      </TouchableOpacity>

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
    marginBottom: 20,
  },

  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },

  profileSection: {
    alignItems: "center",
    marginBottom: 25,
  },

  avatarContainer: {
    position: "relative",
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  checkBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#3A7BFF",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 0,
    right: 0,
  },

  name: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
    marginTop: 12,
  },

  email: {
    color: "#9AA4B2",
    fontSize: 14,
    marginTop: 4,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
    marginTop: 15,
  },

  card: {
    backgroundColor: "#131A26",
    borderRadius: 12,
    padding: 14,
    borderColor: "#1E2735",
    borderWidth: 1,
    marginBottom: 12,
  },

  cardRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  cardContent: {
    marginLeft: 12,
  },

  cardLabel: {
    color: "#9AA4B2",
    fontSize: 12,
  },

  cardValue: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    marginLeft: 12,
  },

  chevron: {
    marginLeft: "auto",
  },

  switch: {
    marginLeft: "auto",
  },
});
