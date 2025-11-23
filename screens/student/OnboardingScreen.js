import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

const slides = [
  {
    id: "1",
    title: "Discover What’s Happening",
    subtitle:
      "Easily find and browse all the exciting events happening on campus, all in one place.",
    image: require("../../assets/images/onboarding1.png"),
  },
  {
    id: "2",
    title: "Register With One Tap",
    subtitle: "Secure your seat instantly in any event you love.",
    image: require("../../assets/images/onboarding2.png"),
  },
  {
    id: "3",
    title: "Stay Updated",
    subtitle: "Get instant updates, reminders, and upcoming event alerts.",
    image: require("../../assets/images/onboarding3.png"),
  },
];

export default function OnboardingScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.replace("Login");
    }
  };

  const handleSkip = () => {
    navigation.replace("Login");
  };

  const renderSlide = ({ item }) => (
    <View style={styles.slide}>
      <Image source={item.image} style={styles.image} />

      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </View>
  );

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems[0]) {
      setCurrentIndex(viewableItems[0].index);
    }
  });

  return (
    <View style={styles.container}>
      <FlatList
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        ref={flatListRef}
        onViewableItemsChanged={onViewableItemsChanged.current}
      />

      {/* Dots Indicator */}
      <View style={styles.dotsContainer}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>

      {/* Continue Button */}
      <TouchableOpacity style={styles.continueBtn} onPress={handleNext}>
        <Text style={styles.continueText}>
          {currentIndex === slides.length - 1 ? "Get Started" : "Continue"}
        </Text>
      </TouchableOpacity>

      {/* Skip */}
      <TouchableOpacity onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D121C",
    justifyContent: "flex-end",
    paddingBottom: 40,
  },

  slide: {
    width: width,
    alignItems: "center",
    paddingHorizontal: 20,
  },

  image: {
    width: "85%",
    height: 280,
    marginTop: 70,
    resizeMode: "contain",
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    color: "#FFFFFF",
    marginTop: 40,
  },

  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#A0A6AE",
    marginTop: 10,
    width: "85%",
  },

  dotsContainer: {
    flexDirection: "row",
    alignSelf: "center",
    marginBottom: 20,
  },

  dot: {
    height: 8,
    width: 8,
    borderRadius: 50,
    backgroundColor: "#39404A",
    marginHorizontal: 4,
  },

  activeDot: {
    backgroundColor: "#3A7BFF",
    width: 20,
  },

  continueBtn: {
    backgroundColor: "#3A7BFF",
    marginHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  continueText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  skipText: {
    color: "#A0A6AE",
    textAlign: "center",
    marginTop: 10,
    fontSize: 14,
  },
});
