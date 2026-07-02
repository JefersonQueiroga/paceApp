import { Pressable, StyleSheet, Text, View } from 'react-native';

import { FontFamily, Palette, Radius, Spacing } from '@/constants/theme';

export type ChipOption<T extends string> = {
  value: T;
  label: string;
};

type ChipGroupProps<T extends string> = {
  options: readonly ChipOption<T>[];
  value: T;
  onChange: (value: T) => void;
};

/** Grupo de pills de seleção única (ex.: nível de corrida). */
export function ChipGroup<T extends string>({ options, value, onChange }: ChipGroupProps<T>) {
  return (
    <View style={styles.row}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            onPress={() => onChange(option.value)}
            style={[styles.chip, selected && styles.chipSelected]}>
            <Text style={[styles.label, selected && styles.labelSelected]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  chip: {
    paddingHorizontal: Spacing.four,
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: Radius.pill,
    backgroundColor: Palette.surfaceVariant,
  },
  chipSelected: {
    backgroundColor: Palette.primary,
  },
  label: {
    fontFamily: FontFamily.label,
    fontSize: 14,
    color: Palette.textSecondary,
  },
  labelSelected: {
    color: Palette.onPrimary,
  },
});
