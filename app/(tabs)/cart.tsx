import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { PrimaryButton } from '@/components/PrimaryButton';
import { QuantityStepper } from '@/components/QuantityStepper';
import { RemoteImage } from '@/components/RemoteImage';
import { colors, fontSizes, spacing, typography } from '@/constants/theme';
import { useI18n } from '@/i18n';
import { formatPrice } from '@/services/hollygrafApi';
import { useCartStore } from '@/store/cartStore';

export default function CartScreen() {
  const { t } = useI18n();
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clear = useCartStore((state) => state.clear);
  const total = useCartStore((state) => state.totalAmount());

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <AppHeader showPhone={false} />
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>{t.cart.empty}</Text>
          <Text style={styles.emptyHint}>{t.cart.emptyHint}</Text>
          <PrimaryButton title={t.tabs.catalog} onPress={() => router.push('/catalog')} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader showPhone={false} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{t.cart.title}</Text>
        {items.map((item) => (
          <View key={`${item.productId}:${item.variantId}`} style={styles.card}>
            <RemoteImage uri={item.imageUrl} style={styles.image} aspectRatio={1} />
            <View style={styles.cardBody}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price.formatted}</Text>
              <QuantityStepper
                value={item.quantity}
                onChange={(quantity) =>
                  updateQuantity(item.productId, item.variantId, quantity)
                }
              />
              <Pressable onPress={() => removeItem(item.productId, item.variantId)}>
                <Text style={styles.remove}>{t.cart.remove}</Text>
              </Pressable>
            </View>
          </View>
        ))}

        <View style={styles.summary}>
          <Text style={styles.totalLabel}>{t.common.total}</Text>
          <Text style={styles.totalValue}>{formatPrice(total)}</Text>
        </View>

        <PrimaryButton title={t.cart.checkout} onPress={() => router.push('/checkout')} />
        <PrimaryButton title={t.cart.clear} variant="outline" onPress={clear} />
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
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  emptyTitle: {
    fontFamily: typography.heading,
    fontSize: fontSizes.heading,
    color: colors.dark,
  },
  emptyHint: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.sm,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.lightAccent,
  },
  image: {
    width: 88,
    borderRadius: 8,
    overflow: 'hidden',
  },
  cardBody: {
    flex: 1,
    gap: spacing.sm,
  },
  name: {
    fontFamily: typography.bodyMedium,
    fontSize: fontSizes.body,
    color: colors.dark,
  },
  price: {
    fontFamily: typography.heading,
    fontSize: fontSizes.body,
    color: colors.brand,
  },
  remove: {
    fontFamily: typography.body,
    fontSize: fontSizes.caption,
    color: colors.textMuted,
    textDecorationLine: 'underline',
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.sm,
  },
  totalLabel: {
    fontFamily: typography.heading,
    fontSize: fontSizes.subheading,
    color: colors.dark,
  },
  totalValue: {
    fontFamily: typography.heading,
    fontSize: fontSizes.heading,
    color: colors.brand,
  },
});
