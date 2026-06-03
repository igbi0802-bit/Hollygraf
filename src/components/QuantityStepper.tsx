import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontSizes, radii, spacing, typography } from '@/constants/theme';

type Props = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
};

export function QuantityStepper({ value, onChange, min = 1 }: Props) {
  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        style={styles.button}
        onPress={() => onChange(Math.max(min, value - 1))}
      >
        <Text style={styles.buttonText}>−</Text>
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable
        accessibilityRole="button"
        style={styles.button}
        onPress={() => onChange(value + 1)}
      >
        <Text style={styles.buttonText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  button: {
    width: 36,
    height: 36,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.dark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontFamily: typography.heading,
    fontSize: 18,
    color: colors.dark,
  },
  value: {
    minWidth: 28,
    textAlign: 'center',
    fontFamily: typography.bodyMedium,
    fontSize: fontSizes.body,
    color: colors.dark,
  },
});
