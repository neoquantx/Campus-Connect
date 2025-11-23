import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "../../stores/useAuthStore";
import { fetchUserProfile, updateUserProfile } from "../../services/auth";

export default function EditProfileScreen({ navigation }) {
  const storeUser = useAuthStore((s) => s.user);
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState({ name: "", major: "", graduationYear: "", avatarUrl: "" });

  useEffect(() => {
    const load = async () => {
      if (!storeUser?.id) return;
      const data = await fetchUserProfile(storeUser.id);
      setProfile({
        name: data?.name || storeUser.name || "",
        major: data?.major || "",
        graduationYear: data?.graduationYear || "",
        avatarUrl: data?.avatar || "",
      });
    };
    load();
  }, [storeUser]);

  const handleSave = async () => {
    if (!storeUser?.id) return;
    setLoading(true);
    try {
      await updateUserProfile(storeUser.id, {
        name: profile.name,
        major: profile.major,
        graduationYear: profile.graduationYear,
        avatar: profile.avatarUrl || undefined,
      });
      setLoading(false);
      navigation.goBack();
    } catch (err) {
      setLoading(false);
      console.warn("updateUserProfile failed", err);
      const message = err?.message || JSON.stringify(err) || "Failed to save profile";
      alert(`Failed to save profile: ${message}`);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={{ width: 26 }} />
      </View>

      <Text style={styles.label}>Full Name</Text>
      <TextInput style={styles.input} value={profile.name} onChangeText={(t) => setProfile((p) => ({ ...p, name: t }))} />

      <Text style={styles.label}>Major</Text>
      <TextInput style={styles.input} value={profile.major} onChangeText={(t) => setProfile((p) => ({ ...p, major: t }))} />

      <Text style={styles.label}>Graduation Year</Text>
      <TextInput
        style={styles.input}
        value={String(profile.graduationYear || "")}
        onChangeText={(t) => setProfile((p) => ({ ...p, graduationYear: t }))}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Avatar URL (optional)</Text>
      <TextInput
        style={styles.input}
        value={profile.avatarUrl}
        onChangeText={(t) => setProfile((p) => ({ ...p, avatarUrl: t }))}
        placeholder="https://..."
        placeholderTextColor="#7F8894"
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveText}>Save</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D121C", padding: 16, paddingTop: 40 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 },
  headerTitle: { color: "white", fontSize: 20, fontWeight: "700" },
  label: { color: "#fff", marginTop: 12, marginBottom: 6 },
  input: { backgroundColor: "#131A26", color: "#fff", padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#1E2735" },
  saveBtn: { backgroundColor: "#3A7BFF", padding: 14, borderRadius: 10, alignItems: "center", marginTop: 20 },
  saveText: { color: "#fff", fontWeight: "700" },
});
