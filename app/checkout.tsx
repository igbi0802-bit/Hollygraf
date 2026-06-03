import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { AppHeader } from '@/components/AppHeader';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { CONTACT } from '@/constants/site';
import { colors, fontSizes, spacing, typography } from '@/constants/theme';
import { useI18n } from '@/i18n';
import { formatPrice } from '@/services/hollygrafApi';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { getOrderSmsUrl, useOrderStore } from '@/store/orderStore';

export default function CheckoutScreen() {
  const { t } = useI18n();
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.totalAmount());
  const clearCart = useCartStore((state) => state.clear);
  const dealer = useAuthStore((state) => state.dealer);
  const createOrder = useOrderStore((state) => state.createOrder);

  const [name, setName] = useState(dealer?.contactName ?? '');
  const [phone, setPhone] = useState(dealer?.phone ?? '');
  const [email, setEmail] = useState(dealer?.email ?? '');
  const [city, setCity] = useState(dealer?.city ?? '');
  const [comment, setComment] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const submit = () => {
    if (!name.trim() || !phone.trim() || items.length === 0) return;

    const order = createOrder({
      items,
      total,
      customerName: name.trim(),
      customerPhone: phone.trim(),
      customerEmail: email.trim() || undefined,
      customerCity: city.trim() || undefined,
      comment: comment.trim() || undefined,
      dealerId: dealer?.id,
    });

    clearCart();
    setSubmittedId(order.id);
  };

  if (submittedId) {
    const order = useOrderStore.getState().orders.find((entry) => entry.id === submittedId);
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <AppHeader showPhone={false} />
        <View style={styles.success}>
          <Text style={styles.successTitle}>{t.checkout.success}</Text>
          <Text style={styles.successHint}>{t.checkout.successHint}</Text>
          <Text style={styles.orderId}>{submittedId}</Text>
          <PrimaryButton
            title={t.checkout.callManager}
            onPress={() => Linking.openURL(`tel:${CONTACT.phone}`)}
          />
          {order ? (
            <PrimaryButton
              title="SMS менеджеру"
              variant="outline"
              onPress={() => Linking.openURL(getOrderSmsUrl(order))}
            />
          ) : null}
          <PrimaryButton
            title={t.tabs.account}
            variant="outline"
            onPress={() => router.replace('/account')}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader showPhone={false} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{t.checkout.title}</Text>
        <Text style={styles.total}>
          {t.common.total}: {formatPrice(total)}
        </Text>

        <FormField label={t.checkout.name} value={name} onChangeText={setName} />
        <FormField
          label={t.checkout.phone}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <FormField
          label={t.checkout.email}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <FormField label={t.checkout.city} value={city} onChangeText={setCity} />
        <FormField
          label={t.checkout.comment}
          value={comment}
          onChangeText={setComment}
          multiline
          numberOfLines={4}
          style={styles.comment}
        />

        <PrimaryButton title={t.checkout.submit} onPress={submit} />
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
  total: {
    fontFamily: typography.heading,
    fontSize: fontSizes.subheading,
    color: colors.brand,
  },
  comment: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  success: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.md,
    justifyContent: 'center',
  },
  successTitle: {
    fontFamily: typography.heading,
    fontSize: fontSizes.headingLg,
    color: colors.dark,
    textAlign: 'center',
  },
  successHint: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: fontSizes.body * 1.6,
  },
  orderId: {
    fontFamily: typography.bodyMedium,
    fontSize: fontSizes.body,
    color: colors.dark,
    textAlign: 'center',
  },
});
