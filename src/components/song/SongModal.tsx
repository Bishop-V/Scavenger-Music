import type { Song } from "@/types/Song";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import { useState } from "react";
import { useTheme } from "@/style/global";
import { AppText } from "@/style/text";
import PlaylistPickerModal from "@/components/playlist/PlaylistPickerModal";

type Props = {
  song: Song;
  onClose: () => void;
  onRemove?: () => void;
};

//Options menu for a song. "Remove from playlist" only shows if onRemove is passed.
export default function SongModal({ song, onClose, onRemove }: Props) {
  const t = useTheme();
  const [pickerOpen, setPickerOpen] = useState(false);

  if (pickerOpen) {
    return <PlaylistPickerModal song={song} onClose={onClose} />;
  }

  return (
    <Modal transparent onRequestClose={onClose}>
      <View style={styles.main}>
        <View
          style={[
            styles.card,
            { backgroundColor: t.card, borderColor: t.cardBorder },
          ]}
        >
          <AppText title numberOfLines={1} style={styles.modalTitle}>
            {song.title}
          </AppText>

          <View>
            {onRemove && (
              <Pressable style={styles.option} onPress={onRemove}>
                <AppText style={styles.optionLabel}>
                  Remove from playlist
                </AppText>
              </Pressable>
            )}
            <Pressable
              style={styles.option}
              onPress={() => setPickerOpen(true)}
            >
              <AppText style={styles.optionLabel}>Add to a playlist</AppText>
            </Pressable>
          </View>

          <View style={styles.options}>
            <Pressable style={styles.button} onPress={onClose}>
              <AppText style={styles.buttonLabel}>Cancel</AppText>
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
  option: {
    minHeight: 44,
    justifyContent: "center",
  },
  optionLabel: {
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
