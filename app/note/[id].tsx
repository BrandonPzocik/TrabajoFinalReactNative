"use client";

import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useNotes } from "../../context/NotesContext";
import type { PhotoNote } from "../../utils/types";

export default function NoteDetailScreen() {
  const { id: noteIdParam } = useLocalSearchParams();
  const noteId = Array.isArray(noteIdParam)
    ? Number.parseInt(noteIdParam[0], 10)
    : Number.parseInt(noteIdParam || "0", 10);

  const { getNoteById, updateNote, deleteNote } = useNotes();
  const initialNote: PhotoNote | undefined = getNoteById(noteId);

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(initialNote?.title || "");
  const [description, setDescription] = useState(
    initialNote?.description || ""
  );

  useEffect(() => {
    if (noteId === 0 || (!initialNote && !router.canGoBack())) {
      if (noteId !== 0) {
        Alert.alert("Error", "Nota no encontrada o ID inválido.");
      }
      router.replace("/");
    }
  }, [initialNote, noteId]);

  useEffect(() => {
    if (!isEditing && initialNote) {
      setTitle(initialNote.title);
      setDescription(initialNote.description);
    }
  }, [isEditing, initialNote]);

  const handleDelete = () => {
    Alert.alert(
      "Confirmar Eliminación",
      "¿Estás seguro de que quieres eliminar esta nota?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: () => {
            deleteNote(noteId);
            Alert.alert("Éxito", "Nota eliminada correctamente.", [
              {
                text: "OK",
                onPress: () => router.replace("/"),
              },
            ]);
          },
        },
      ]
    );
  };

  const handleSaveEdit = () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert(
        "Error",
        "El Título y la Descripción no pueden estar vacíos."
      );
      return;
    }
    updateNote(noteId, { title, description });
    setIsEditing(false);
  };

  if (!initialNote) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Cargando nota...</Text>
      </View>
    );
  }

  const formattedDate = new Date(initialNote.date).toLocaleString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroContainer}>
          <Image
            source={{ uri: initialNote.imageUri }}
            style={styles.heroImage}
          />

          <View style={styles.heroOverlay}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.floatingBackButton}
              activeOpacity={0.9}
            >
              <Text style={styles.floatingButtonIcon}>←</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setIsEditing(!isEditing)}
              style={styles.floatingEditButton}
              activeOpacity={0.9}
            >
              <Text style={styles.floatingButtonText}>
                {isEditing ? "Cancelar" : "Editar"}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.dateChip}>
            <Text style={styles.dateText}>📅 {formattedDate}</Text>
          </View>
        </View>

        <View style={styles.contentWrapper}>
          {isEditing ? (
            <View style={styles.editContainer}>
              <View style={styles.editHeader}>
                <Text style={styles.editTitle}>Editando Nota</Text>
                <Text style={styles.editSubtitle}>
                  Realiza los cambios que necesites
                </Text>
              </View>

              <View style={styles.editFormGroup}>
                <Text style={styles.fieldLabel}>TÍTULO</Text>
                <TextInput
                  style={styles.editInput}
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Ingresa el título"
                  placeholderTextColor="#A1A1AA"
                />
              </View>

              <View style={styles.editFormGroup}>
                <Text style={styles.fieldLabel}>DESCRIPCIÓN</Text>
                <TextInput
                  style={[styles.editInput, styles.editTextArea]}
                  value={description}
                  onChangeText={setDescription}
                  placeholder="Ingresa la descripción"
                  placeholderTextColor="#A1A1AA"
                  multiline
                  textAlignVertical="top"
                />
              </View>

              <View style={styles.actionButtonsContainer}>
                <TouchableOpacity
                  style={styles.saveChangesButton}
                  onPress={handleSaveEdit}
                  activeOpacity={0.9}
                >
                  <Text style={styles.saveChangesText}>✓ Guardar Cambios</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteNoteButton}
                  onPress={handleDelete}
                  activeOpacity={0.9}
                >
                  <Text style={styles.deleteNoteText}>🗑️ Eliminar Nota</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.viewContainer}>
              <View style={styles.titleSection}>
                <View style={styles.noteBadge}>
                  <Text style={styles.noteBadgeText}>
                    Nota #{initialNote.id}
                  </Text>
                </View>
                <Text style={styles.viewTitle}>{initialNote.title}</Text>
              </View>

              <View style={styles.descriptionSection}>
                <Text style={styles.sectionLabel}>Descripción</Text>
                <Text style={styles.viewDescription}>
                  {initialNote.description}
                </Text>
              </View>
            </View>
          )}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FAFAFA",
  },
  loadingText: {
    fontSize: 16,
    color: "#71717A",
    fontWeight: "500",
  },
  heroContainer: {
    position: "relative",
    height: 420,
  },
  heroImage: {
    width: "100%",
    height: "100%",
    backgroundColor: "#E4E4E7",
  },
  heroOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  floatingBackButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  floatingButtonIcon: {
    fontSize: 24,
    color: "#18181B",
  },
  floatingEditButton: {
    backgroundColor: "rgba(37, 99, 235, 0.95)",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  floatingButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  dateChip: {
    position: "absolute",
    bottom: 20,
    left: 20,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  dateText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#18181B",
  },
  contentWrapper: {
    marginTop: 20,
    marginHorizontal: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 32,
    padding: 28,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 12,
  },
  // Modo visualización
  viewContainer: {
    gap: 28,
  },
  titleSection: {
    gap: 12,
  },
  noteBadge: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  noteBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#2563EB",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  viewTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#18181B",
    lineHeight: 36,
    letterSpacing: -0.5,
  },
  descriptionSection: {
    gap: 12,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#71717A",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  viewDescription: {
    fontSize: 16,
    lineHeight: 26,
    color: "#3F3F46",
  },
  // Modo edición
  editContainer: {
    gap: 24,
  },
  editHeader: {
    gap: 6,
  },
  editTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#18181B",
    letterSpacing: -0.5,
  },
  editSubtitle: {
    fontSize: 14,
    color: "#71717A",
  },
  editFormGroup: {
    gap: 10,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#18181B",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  editInput: {
    borderWidth: 1,
    borderColor: "#E4E4E7",
    padding: 16,
    borderRadius: 14,
    fontSize: 16,
    backgroundColor: "#FAFAFA",
    color: "#18181B",
  },
  editTextArea: {
    height: 140,
    paddingTop: 16,
  },
  actionButtonsContainer: {
    gap: 12,
    marginTop: 8,
  },
  saveChangesButton: {
    backgroundColor: "#22C55E",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#22C55E",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  saveChangesText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  deleteNoteButton: {
    backgroundColor: "#FEF2F2",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#FCA5A5",
  },
  deleteNoteText: {
    color: "#DC2626",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});
