// app/login.js
import { makeRedirectUri } from "expo-auth-session";
import * as Google from "expo-auth-session/providers/google";
import { Link } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { useEffect, useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { auth } from "../config/firebase"; // tu archivo config/firebase.js

console.log("👉 Redirect URI usada:", makeRedirectUri({ useProxy: true }));

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // IMPORTANT: replace with your web client id from Google Cloud
  const CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";

  // useProxy:true is convenient for Expo Go and Metro (development)
  const redirectUri = makeRedirectUri({ useProxy: true });

  const [request, response, promptAsync] = Google.useAuthRequest({
    expoClientId: CLIENT_ID,          // usable for Expo-managed flow
    iosClientId: CLIENT_ID,           // optional (for native builds)
    androidClientId: CLIENT_ID,       // optional (for native builds)
    webClientId: CLIENT_ID,           // web client id
    redirectUri,
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { id_token } = response.params;
      // build firebase credential with the Google id_token
      const credential = GoogleAuthProvider.credential(id_token);
      signInWithCredential(auth, credential)
        .then(() => Alert.alert("Bienvenido", "Inicio de sesión con Google exitoso ✅"))
        .catch((err) => Alert.alert("Error Firebase", err.message));
    } else if (response?.type === "error") {
      Alert.alert("Error OAuth", JSON.stringify(response));
    }
  }, [response]);

  const handleLogin = async () => {
    // tu login con correo/contraseña (si lo implementaste)
    Alert.alert("Info", "Implementa aquí el login con email/password si lo deseas.");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button title="Entrar (email)" onPress={handleLogin} color="#1E3A8A" />

      <View style={{ height: 12 }} />

      <Button
        title="Iniciar sesión con Google"
        color="#EA4335"
        disabled={!request}
        onPress={() => {
          // abrir ventana de OAuth; con useProxy:true funciona en Expo Go
          promptAsync({ useProxy: true, showInRecents: true });
        }}
      />

      <View style={{ height: 12 }} />

      <Link href="/" asChild>
        <Button title="Volver al inicio" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: { width: "100%", borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 15 },
});
