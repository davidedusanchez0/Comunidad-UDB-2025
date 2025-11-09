import { Link } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function EventosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Eventos Comunitarios 📅</Text>
      <Text style={styles.subtitle}>Explora los eventos próximos y pasados</Text>

      <Link href="/" asChild>
        <Button title="Volver al inicio" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 16, marginBottom: 20 },
});
