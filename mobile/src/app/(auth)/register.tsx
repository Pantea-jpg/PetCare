import { Link, router } from "expo-router";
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
import { signUp } from "../../services/auth.service";
import PawBackground from "../../components/PawBackground";
import { authStyles } from "../../styles/auth.styles";
import { colors } from "../../theme";

export default function RegisterScreen() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const { error, needsEmailConfirmation } = await signUp(
        name,
        email,
        password,
      );

      if (error) {
        Alert.alert("Registration failed", error);
        return;
      }

      if (needsEmailConfirmation) {
        Alert.alert(
          "Verify your email",
          "Please check your email and confirm your account before logging in.",
          [
            {
              text: "OK",
              onPress: () => router.dismissTo("/login"),
            },
          ],
        );
      } else {
        Alert.alert("Success", "Your account has been created successfully!");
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
                <Ionicons name="heart" size={11} color={colors.white} />
              </View>
            </View>
            <Text style={authStyles.appName}>PetCare</Text>
            <Text style={authStyles.tagline}>Manage their health. Remember every moment.</Text>
          </View>

          <View style={authStyles.card}>
            <Text style={authStyles.title}>Register</Text>

            <TextInput
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
              style={authStyles.input}
              placeholderTextColor={colors.placeholder}
            />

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
              onPress={handleRegister}
              disabled={loading}
              activeOpacity={0.85}
              style={[authStyles.button, loading && authStyles.buttonDisabled]}
            >
              {loading ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={authStyles.buttonText}>Register</Text>
              )}
            </TouchableOpacity>

            <Link href="/login" dismissTo style={authStyles.link}>
              Already have an account? Log in
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
