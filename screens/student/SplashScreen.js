import React, { useEffect } from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Onboarding");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.centerContent}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
        />
        <Text style={styles.title}>CampusConnect</Text>
        <Text style={styles.subtitle}>Your Campus, Connected.</Text>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBar}>
        <View style={styles.progressFill}></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D121C",
    justifyContent: "space-between",
    paddingVertical: 80,
    paddingHorizontal: 24,
  },

  centerContent: {
    alignItems: "center",
    marginTop: 80,
  },

  logo: {
    width: 90,
    height: 90,
    resizeMode: "contain",
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 20,
  },

  subtitle: {
    fontSize: 14,
    color: "#A0A6AE",
    marginTop: 5,
  },

  progressBar: {
    height: 6,
    width: "100%",
    backgroundColor: "#1A2433",
    borderRadius: 20,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    width: "40%",
    backgroundColor: "#3A7BFF",
  },
});
