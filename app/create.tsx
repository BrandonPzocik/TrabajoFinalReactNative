"use client";

// app/create.tsx
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useNotes } from "../context/NotesContext";
import type { NewPhotoNoteData } from "../utils/types";

export default function CreateNoteScreen() {
  const { createNote } = useNotes();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUri, setImageUri] = useState<string | null>(null);

  const pickImage = async (useCamera: boolean) => {
    let result: ImagePicker.ImagePickerResult;

    if (useCamera) {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          "Permiso Denegado",
          "Necesitas conceder permiso para usar la cámara."
        );
        return;
      }
      result = await ImagePicker.launchCameraAsync({
        allowsEditing: false,
        quality: 0.7,
      });
    } else {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          "Permiso Denegado",
          "Necesitas conceder permiso para acceder a la galería."
        );
        return;
      }
      result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        quality: 0.7,
      });
    }

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    if (!title.trim() || !description.trim() || !imageUri) {
      Alert.alert(
        "Error",
        "Debes completar todos los campos y capturar/seleccionar una Imagen."
      );
      return;
    }

    const newNoteData: NewPhotoNoteData = { title, description, imageUri };
    createNote(newNoteData);
    router.replace("/");
  };

  const isFormValid = imageUri && title.trim() && description.trim();

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Nueva Nota</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Sección de imagen destacada */}
        {imageUri ? (
          <View style={styles.imagePreviewContainer}>
            <Image
              source={{ uri: imageUri }}
              style={styles.largeImagePreview}
            />
            <TouchableOpacity
              style={styles.changeImageButton}
              onPress={() => setImageUri(null)}
              activeOpacity={0.9}
            >
              <Text style={styles.changeImageText}>✕ Cambiar foto</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.imageSelectContainer}>
            <View style={styles.imageSelectPlaceholder}>
              <Text style={styles.placeholderIcon}>📷</Text>
              <Text style={styles.placeholderTitle}>Añade una foto</Text>
              <Text style={styles.placeholderSubtitle}>
                Da vida a tu nota con una imagen
              </Text>
            </View>

            <View style={styles.imageButtonsRow}>
              <TouchableOpacity
                style={styles.imageOptionButton}
                onPress={() => pickImage(true)}
                activeOpacity={0.8}
              >
                <View style={styles.optionIconWrapper}>
                  <Text style={styles.optionIcon}>📸</Text>
                </View>
                <Text style={styles.optionText}>Cámara</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.imageOptionButton}
                onPress={() => pickImage(false)}
                activeOpacity={0.8}
              >
                <View style={styles.optionIconWrapper}>
                  <Text style={styles.optionIcon}>🖼️</Text>
                </View>
                <Text style={styles.optionText}>Galería</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Título</Text>
            <TextInput
              style={styles.titleInput}
              value={title}
              onChangeText={setTitle}
              placeholder="Escribe un título memorable..."
              placeholderTextColor="#A1A1AA"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Descripción</Text>
            <TextInput
              style={[styles.titleInput, styles.descriptionInput]}
              value={description}
              onChangeText={setDescription}
              placeholder="Comparte los detalles de este momento..."
              placeholderTextColor="#A1A1AA"
              multiline
              textAlignVertical="top"
            />
          </View>
        </View>

        <TouchableOpacity
          style={[styles.saveButton, !isFormValid && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={!isFormValid}
          activeOpacity={0.9}
        >
          <Text style={styles.saveButtonText}>
            {isFormValid ? "Guardar Nota ✓" : "Completa todos los campos"}
          </Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F4F4F5",
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    fontSize: 24,
    color: "#18181B",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#18181B",
    letterSpacing: -0.3,
  },
  placeholder: {
    width: 40,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  imagePreviewContainer: {
    marginBottom: 24,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  largeImagePreview: {
    width: "100%",
    height: 320,
    backgroundColor: "#E4E4E7",
  },
  changeImageButton: {
    position: "absolute",
    bottom: 16,
    right: 16,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  changeImageText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  imageSelectContainer: {
    marginBottom: 24,
  },
  imageSelectPlaceholder: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 40,
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#E4E4E7",
    borderStyle: "dashed",
  },
  placeholderIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  placeholderTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#18181B",
    marginBottom: 6,
  },
  placeholderSubtitle: {
    fontSize: 14,
    color: "#71717A",
    textAlign: "center",
  },
  imageButtonsRow: {
    flexDirection: "row",
    gap: 12,
  },
  imageOptionButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  optionIconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  optionIcon: {
    fontSize: 28,
  },
  optionText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#18181B",
  },
  formContainer: {
    gap: 20,
    marginBottom: 24,
  },
  inputGroup: {
    gap: 10,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#18181B",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  titleInput: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    fontSize: 16,
    color: "#18181B",
    borderWidth: 1,
    borderColor: "#E4E4E7",
  },
  descriptionInput: {
    height: 140,
    paddingTop: 18,
  },
  saveButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 20,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  saveButtonDisabled: {
    backgroundColor: "#E4E4E7",
    shadowOpacity: 0,
    elevation: 0,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});
