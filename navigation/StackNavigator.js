import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AuthStack from "./AuthStack";
import StudentNavigator from "./StudentNavigator";
import AdminNavigator from "./AdminNavigator";

import { useAuthStore } from "../stores/useAuthStore";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
 const user = useAuthStore((state) => state.user);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        {/* AUTH FLOW */}
        {!user ? (
          <Stack.Screen name="AuthStack" component={AuthStack} />

        ) : user.role === "organizer" || user.role === "admin" ? (
          /* ADMIN FLOW */
          <Stack.Screen name="Admin" component={AdminNavigator} />

        ) : (
          /* STUDENT FLOW */
          <Stack.Screen name="Student" component={StudentNavigator} />
        )}

      </Stack.Navigator>
    </NavigationContainer>
  );
}
