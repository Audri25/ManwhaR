import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
} from "react-native";

import auth from "../services/auth";
import { getFavorites } from "../services/favoriteService";

export default function FavoriteScreen() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = async () => {
    try {
      const user = auth.currentUser;
      if (!user) return;

      const data = await getFavorites(user.uid);
      setFavorites(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#121212",
        }}
      >
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#121212", padding: 15 }}>
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 28,
          fontWeight: "bold",
          marginTop: 50,
          marginBottom: 20,
        }}
      >
        ❤️ Favorites
      </Text>

      {favorites.length === 0 && (
        <Text
          style={{ color: "#AAAAAA", textAlign: "center", marginTop: 40 }}
        >
          Belum ada favorite. Tambahkan dari beranda!
        </Text>
      )}

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: "#1E1E1E",
              borderRadius: 15,
              marginBottom: 15,
              overflow: "hidden",
            }}
          >
            <Image
              source={{ uri: item.image }}
              style={{ width: "100%", height: 220 }}
            />

            <View style={{ padding: 15 }}>
              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 18,
                  fontWeight: "bold",
                  marginBottom: 5,
                }}
              >
                {item.title}
              </Text>

              <Text style={{ color: "#FFD700" }}>⭐ {item.score}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}