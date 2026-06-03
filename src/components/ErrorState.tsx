import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSizes, spacing, typography } from '@/constants/theme';
import { useI18n } from '@/i18n';
import { PrimaryButton } from './PrimaryButton';

type Props = {
  message?: string;
  onRetry?: () => void;
};

export function ErrorState({ message, onRetry }: Props) {
  const { t } = useI18n();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message ?? t.common.error}</Text>
      {onRetry ? <PrimaryButton title={t.common.retry} onPress={onRetry} variant="outline" /> : null}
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
    color: colors.brand,
    textAlign: 'center',
  },
});
