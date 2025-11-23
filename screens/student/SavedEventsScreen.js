import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db, auth } from "../../firebase/config";

export default function SavedEventsScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const currentUser = auth.currentUser;
      if (!currentUser) {
        setEvents([]);
        setLoading(false);
        return;
      }

      try {
        const q = query(collection(db, "savedEvents"), where("userId", "==", currentUser.uid));
        const snap = await getDocs(q);
        const items = snap.docs.map((d) => ({ _id: d.id, ...d.data() }));
        setEvents(items);
      } catch (err) {
        console.warn("Failed to load saved events", err);
        setEvents([]);
      }

      setLoading(false);
    };
    load();
  }, []);

  if (loading) return <View style={styles.center}><ActivityIndicator/></View>;

  return (
    <View style={styles.container}>
      <FlatList
        data={events}
        keyExtractor={(i) => i._id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('EventDetails', { eventId: item.eventId })}>
            <Text style={styles.title}>{item.title || item.event?.title || 'Saved Event'}</Text>
            <Text style={styles.subtitle}>{item.event?.location || ''}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No saved events yet.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D121C', padding: 12, paddingTop: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0D121C' },
  item: { backgroundColor: '#131A26', padding: 14, borderRadius: 10, marginBottom: 10 },
  title: { color: '#fff', fontWeight: '700' },
  subtitle: { color: '#9AA4B2', marginTop: 6 },
  empty: { color: '#9AA4B2', textAlign: 'center', marginTop: 20 },
});
