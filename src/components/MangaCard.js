import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";

import auth from "../services/auth";
import { addFavorite } from "../services/favoriteService";

export default function MangaCard({ item, navigation }) {
  const handlePress = () => {
    if (!navigation || !item) return;
    navigation.navigate("Detail", { manga: item });
  };

  const handleFavorite = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        Alert.alert("Error", "Silakan login terlebih dahulu");
        return;
      }

      await addFavorite(user.uid, item);
      Alert.alert("Success", "Ditambahkan ke Favorite ❤️");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Gagal menyimpan favorite");
    }
  };

  return (
    <View
      style={{
        backgroundColor: "#1E1E1E",
        borderRadius: 20,
        marginBottom: 20,
        overflow: "hidden",
      }}
    >
      <TouchableOpacity onPress={handlePress}>
        <Image
          source={{ uri: item.image }}
          style={{ width: "100%", height: 260 }}
          resizeMode="cover"
        />

        <View style={{ padding: 15 }}>
          <Text
            numberOfLines={1}
            style={{
              fontSize: 18,
              fontWeight: "bold",
              color: "#FFFFFF",
              marginBottom: 5,
            }}
          >
            {item.title}
          </Text>

          <Text style={{ color: "#FFD700", fontWeight: "bold", marginBottom: 5 }}>
            ⭐ {item.score}
          </Text>

          <Text style={{ color: "#AAAAAA", fontSize: 12 }}>
            📖 {item.status}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleFavorite}
        style={{
          backgroundColor: "#FF4D6D",
          marginHorizontal: 15,
          marginBottom: 15,
          padding: 12,
          borderRadius: 12,
        }}
      >
        <Text
          style={{
            color: "#FFFFFF",
            textAlign: "center",
            fontWeight: "bold",
            fontSize: 16,
          }}
        >
          ❤️ Add to Favorite
        </Text>
      </TouchableOpacity>
    </View>
  );
}