import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Image,
  Switch,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { updateEvent } from "../../services/events";

export default function EditEventScreen({ route, navigation }) {
  const { event } = route.params;

  const [title, setTitle] = useState(event.title || "");
  const [date, setDate] = useState(event.date || "");
  const [startTime, setStartTime] = useState(event.startTime || "");
  const [endTime, setEndTime] = useState(event.endTime || "");
  const [location, setLocation] = useState(event.location || "");
  const [description, setDescription] = useState(event.description || "");
  const [capacity, setCapacity] = useState(String(event.capacity || ""));
  const [category, setCategory] = useState(event.category || "Technical");
  const [coverImage, setCoverImage] = useState(event.coverImage || "https://picsum.photos/seed/event/600/400");
  const [isPrivate, setIsPrivate] = useState(event.isPrivate || false);

  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    if (!title || !date || !location || !description) {
      alert("Please fill all required fields!");
      return;
    }

    try {
      setLoading(true);

      const data = {
        title,
        date,
        startTime,
        endTime,
        location,
        description,
        capacity: Number(capacity) || 0,
        category,
        coverImage,
        isPrivate,
      };

      await updateEvent(event._id, data);

      setLoading(false);
      alert("Event updated successfully!");
      navigation.goBack();
    } catch (err) {
      setLoading(false);
      alert(err?.message || "Update failed");
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Event</Text>
        <View style={{ width: 26 }} />
      </View>

      {/* Image Section */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: coverImage }}
          style={styles.eventImage}
        />
        <TouchableOpacity style={styles.changeImageBtn}>
          <Ionicons name="pencil" size={18} color="white" />
          <Text style={styles.changeImageText}>Change Image</Text>
        </TouchableOpacity>
      </View>

      {/* Event Name */}
      <Text style={styles.label}>Event Name</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Event name"
        placeholderTextColor="#7F8894"
      />

      {/* Description */}
      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.descInput]}
        value={description}
        onChangeText={setDescription}
        placeholder="Event description"
        placeholderTextColor="#7F8894"
        multiline
      />

      {/* Date */}
      <Text style={styles.label}>Date</Text>
      <View style={styles.dateInput}>
        <TextInput
          style={styles.dateInputField}
          value={date}
          onChangeText={setDate}
          placeholder="Select Date"
          placeholderTextColor="#7F8894"
        />
        <Ionicons name="calendar-outline" size={20} color="#7F8894" />
      </View>

      {/* Start Time */}
      <Text style={styles.label}>Start Time</Text>
      <View style={styles.timeInput}>
        <TextInput
          style={styles.timeInputField}
          value={startTime}
          onChangeText={setStartTime}
          placeholder="00:00 AM"
          placeholderTextColor="#7F8894"
        />
        <Ionicons name="time-outline" size={20} color="#7F8894" />
      </View>

      {/* End Time */}
      <Text style={styles.label}>End Time</Text>
      <View style={styles.timeInput}>
        <TextInput
          style={styles.timeInputField}
          value={endTime}
          onChangeText={setEndTime}
          placeholder="00:00 PM"
          placeholderTextColor="#7F8894"
        />
        <Ionicons name="time-outline" size={20} color="#7F8894" />
      </View>

      {/* Location */}
      <Text style={styles.label}>Location</Text>
      <View style={styles.locationInput}>
        <TextInput
          style={styles.locationInputField}
          value={location}
          onChangeText={setLocation}
          placeholder="Enter location"
          placeholderTextColor="#7F8894"
        />
        <Ionicons name="location-outline" size={20} color="#7F8894" />
      </View>

      {/* Max Capacity & Category */}
      <View style={styles.row}>
        <View style={styles.col}>
          <Text style={styles.label}>Max Capacity</Text>
          <TextInput
            style={styles.input}
            value={capacity}
            onChangeText={setCapacity}
            placeholder="250"
            keyboardType="numeric"
            placeholderTextColor="#7F8894"
          />
        </View>

        <View style={styles.col}>
          <Text style={styles.label}>Category</Text>
          <View style={styles.categoryRow}>
            <TouchableOpacity
              style={[styles.categoryBtn, category === "Technical" && styles.categoryBtnActive]}
              onPress={() => setCategory("Technical")}
            >
              <Text style={[styles.categoryBtnText, category === "Technical" && styles.categoryBtnTextActive]}>
                Tech
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.categoryBtn, category === "Non-Technical" && styles.categoryBtnActive]}
              onPress={() => setCategory("Non-Technical")}
            >
              <Text style={[styles.categoryBtnText, category === "Non-Technical" && styles.categoryBtnTextActive]}>
                Non-Tech
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Make Event Private */}
      <View style={styles.privateContainer}>
        <View style={styles.privateInfo}>
          <Text style={styles.privateTitle}>Make Event Private</Text>
          <Text style={styles.privateSubtitle}>
            Only invited members can see this event.
          </Text>
        </View>
        <Switch
          value={isPrivate}
          onValueChange={setIsPrivate}
          trackColor={{ false: "#1E2735", true: "#3A7BFF" }}
          thumbColor="white"
        />
      </View>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveBtn} onPress={handleUpdate} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.saveText}>Save Changes</Text>
        )}
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D121C",
    padding: 16,
    paddingTop: 40,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },

  imageContainer: {
    position: "relative",
    marginBottom: 24,
    borderRadius: 12,
    overflow: "hidden",
  },

  eventImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
  },

  changeImageBtn: {
    position: "absolute",
    bottom: 12,
    right: 12,
    backgroundColor: "rgba(58, 123, 255, 0.9)",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  changeImageText: {
    color: "white",
    fontWeight: "600",
    fontSize: 13,
    marginLeft: 6,
  },

  label: {
    color: "white",
    marginTop: 16,
    marginBottom: 8,
    fontSize: 14,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#131A26",
    borderRadius: 10,
    padding: 12,
    color: "white",
    borderWidth: 1,
    borderColor: "#1E2735",
    fontSize: 14,
  },

  descInput: {
    height: 100,
    textAlignVertical: "top",
  },

  dateInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#131A26",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1E2735",
    paddingHorizontal: 12,
  },

  dateInputField: {
    flex: 1,
    padding: 12,
    color: "white",
    fontSize: 14,
  },

  timeInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#131A26",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1E2735",
    paddingHorizontal: 12,
  },

  timeInputField: {
    flex: 1,
    padding: 12,
    color: "white",
    fontSize: 14,
  },

  locationInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#131A26",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1E2735",
    paddingHorizontal: 12,
  },

  locationInputField: {
    flex: 1,
    padding: 12,
    color: "white",
    fontSize: 14,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },

  col: {
    flex: 1,
  },

  categoryRow: {
    flexDirection: "row",
    gap: 8,
  },

  categoryBtn: {
    flex: 1,
    backgroundColor: "#131A26",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#1E2735",
    paddingVertical: 10,
    alignItems: "center",
  },

  categoryBtnActive: {
    backgroundColor: "#3A7BFF",
    borderColor: "#3A7BFF",
  },

  categoryBtnText: {
    color: "#7F8894",
    fontSize: 12,
    fontWeight: "600",
  },

  categoryBtnTextActive: {
    color: "white",
  },

  categoryText: {
    color: "white",
    fontSize: 14,
    paddingVertical: 2,
  },

  privateContainer: {
    backgroundColor: "#131A26",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1E2735",
    padding: 16,
    marginTop: 16,
    marginBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  privateInfo: {
    flex: 1,
    marginRight: 12,
  },

  privateTitle: {
    color: "white",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
  },

  privateSubtitle: {
    color: "#7F8894",
    fontSize: 13,
  },

  saveBtn: {
    backgroundColor: "#3A7BFF",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  saveText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
});
