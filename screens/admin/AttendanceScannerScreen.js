import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { CameraView, Camera } from "expo-camera";
import { Ionicons } from "@expo/vector-icons";
import { checkinByTicketId } from "../../services/events";

export default function AttendanceScannerScreen({ navigation }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultMsg, setResultMsg] = useState("");

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const handleScan = async ({ data }) => {
    setScanned(true);
    setLoading(true);

    try {
      const registration = await checkinByTicketId(data);

      setLoading(false);
      const attendeeName =
        registration.user?.name || registration.user?.email || "Participant";
      setResultMsg(`✔ ${attendeeName} checked in`);
    } catch (err) {
      setLoading(false);
      setResultMsg(`✘ ${err?.message || "Check-in failed"}`);
    }

    // Allow next scan after 3 seconds
    setTimeout(() => {
      setScanned(false);
      setResultMsg("");
    }, 3000);
  };

  if (hasPermission === null) {
    return (
      <View style={styles.centerView}>
        <ActivityIndicator size="large" color="#3A7BFF" />
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.centerView}>
        <Text style={{ color: "white" }}>
          Camera access is required to scan QR codes.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <Ionicons name="arrow-back" size={26} color="white" />
      </TouchableOpacity>

      {/* Scanner */}
      <View style={styles.scannerBox}>
        {scanned ? (
          <View style={styles.feedbackBox}>
            {loading ? (
              <ActivityIndicator size="large" color="#3A7BFF" />
            ) : (
              <Text style={styles.resultText}>{resultMsg}</Text>
            )}
          </View>
        ) : (
          <CameraView
            onBarcodeScanned={scanned ? undefined : handleScan}
            barcodeScannerSettings={{
              barcodeTypes: ["qr", "pdf417"],
            }}
            style={styles.scanner}
          />
        )}
      </View>

      <Text style={styles.instruction}>
        Align the QR inside the frame to scan
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D121C",
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  backButton: {
    marginBottom: 10,
  },
  scannerBox: {
    marginTop: 20,
    width: "100%",
    height: 350,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#131A26",
    borderWidth: 2,
    borderColor: "#3A7BFF",
    justifyContent: "center",
    alignItems: "center",
  },
  scanner: {
    width: "100%",
    height: "100%",
  },
  instruction: {
    color: "#7F8894",
    fontSize: 14,
    textAlign: "center",
    marginTop: 20,
  },
  centerView: {
    flex: 1,
    backgroundColor: "#0D121C",
    justifyContent: "center",
    alignItems: "center",
  },
  feedbackBox: {
    justifyContent: "center",
    alignItems: "center",
  },
  resultText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    paddingHorizontal: 10,
  },
});
