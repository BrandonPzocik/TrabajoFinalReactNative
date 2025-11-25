import { Link, Stack } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type ListRenderItem,
} from "react-native";
import { useNotes } from "../context/NotesContext";
import type { PhotoNote } from "../utils/types";

export default function IndexScreen() {
  const { notes, isLoading } = useNotes();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Cargando notas...</Text>
      </View>
    );
  }

  const renderNoteItem: ListRenderItem<PhotoNote> = ({ item, index }) => (
    <Link href={`/note/${item.id}`} asChild>
      <TouchableOpacity
        style={[
          styles.noteCard,
          index % 2 === 0 ? styles.noteCardLeft : styles.noteCardRight,
        ]}
        activeOpacity={0.9}
      >
        <Image source={{ uri: item.imageUri }} style={styles.noteImage} />
        <View style={styles.noteOverlay}>
          <View style={styles.noteBadge}>
            <Text style={styles.noteBadgeText}>Nota #{item.id}</Text>
          </View>
          <Text style={styles.noteTitle} numberOfLines={2}>
            {item.title}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      <View style={styles.customHeader}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Mis Momentos</Text>
            <Text style={styles.subGreeting}>
              {notes.length} notas guardadas
            </Text>
          </View>
          <Link href="/create" asChild>
            <TouchableOpacity style={styles.addButton} activeOpacity={0.8}>
              <Text style={styles.addButtonIcon}>+</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>

      {notes.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIllustration}>
            <Text style={styles.emptyIcon}>📸</Text>
          </View>
          <Text style={styles.emptyTitle}>Comienza tu colección</Text>
          <Text style={styles.emptySubtitle}>
            Captura momentos especiales y guárdalos con una descripción
            memorable
          </Text>
          <Link href="/create" asChild>
            <TouchableOpacity style={styles.ctaButton} activeOpacity={0.8}>
              <Text style={styles.ctaButtonText}>Crear primera nota</Text>
              <Text style={styles.ctaButtonIcon}>→</Text>
            </TouchableOpacity>
          </Link>
        </View>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderNoteItem}
          numColumns={2}
          contentContainerStyle={styles.gridContent}
          columnWrapperStyle={styles.gridRow}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FAFAFA",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#71717A",
    fontWeight: "500",
  },
  customHeader: {
    backgroundColor: "#FFFFFF",
    paddingTop: 60,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    fontSize: 32,
    fontWeight: "800",
    color: "#18181B",
    letterSpacing: -0.5,
  },
  subGreeting: {
    fontSize: 14,
    color: "#71717A",
    marginTop: 4,
    fontWeight: "500",
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  addButtonIcon: {
    fontSize: 32,
    color: "#FFFFFF",
    fontWeight: "300",
    marginTop: -2,
  },
  gridContent: {
    padding: 16,
    paddingBottom: 32,
  },
  gridRow: {
    justifyContent: "space-between",
  },
  noteCard: {
    width: "48%",
    marginBottom: 16,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  noteCardLeft: {
    marginTop: 0,
  },
  noteCardRight: {
    marginTop: 20,
  },
  noteImage: {
    width: "100%",
    height: 180,
    backgroundColor: "#E4E4E7",
  },
  noteOverlay: {
    padding: 14,
  },
  noteBadge: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  noteBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#2563EB",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  noteTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#18181B",
    lineHeight: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  emptyIllustration: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 32,
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },
  emptyIcon: {
    fontSize: 56,
  },
  emptyTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#18181B",
    textAlign: "center",
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  emptySubtitle: {
    fontSize: 15,
    color: "#71717A",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  ctaButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2563EB",
    paddingHorizontal: 32,
    paddingVertical: 18,
    borderRadius: 16,
    gap: 12,
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  ctaButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  ctaButtonIcon: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
  },
});
