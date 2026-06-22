import React from "react";
import { ScrollView, View, Text, Image } from "react-native";

export default function DetailScreen({ route }) {
  const manga = route?.params?.manga;

  if (!manga) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#121212",
        }}
      >
        <Text style={{ color: "#fff" }}>Data manga tidak ditemukan.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#121212" }}>
      <Image
        source={{ uri: manga.image }}
        style={{ width: "100%", height: 450 }}
        resizeMode="cover"
      />

      <View style={{ padding: 20 }}>
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "#FFFFFF",
            marginBottom: 10,
          }}
        >
          {manga.title}
        </Text>

        <Text style={{ color: "#FFD700", fontSize: 18, marginBottom: 10 }}>
          ⭐ Score: {manga.score}
        </Text>

        <Text style={{ color: "#AAAAAA", marginBottom: 10 }}>
          📖 Status: {manga.status}
        </Text>

        {manga.tags.length > 0 && (
          <Text style={{ color: "#AAAAAA", marginBottom: 20 }}>
            🏷 {manga.tags.join(", ")}
          </Text>
        )}

        <View
          style={{
            backgroundColor: "#1E1E1E",
            borderRadius: 15,
            padding: 15,
            marginBottom: 30,
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
              color: "#FFFFFF",
              marginBottom: 10,
            }}
          >
            Synopsis
          </Text>

          <Text style={{ color: "#CCCCCC", lineHeight: 24 }}>
            {manga.description}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}