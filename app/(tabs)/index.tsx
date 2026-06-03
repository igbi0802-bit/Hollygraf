import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { CategoryCard } from '@/components/CategoryCard';
import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import { PromoBundleCard } from '@/components/PromoBundleCard';
import { colors, fontSizes, spacing, typography } from '@/constants/theme';
import { useAsyncData } from '@/hooks/useAsyncData';
import { useI18n } from '@/i18n';
import { fetchCategoryList, fetchPromoProducts } from '@/services/hollygrafApi';
import { useCartStore } from '@/store/cartStore';

export default function HomeScreen() {
  const { t } = useI18n();
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);

  const categoriesState = useAsyncData(() => fetchCategoryList(), []);
  const promosState = useAsyncData(() => fetchPromoProducts(), []);

  if (categoriesState.loading && !categoriesState.data) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <AppHeader />
        <LoadingState />
      </SafeAreaView>
    );
  }

  if (categoriesState.error && !categoriesState.data) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <AppHeader />
        <ErrorState onRetry={categoriesState.reload} />
      </SafeAreaView>
    );
  }

  const categories = categoriesState.data ?? [];
  const promos = promosState.data ?? [];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heroTitle}>{t.home.title}</Text>
        <Text style={styles.heroSubtitle}>{t.home.subtitle}</Text>

        <Text style={styles.sectionTitle}>{t.home.catalogSection}</Text>
        <View style={styles.grid}>
          {categories.slice(0, 8).map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </View>

        <Text style={styles.sectionTitle}>{t.home.promoSection}</Text>
        <Text style={styles.promoLead}>{t.home.promoLead}</Text>
        <View style={styles.promoList}>
          {promos.map((product) => (
            <PromoBundleCard
              key={product.id}
              product={product}
              onOrder={() => {
                addItem({
                  productId: product.id,
                  variantId: product.variantId,
                  slug: product.slug,
                  name: product.name,
                  imageUrl: product.imageUrl,
                  price: product.price,
                  sku: product.sku,
                });
                router.push('/cart');
              }}
            />
          ))}
        </View>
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
  heroTitle: {
    fontFamily: typography.heading,
    fontSize: fontSizes.headingLg,
    color: colors.dark,
    lineHeight: fontSizes.headingLg * 1.27,
  },
  heroSubtitle: {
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
  promoLead: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
    lineHeight: fontSizes.body * 1.6,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  promoList: {
    gap: spacing.md,
  },
});
