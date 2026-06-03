import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CONTACT } from '@/constants/site';
import { colors, fontSizes, spacing, typography } from '@/constants/theme';
import { HollygrafLogo } from './HollygrafLogo';

type Props = {
  showPhone?: boolean;
};

export function AppHeader({ showPhone = true }: Props) {
  const callPhone = () => {
    void Linking.openURL(`tel:${CONTACT.phone}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.brandBlock}>
        <HollygrafLogo />
        <Text style={styles.tagline}>{CONTACT.tagline}</Text>
      </View>
      {showPhone ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Зателефонувати"
          onPress={callPhone}
          style={({ pressed }) => [styles.phoneButton, pressed && styles.phoneButtonPressed]}
        >
          {({ pressed }) => (
            <>
              <Ionicons
                name="call-outline"
                size={18}
                color={pressed ? colors.white : colors.dark}
              />
              <Text
                style={[styles.phoneText, pressed && styles.phoneTextPressed]}
              >
                {CONTACT.phoneDisplay}
              </Text>
            </>
          )}
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.lightAccent,
    gap: spacing.sm,
  },
  brandBlock: {
    gap: spacing.xs,
  },
  tagline: {
    fontFamily: typography.body,
    fontStyle: 'italic',
    fontSize: fontSizes.body,
    color: colors.textMuted,
  },
  phoneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.dark,
    borderRadius: 5,
  },
  phoneButtonPressed: {
    backgroundColor: colors.dark,
  },
  phoneText: {
    fontFamily: typography.body,
    fontStyle: 'italic',
    fontSize: fontSizes.body,
    color: colors.dark,
  },
  phoneTextPressed: {
    color: colors.white,
  },
});
