import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import { PrimaryButton } from '@/components/PrimaryButton';
import { QuantityStepper } from '@/components/QuantityStepper';
import { ProductImageGallery } from '@/components/ProductImageGallery';
import { colors, fontSizes, spacing, typography } from '@/constants/theme';
import { useAsyncData } from '@/hooks/useAsyncData';
import { useI18n } from '@/i18n';
import { fetchProduct } from '@/services/hollygrafApi';
import { useCartStore } from '@/store/cartStore';

export default function ProductScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const { t } = useI18n();
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { data, loading, error, reload } = useAsyncData(
    () => fetchProduct(String(slug)),
    [slug],
  );

  const handleAdd = () => {
    if (!data) return;
    addItem(
      {
        productId: data.id,
        variantId: data.variantId,
        slug: data.slug,
        name: data.name,
        imageUrl: data.imageUrl,
        price: data.price,
        sku: data.sku,
      },
      quantity,
    );
    setAdded(true);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.back}>
          <Ionicons name="arrow-back" size={22} color={colors.dark} />
        </Pressable>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {data?.name ?? '...'}
        </Text>
      </View>

      {loading && !data ? (
        <LoadingState />
      ) : error && !data ? (
        <ErrorState onRetry={reload} />
      ) : data ? (
        <ScrollView contentContainerStyle={styles.content}>
          <ProductImageGallery images={data.images.length ? data.images : data.imageUrl ? [data.imageUrl] : []} />
          <Text style={styles.name}>{data.name}</Text>
          <Text style={styles.price}>{data.price.formatted}</Text>
          {data.price.oldFormatted ? (
            <Text style={styles.oldPrice}>{data.price.oldFormatted}</Text>
          ) : null}
          <Text style={styles.stock}>
            {data.inStock ? t.common.inStock : t.common.outOfStock}
          </Text>
          {data.sku ? (
            <Text style={styles.meta}>
              {t.product.sku}: {data.sku}
            </Text>
          ) : null}

          <View style={styles.quantityRow}>
            <Text style={styles.quantityLabel}>{t.common.quantity}</Text>
            <QuantityStepper value={quantity} onChange={setQuantity} />
          </View>

          <PrimaryButton
            title={added ? t.product.added : t.common.addToCart}
            onPress={handleAdd}
            disabled={!data.inStock}
          />
          {added ? (
            <PrimaryButton title={t.cart.title} variant="outline" onPress={() => router.push('/cart')} />
          ) : null}

          {data.description ? (
            <>
              <Text style={styles.sectionTitle}>{t.product.description}</Text>
              <Text style={styles.description}>{data.description}</Text>
            </>
          ) : null}
        </ScrollView>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.lightAccent,
  },
  back: {
    padding: spacing.xs,
  },
  headerTitle: {
    flex: 1,
    fontFamily: typography.heading,
    fontSize: fontSizes.subheading,
    color: colors.dark,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  image: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  name: {
    fontFamily: typography.heading,
    fontSize: fontSizes.headingLg,
    color: colors.dark,
  },
  price: {
    fontFamily: typography.heading,
    fontSize: fontSizes.heading,
    color: colors.brand,
  },
  oldPrice: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  stock: {
    fontFamily: typography.bodyMedium,
    fontSize: fontSizes.body,
    color: colors.textMuted,
  },
  meta: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quantityLabel: {
    fontFamily: typography.bodyMedium,
    fontSize: fontSizes.body,
    color: colors.dark,
  },
  sectionTitle: {
    fontFamily: typography.heading,
    fontSize: fontSizes.heading,
    color: colors.dark,
    marginTop: spacing.sm,
  },
  description: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
    lineHeight: fontSizes.body * 1.6,
  },
});
