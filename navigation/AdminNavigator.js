import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import DashboardScreen from "../screens/admin/DashboardScreen";
import CreateEventScreen from "../screens/admin/CreateEventScreen";
import EditEventScreen from "../screens/admin/EditEventScreen";
import EventListScreen from "../screens/admin/EventListScreen";
import ParticipantsScreen from "../screens/admin/ParticipantsScreen";
import AttendanceScannerScreen from "../screens/admin/AttendanceScannerScreen";

const Stack = createNativeStackNavigator();

export default function AdminNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AdminDashboard" component={DashboardScreen} />
      <Stack.Screen name="AdminCreateEvent" component={CreateEventScreen} />
      <Stack.Screen name="AdminEditEvent" component={EditEventScreen} />
      <Stack.Screen name="AdminEventList" component={EventListScreen} />
      <Stack.Screen name="AdminParticipants" component={ParticipantsScreen} />
      <Stack.Screen name="AdminScanner" component={AttendanceScannerScreen} />
    </Stack.Navigator>
  );
}
