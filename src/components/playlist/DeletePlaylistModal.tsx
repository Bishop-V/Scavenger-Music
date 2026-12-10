import { Modal, Pressable, StyleSheet, View } from "react-native";
import { useTheme } from "@/style/global";
import { AppText } from "@/style/text";

type Props = {
  title: string;
  onClose: () => void;
  onDelete: () => void;
};

export default function DeletePlaylistModal({
  title,
  onClose,
  onDelete,
}: Props) {
  const t = useTheme();

  return (
    <Modal transparent onRequestClose={onClose}>
      <View style={styles.main}>
        <View
          style={[
            styles.card,
            { backgroundColor: t.card, borderColor: t.cardBorder },
          ]}
        >
          <AppText title style={styles.modalTitle}>
            Delete {title}?
          </AppText>
          <AppText style={[styles.message, { color: t.mutedText }]}>
            You cannot undo this action.
          </AppText>

          <View style={styles.options}>
            <Pressable style={styles.button} onPress={onClose}>
              <AppText style={styles.buttonLabel}>Cancel</AppText>
            </Pressable>
            <Pressable style={styles.button} onPress={onDelete}>
              <AppText title style={[styles.buttonLabel, { color: t.primary }]}>
                Delete
              </AppText>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "rgba(0, 0, 0, 0.28)",
  },
  card: {
    width: "100%",
    maxWidth: 276,
    padding: 16,
    borderWidth: 1,
    borderRadius: 14,
    gap: 12,
  },
  modalTitle: {
    fontSize: 19,
  },
  message: {
    fontSize: 15,
  },
  options: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 6,
  },
  button: {
    minWidth: 68,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  buttonLabel: {
    fontSize: 14,
  },
});
