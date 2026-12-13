import { useState } from 'react';
import { StyleSheet, TextInput, TextInputProps, View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, IconName, radius } from '@/constants/theme';
import AppText from './AppText';

type Props = TextInputProps & { label?: string; icon?: IconName; error?: string; secure?: boolean };

export default function Input({ label, icon, error, secure, style, ...rest }: Props) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(!!secure);
  return (
    <View style={{ gap: 6 }}>
      {label && <AppText variant="label" color={colors.textMuted}>{label}</AppText>}
      <View style={[styles.box, rest.multiline && { height: undefined, minHeight: 52, alignItems: 'flex-start', paddingTop: 14 }, focused && { borderColor: 'rgba(255,255,255,0.35)', backgroundColor: colors.surfaceHigh }, !!error && { borderColor: colors.danger }]}>
        {icon && <Ionicons name={icon} size={18} color={focused ? colors.text : colors.textDim} />}
        <TextInput
          {...rest}
          secureTextEntry={hidden}
          placeholderTextColor={colors.textDim}
          onFocus={(e) => { setFocused(true); rest.onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); rest.onBlur?.(e); }}
          style={[styles.input, style]}
        />
        {secure && (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10}>
            <Ionicons name={hidden ? 'eye-off-outline' : 'eye-outline'} size={18} color={colors.textDim} />
          </Pressable>
        )}
      </View>
      {!!error && <AppText variant="caption" color={colors.danger}>{error}</AppText>}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 52, paddingHorizontal: 14, borderRadius: radius.md, backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.glassBorder },
  input: { flex: 1, color: colors.text, fontFamily: font.medium, fontSize: 15, height: '100%' },
});
