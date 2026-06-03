import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/AppHeader';
import { PrimaryButton } from '@/components/PrimaryButton';
import { CONTACT, INFO_LINKS } from '@/constants/site';
import { colors, fontSizes, spacing, typography } from '@/constants/theme';
import { useI18n } from '@/i18n';

export default function ContactsScreen() {
  const { t } = useI18n();

  const openPhone = () => Linking.openURL(`tel:${CONTACT.phone}`);
  const openWebsite = () => Linking.openURL(CONTACT.website);
  const openPage = (path: string) => Linking.openURL(`${CONTACT.website}${path}`);

  const linkTitles = {
    delivery: t.contacts.delivery,
    contacts: t.contacts.title,
    dealer: t.contacts.dealerPage,
    privacy: t.contacts.privacy,
  } as const;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{t.contacts.title}</Text>
        <Text style={styles.body}>{t.contacts.body}</Text>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>{t.contacts.phone}</Text>
          <Text style={styles.cardValue}>{CONTACT.phoneDisplay}</Text>
          <PrimaryButton title={t.contacts.call} onPress={openPhone} style={styles.action} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>{t.contacts.website}</Text>
          <Text style={styles.cardValue}>{CONTACT.website.replace('https://', '')}</Text>
          <PrimaryButton
            title={t.contacts.openWebsite}
            variant="outline"
            onPress={openWebsite}
            style={styles.action}
          />
        </View>

        <Text style={styles.sectionTitle}>{t.contacts.links}</Text>
        {INFO_LINKS.map((link) => (
          <PrimaryButton
            key={link.id}
            title={linkTitles[link.id]}
            variant="outline"
            onPress={() => openPage(link.path)}
            style={styles.linkButton}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  title: {
    fontFamily: typography.heading,
    fontSize: fontSizes.headingLg,
    color: colors.dark,
  },
  body: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
    lineHeight: fontSizes.body * 1.6,
  },
  sectionTitle: {
    fontFamily: typography.heading,
    fontSize: fontSizes.heading,
    color: colors.dark,
    marginTop: spacing.sm,
  },
  card: {
    backgroundColor: colors.lightAccent,
    borderRadius: 12,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  cardLabel: {
    fontFamily: typography.caption,
    fontSize: fontSizes.caption,
    color: colors.textMuted,
  },
  cardValue: {
    fontFamily: typography.heading,
    fontSize: fontSizes.subheading,
    color: colors.dark,
  },
  action: {
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
  },
  linkButton: {
    alignSelf: 'stretch',
  },
});
