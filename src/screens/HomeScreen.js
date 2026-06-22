import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
} from "react-native";

import api from "../services/api";
import MangaCard from "../components/MangaCard";
import { normalizeManga } from "../utils/mangaHelpers";

const MAL_FIELDS = "id,title,main_picture,mean,status,genres,synopsis";

export default function HomeScreen({ navigation }) {
  const [manga, setManga] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const getManga = async () => {
    try {
      setError(null);
      const response = await api.get("/manga/ranking", {
        params: {
          ranking_type: "all",
          limit: 25,
          fields: MAL_FIELDS,
        },
      });
      const normalized = response.data.data.map((item) =>
        normalizeManga(item.node)
      );
      setManga(normalized);
    } catch (err) {
      console.log("Error:", err);
      setError("Gagal memuat data. Tap untuk retry.");
      setManga([]);
    } finally {
      setLoading(false);
    }
  };

  const searchManga = async (text) => {
    setKeyword(text);

    if (text.trim() === "") {
      getManga();
      return;
    }

    if (text.length < 3) return;

    try {
      const response = await api.get("/manga", {
        params: {
          q: text,
          limit: 10,
          fields: MAL_FIELDS,
        },
      });
      const normalized = response.data.data.map((item) =>
        normalizeManga(item.node)
      );
      setManga(normalized);
    } catch (err) {
      console.log("Search Error:", err);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await getManga();
    setRefreshing(false);
  };

  useEffect(() => {
    getManga();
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
        <ActivityIndicator size="large" color="#FF4D6D" />
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#121212",
        paddingHorizontal: 15,
        paddingTop: 50,
      }}
    >
      <Text style={{ fontSize: 32, fontWeight: "bold", color: "#FFFFFF" }}>
        📚 ManhwaVerse
      </Text>

      <Text style={{ color: "#AAAAAA", marginBottom: 20 }}>
        Temukan Manhwa Favoritmu
      </Text>

      <TextInput
        placeholder="🔍 Cari Manhwa..."
        placeholderTextColor="#888"
        value={keyword}
        onChangeText={searchManga}
        style={{
          backgroundColor: "#1E1E1E",
          color: "#FFFFFF",
          borderRadius: 15,
          padding: 15,
          marginBottom: 20,
        }}
      />

      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          color: "#FFFFFF",
          marginBottom: 15,
        }}
      >
        🔥 Popular Today
      </Text>

      <TouchableOpacity
        onPress={() => navigation.navigate("Favorites")}
        style={{
          backgroundColor: "#FF4D6D",
          padding: 12,
          borderRadius: 12,
          marginBottom: 15,
        }}
      >
        <Text
          style={{ color: "#FFFFFF", textAlign: "center", fontWeight: "bold" }}
        >
          ❤️ View Favorites
        </Text>
      </TouchableOpacity>

      {error && (
        <TouchableOpacity onPress={getManga} style={{ marginBottom: 10 }}>
          <Text style={{ color: "#FF4D6D", textAlign: "center" }}>
            ⚠️ {error}
          </Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={manga}
        refreshing={refreshing}
        onRefresh={onRefresh}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MangaCard item={item} navigation={navigation} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}