import { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type ProfileCardProps = {
  name: string;
  studentId: string;
  bio: string;
  skills: string[];
};

export default function ProfileCard({
  name,
  studentId,
  bio,
  skills,
}: ProfileCardProps) {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {name
            .split(" ")
            .map((word) => word[0])
            .join("")}
        </Text>
      </View>

      <Text style={styles.name}>{name}</Text>

      <Text style={styles.id}>
        Student ID: {studentId}
      </Text>

      <Text style={styles.bio}>{bio}</Text>

      <TouchableOpacity
        style={[
          styles.button,
          isFollowing && styles.followingButton,
        ]}
        onPress={() => setIsFollowing(!isFollowing)}
      >
        <Text style={styles.buttonText}>
          {isFollowing ? "Following" : "Follow"}
        </Text>
      </TouchableOpacity>

      <View style={styles.skillsContainer}>
        {skills.map((skill, index) => (
          <View key={index} style={styles.skillBadge}>
            <Text style={styles.skillText}>{skill}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    width: 320,
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    marginVertical: 10,
    elevation: 5,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  avatarText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
  },

  id: {
    fontSize: 15,
    color: "gray",
    marginTop: 5,
  },

  bio: {
    textAlign: "center",
    marginTop: 12,
  },

  button: {
    marginTop: 18,
    backgroundColor: "#2563EB",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 8,
  },

  followingButton: {
    backgroundColor: "#16A34A",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 15,
  },

  skillBadge: {
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    margin: 5,
  },

  skillText: {
    color: "#1E40AF",
    fontWeight: "bold",
  },
});