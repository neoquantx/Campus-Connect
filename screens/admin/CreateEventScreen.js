import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { createEvent } from "../../services/events";

export default function CreateEventScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [capacity, setCapacity] = useState("");
  const [category, setCategory] = useState("Technical");
  const [coverImage, setCoverImage] = useState("https://picsum.photos/seed/event/600/400");

  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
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
        status: "published",
      };

      await createEvent(data);

      setLoading(false);
      alert("Event created successfully!");

      navigation.goBack();
    } catch (err) {
      setLoading(false);
      alert(err?.message || "Failed to create event");
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create New Event</Text>
        <View style={{ width: 26 }} />
      </View>

      {/* Image Upload Section */}
      <View style={styles.imageBox}>
        <Ionicons name="image-outline" size={48} color="#7F8894" />
        <Text style={styles.imageTitle}>Add Event Cover Image</Text>
        <Text style={styles.imageSubtitle}>
          Upload a high-quality image to represent your event.
        </Text>
        <TouchableOpacity style={styles.uploadBtn}>
          <Text style={styles.uploadBtnText}>Upload Image</Text>
        </TouchableOpacity>
      </View>

      {/* Event Name */}
      <Text style={styles.label}>Event Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Homecoming Bonfire"
        placeholderTextColor="#7F8894"
        value={title}
        onChangeText={setTitle}
      />

      {/* Event Description */}
      <Text style={styles.label}>Event Description</Text>
      <TextInput
        style={[styles.input, styles.descInput]}
        placeholder="Join us for the annual homecoming bonfire with music, food, and fun!"
        placeholderTextColor="#7F8894"
        multiline
        value={description}
        onChangeText={setDescription}
      />

      {/* Category */}
      <Text style={styles.label}>Category</Text>
      <View style={styles.categoryRow}>
        <TouchableOpacity
          style={[styles.categoryBtn, category === "Technical" && styles.categoryBtnActive]}
          onPress={() => setCategory("Technical")}
        >
          <Text style={[styles.categoryText, category === "Technical" && styles.categoryTextActive]}>
            Technical
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.categoryBtn, category === "Non-Technical" && styles.categoryBtnActive]}
          onPress={() => setCategory("Non-Technical")}
        >
          <Text style={[styles.categoryText, category === "Non-Technical" && styles.categoryTextActive]}>
            Non-Technical
          </Text>
        </TouchableOpacity>
      </View>

      {/* Date */}
      <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
      <View style={styles.dateInput}>
        <TextInput
          style={styles.dateInputField}
          placeholder="2025-11-22"
          placeholderTextColor="#7F8894"
          value={date}
          onChangeText={setDate}
        />
        <Ionicons name="calendar-outline" size={20} color="#7F8894" />
      </View>

      {/* Start Time & End Time */}
      <View style={styles.timeRow}>
        <View style={styles.timeCol}>
          <Text style={styles.label}>Start Time (HH:MM AM/PM)</Text>
          <View style={styles.timeInput}>
            <TextInput
              style={styles.timeInputField}
              placeholder="10:30 AM"
              placeholderTextColor="#7F8894"
              value={startTime}
              onChangeText={setStartTime}
            />
            <Ionicons name="time-outline" size={20} color="#7F8894" />
          </View>
        </View>

        <View style={styles.timeCol}>
          <Text style={styles.label}>End Time (HH:MM AM/PM)</Text>
          <View style={styles.timeInput}>
            <TextInput
              style={styles.timeInputField}
              placeholder="12:00 PM"
              placeholderTextColor="#7F8894"
              value={endTime}
              onChangeText={setEndTime}
            />
            <Ionicons name="time-outline" size={20} color="#7F8894" />
          </View>
        </View>
      </View>

      {/* Location & Capacity */}
      <View style={styles.row}>
        <View style={styles.col}>
          <Text style={styles.label}>Location</Text>
          <View style={styles.locationInput}>
            <TextInput
              style={styles.locationInputField}
              placeholder="Main Quad"
              placeholderTextColor="#7F8894"
              value={location}
              onChangeText={setLocation}
            />
            <Ionicons name="location-outline" size={20} color="#7F8894" />
          </View>
        </View>

        <View style={styles.col}>
          <Text style={styles.label}>Capacity</Text>
          <TextInput
            style={styles.input}
            placeholder="150"
            placeholderTextColor="#7F8894"
            value={capacity}
            onChangeText={setCapacity}
            keyboardType="numeric"
          />
        </View>
      </View>

      {/* Create Button */}
      <TouchableOpacity style={styles.createBtn} onPress={handleCreate} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.btnText}>Create Event</Text>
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
    marginBottom: 24,
  },

  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },

  imageBox: {
    backgroundColor: "#131A26",
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#3A7BFF",
    padding: 32,
    alignItems: "center",
    marginBottom: 24,
  },

  imageTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 12,
  },

  imageSubtitle: {
    color: "#7F8894",
    fontSize: 13,
    marginTop: 4,
    marginBottom: 16,
    textAlign: "center",
  },

  uploadBtn: {
    backgroundColor: "#3A7BFF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },

  uploadBtnText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },

  label: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 16,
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

  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },

  timeCol: {
    flex: 1,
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

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },

  col: {
    flex: 1,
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

  categoryRow: {
    flexDirection: "row",
    gap: 12,
  },

  categoryBtn: {
    flex: 1,
    backgroundColor: "#131A26",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1E2735",
    paddingVertical: 12,
    alignItems: "center",
  },

  categoryBtnActive: {
    backgroundColor: "#3A7BFF",
    borderColor: "#3A7BFF",
  },

  categoryText: {
    color: "#7F8894",
    fontSize: 14,
    fontWeight: "600",
  },

  categoryTextActive: {
    color: "white",
  },

  createBtn: {
    backgroundColor: "#3A7BFF",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 20,
  },

  btnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
});
