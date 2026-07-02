import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { FontFamily, Palette, Radius, Spacing } from '@/constants/theme';

type TextFieldProps = {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
} & Omit<TextInputProps, 'style'>;

export function TextField({ label, icon, ...inputProps }: TextFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputRow}>
        <Ionicons name={icon} size={20} color={Palette.textSecondary} />
        <TextInput
          style={styles.input}
          placeholderTextColor={Palette.textSecondary}
          accessibilityLabel={label}
          {...inputProps}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.two,
  },
  label: {
    fontFamily: FontFamily.label,
    fontSize: 14,
    color: Palette.title,
    paddingLeft: Spacing.two,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    backgroundColor: Palette.surfaceVariant,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.four,
    minHeight: 56,
  },
  input: {
    flex: 1,
    fontFamily: FontFamily.body,
    fontSize: 16,
    color: Palette.title,
    paddingVertical: Spacing.three,
  },
});
