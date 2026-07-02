import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

import { FontFamily, Palette, Radius, Spacing } from '@/constants/theme';

type ButtonProps = {
  label: string;
  onPress?: () => void;
  /**
   * primary: laranja sólido (ação principal).
   * outline-light: translúcido com borda clara, para uso sobre fotos/fundos escuros.
   */
  variant?: 'primary' | 'outline-light';
  icon?: keyof typeof Ionicons.glyphMap;
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, onPress, variant = 'primary', icon, style }: ButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.outlineLight,
        pressed && styles.pressed,
        style,
      ]}>
      <Text style={[styles.label, isPrimary ? styles.labelPrimary : styles.labelLight]}>
        {label}
      </Text>
      {icon && <Ionicons name={icon} size={20} color={Palette.onPrimary} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    minHeight: 56,
    paddingHorizontal: Spacing.four,
    borderRadius: Radius.pill,
  },
  primary: {
    backgroundColor: Palette.primary,
  },
  outlineLight: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
  },
  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  label: {
    fontFamily: FontFamily.label,
    fontSize: 16,
  },
  labelPrimary: {
    color: Palette.onPrimary,
  },
  labelLight: {
    color: '#FFFFFF',
  },
});
