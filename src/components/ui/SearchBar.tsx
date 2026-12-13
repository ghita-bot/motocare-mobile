import { StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, radius } from '@/constants/theme';

type Props = { value: string; onChangeText: (t: string) => void; placeholder?: string };

export default function SearchBar({ value, onChangeText, placeholder = 'Cari...' }: Props) {
  return (
    <View style={styles.box}>
      <Ionicons name="search" size={18} color={colors.textDim} />
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={colors.textDim} style={styles.input} />
      {!!value && <Ionicons name="close-circle" size={18} color={colors.textDim} onPress={() => onChangeText('')} />}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 48, paddingHorizontal: 14, borderRadius: radius.md, backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border },
  input: { flex: 1, color: colors.text, fontFamily: font.medium, fontSize: 14 },
});
