import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Link } from "expo-router";

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Header */}
        <View style={{ alignItems: "center", marginBottom: 30 }}>
          <Text style={{ fontSize: 28, fontWeight: "bold", color: "#333" }}>
            PT Makmur Jaya
          </Text>
          <Text style={{ fontSize: 16, color: "#666", marginTop: 4 }}>
            Solusi Teknologi Masa Kini dan seterusnya
          </Text>
        </View>

        {/* Hero Image */}
        <Image
          source={{
            uri: "https://siapdarling.id/uploads/infodarling/banner_20220425123243_template_image_detail__(18).png",
          }}
          style={{
            width: "100%",
            height: 200,
            borderRadius: 12,
            marginBottom: 30,
          }}
          resizeMode="cover"
        />

        {/* Tentang Kami */}
        <View style={{ marginBottom: 30 }}>
          <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 8 }}>
            Tentang Kami
          </Text>
          <Text style={{ fontSize: 16, color: "#444" }}>
            Kami adalah perusahaan teknologi yang menyediakan solusi perangkat
            lunak untuk berbagai kebutuhan bisnis dalam ataupun luar negeri.
          </Text>
        </View>

        {/* Layanan */}
        <View style={{ marginBottom: 30 }}>
          <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 12 }}>
            Layanan Kami
          </Text>
          {["Pengembangan Aplikasi", "Konsultasi IT", "Manajemen Proyek"].map(
            (item, index) => (
              <View
                key={index}
                style={{
                  marginBottom: 10,
                  padding: 12,
                  backgroundColor: "#f0f0f0",
                  borderRadius: 8,
                }}
              >
                <Text style={{ fontSize: 16 }}>{item}</Text>
              </View>
            )
          )}
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={{
            backgroundColor: "#007AFF",
            padding: 16,
            borderRadius: 10,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontSize: 16 }}>Hubungi Kami</Text>
        </TouchableOpacity>

        {/* Footer */}
        <View style={{ marginTop: 40, alignItems: "center" }}>
          <Text style={{ fontSize: 14, color: "#999" }}>
            © 2025 PT Makmur Jaya
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
