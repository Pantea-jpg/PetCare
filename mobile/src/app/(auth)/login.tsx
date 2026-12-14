import { Link } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { signIn } from "../../services/auth.service";
import PawBackground from "../../components/PawBackground";
import { authStyles } from "../../styles/auth.styles";
import { colors } from "../../theme";

export default function LoginScreen() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter your email and password.");
      return;
    }
    try {
      setLoading(true);

      const { error } = await signIn(email, password);

      if (error) {
        Alert.alert("Login failed", error);
        return;
      }
    } catch (error) {
      Alert.alert("Error", "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={authStyles.screen}>
      <PawBackground />
      <KeyboardAvoidingView
        style={authStyles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={authStyles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={authStyles.header}>
            <View style={authStyles.logo}>
              <Ionicons name="paw" size={40} color={colors.primary} />
              <View style={authStyles.heart}>
                <Ionicons name="heart" size={11} color={colors.onAccent} />
              </View>
            </View>
            <Text style={authStyles.appName}>PetCare</Text>
            <Text style={authStyles.tagline}>
              Manage their health. Remember every moment.
            </Text>
          </View>

          <View style={authStyles.card}>
            <Text style={authStyles.title}>Login</Text>
            <TextInput
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={authStyles.input}
              placeholderTextColor={colors.placeholder}
            />

            <TextInput
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={authStyles.input}
              placeholderTextColor={colors.placeholder}
            />

            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
              style={[authStyles.button, loading && authStyles.buttonDisabled]}
            >
              {loading ? (
                <ActivityIndicator color={colors.onAccent} />
              ) : (
                <Text style={authStyles.buttonText}>Login</Text>
              )}
            </TouchableOpacity>
            <Link href="/register" style={authStyles.link}>
              Don't have an account? Sign up
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
