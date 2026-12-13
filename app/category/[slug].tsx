import { useMemo, useState } from 'react';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import { ProductCard } from '@/components/ProductCard';
import { RemoteImage } from '@/components/RemoteImage';
import { colors, fontSizes, spacing, typography } from '@/constants/theme';
import { useAsyncData } from '@/hooks/useAsyncData';
import { useI18n } from '@/i18n';
import { clearCache } from '@/services/cache';
import { fetchCategory } from '@/services/hollygrafApi';

export default function CategoryScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const categorySlug = String(slug);

  const { data, loading, error, reload } = useAsyncData(
    () => fetchCategory(categorySlug),
    [categorySlug],
  );

  const refresh = () => {
    clearCache(`category:${categorySlug}`);
    reload();
  };

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    if (!q) return data.products;
    return data.products.filter((p) => p.name.toLowerCase().includes(q));
  }, [data, query]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.back}>
          <Ionicons name="arrow-back" size={22} color={colors.dark} />
        </Pressable>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {data?.category.name ?? t.catalog.title}
        </Text>
      </View>

      {loading && !data ? (
        <LoadingState />
      ) : error && !data ? (
        <ErrorState onRetry={reload} />
      ) : data ? (
        <ScrollView
          contentContainerStyle={styles.content}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} />}
        >
          {data.category.imageUrl ? (
            <RemoteImage uri={data.category.imageUrl} aspectRatio={16 / 9} style={styles.hero} />
          ) : null}
          {data.category.description ? (
            <Text style={styles.description}>{data.category.description}</Text>
          ) : null}

          <TextInput
            accessibilityLabel={t.common.search}
            placeholder={t.common.searchPlaceholder}
            placeholderTextColor={colors.textLight}
            value={query}
            onChangeText={setQuery}
            style={styles.search}
          />

          <Text style={styles.count}>
            {filtered.length} {t.catalog.productsCount}
          </Text>

          {filtered.length === 0 ? (
            <Text style={styles.empty}>{t.catalog.searchEmpty}</Text>
          ) : (
            <View style={styles.grid}>
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </View>
          )}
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
  hero: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  description: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
    lineHeight: fontSizes.body * 1.6,
  },
  search: {
    borderWidth: 1,
    borderColor: colors.lightAccent,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.dark,
  },
  count: {
    fontFamily: typography.bodyMedium,
    fontSize: fontSizes.body,
    color: colors.dark,
  },
  empty: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
    textAlign: 'center',
    paddingVertical: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
});