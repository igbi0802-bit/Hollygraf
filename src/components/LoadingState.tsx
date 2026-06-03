import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { colors, fontSizes, spacing, typography } from '@/constants/theme';
import { useI18n } from '@/i18n';

export function LoadingState() {
  const { t } = useI18n();
  return (
    <View style={styles.container}>
      <ActivityIndicator color={colors.brand} size="large" />
      <Text style={styles.text}>{t.common.loading}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.lg,
  },
  text: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
  },
});
