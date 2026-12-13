import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, fontSizes, spacing, typography } from '@/constants/theme';
import { useI18n } from '@/i18n';
import { BASE_URL, formatPrice } from '@/services/hollygrafApi';
import { useAuthStore } from '@/store/authStore';
import { useOrderStore } from '@/store/orderStore';

export default function AccountScreen() {
  const { t, locale, setLocale } = useI18n();
  const router = useRouter();
  const dealer = useAuthStore((state) => state.dealer);
  const logout = useAuthStore((state) => state.logout);
  const orders = useOrderStore((state) =>
    dealer ? state.getOrdersForDealer(dealer.id) : state.orders,
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader showPhone={false} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{t.account.title}</Text>

        <View style={styles.langRow}>
          <PrimaryButton
            title="UA"
            variant={locale === 'uk' ? 'primary' : 'outline'}
            onPress={() => setLocale('uk')}
            style={styles.langButton}
          />
          <PrimaryButton
            title="EN"
            variant={locale === 'en' ? 'primary' : 'outline'}
            onPress={() => setLocale('en')}
            style={styles.langButton}
          />
        </View>

        {dealer ? (
          <View style={styles.card}>
            <Text style={styles.company}>{dealer.companyName}</Text>
            <Text style={styles.meta}>{dealer.contactName}</Text>
            <Text style={styles.meta}>{dealer.phone}</Text>
            <Text style={styles.meta}>{dealer.email}</Text>
            <Text style={styles.meta}>{dealer.city}</Text>
            <PrimaryButton title={t.account.logout} variant="outline" onPress={logout} />
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.body}>{t.account.guest}</Text>
            <Text style={styles.body}>{t.account.dealerBenefits}</Text>
            <PrimaryButton title={t.account.login} onPress={() => router.push('/dealer/login')} />
            <PrimaryButton
              title={t.account.register}
              variant="outline"
              onPress={() => router.push('/dealer/register')}
            />
            <PrimaryButton
              title={t.contacts.dealerPage}
              variant="outline"
              onPress={() => Linking.openURL(`${BASE_URL}/diler`)}
            />
          </View>
        )}

        <Text style={styles.sectionTitle}>{t.account.myOrders}</Text>
        {orders.length === 0 ? (
          <Text style={styles.body}>{t.account.noOrders}</Text>
        ) : (
          orders.map((order) => (
            <View key={order.id} style={styles.orderCard}>
              <Text style={styles.orderId}>{order.id}</Text>
              <Text style={styles.meta}>{new Date(order.createdAt).toLocaleString('uk-UA')}</Text>
              <Text style={styles.orderTotal}>{formatPrice(order.total)}</Text>
              <Text style={styles.meta}>{order.status}</Text>
            </View>
          ))
        )}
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
  company: {
    fontFamily: typography.heading,
    fontSize: fontSizes.subheading,
    color: colors.dark,
  },
  body: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
    lineHeight: fontSizes.body * 1.6,
  },
  meta: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.dark,
  },
  orderCard: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.lightAccent,
    borderRadius: 12,
    padding: spacing.md,
    gap: spacing.xs,
  },
  orderId: {
    fontFamily: typography.bodyMedium,
    fontSize: fontSizes.body,
    color: colors.dark,
  },
  orderTotal: {
    fontFamily: typography.heading,
    fontSize: fontSizes.subheading,
    color: colors.brand,
  },
  langRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  langButton: {
    flex: 1,
  },
});
