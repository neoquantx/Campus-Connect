import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

// Screens
import HomeScreen from "../screens/student/HomeScreen";
import MyEventsScreen from "../screens/student/MyEventsScreen";
import ProfileScreen from "../screens/student/ProfileScreen";
import NotificationsScreen from "../screens/common/NotificationsScreen";
import EditProfileScreen from "../screens/student/EditProfileScreen";
import PastRegistrationsScreen from "../screens/student/PastRegistrationsScreen";
import SavedEventsScreen from "../screens/student/SavedEventsScreen";

// Extra Screens
import EventDetailsScreen from "../screens/student/EventDetailsScreen";
import RegistrationSuccessScreen from "../screens/student/RegistrationSuccessScreen";
import QrTicketScreen from "../screens/student/QrTicketScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

/* Stack for Home & details */
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
      <Stack.Screen name="RegistrationSuccess" component={RegistrationSuccessScreen} />
      <Stack.Screen name="QrTicket" component={QrTicketScreen} />
    </Stack.Navigator>
  );
}

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#131A26",
          height: 60,
          borderTopColor: "#1E2735",
        },
        tabBarActiveTintColor: "#3A7BFF",
        tabBarInactiveTintColor: "#7F8894",
      }}
    >
      <Tab.Screen
        name="StudentHome"
        component={HomeStack}
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={22} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="StudentEvents"
        component={MyEventsScreen}
        options={{
          title: "My Events",
          tabBarIcon: ({ color }) => (
            <Ionicons name="ticket-outline" size={22} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="StudentNotifications"
        component={NotificationsScreen}
        options={{
          title: "Alerts",
          tabBarIcon: ({ color }) => (
            <Ionicons name="notifications-outline" size={22} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="StudentProfile"
        component={ProfileScreen}
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-outline" size={22} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function StudentNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={Tabs} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="PastRegistrations" component={PastRegistrationsScreen} />
      <Stack.Screen name="SavedEvents" component={SavedEventsScreen} />
    </Stack.Navigator>
  );
}
