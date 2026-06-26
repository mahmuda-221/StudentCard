import ProfileCard from "@/components/profile-card";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ProfileCard
        name="Mahmuda Khatun"
        studentId="22-47061-1"
        bio="Computer Science student at AIUB. Passionate about UI/UX Design."
        skills={[
          "React Native",
          "TypeScript",
          "UI/UX",
          "Figma",
        ]}
      />

      <ProfileCard
        name="John Smith"
        studentId="22-12345-1"
        bio="React Native Developer interested in Mobile Apps."
        skills={[
          "JavaScript",
          "React",
          "Node.js",
        ]}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },
});