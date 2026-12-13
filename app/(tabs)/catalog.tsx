import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/AppHeader';
import { CategoryCard } from '@/components/CategoryCard';
import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import { colors, fontSizes, spacing, typography } from '@/constants/theme';
import { useCategories } from '@/hooks/useCategories';
import { useI18n } from '@/i18n';

export default function CatalogScreen() {
  const { t } = useI18n();
  const { categories, loading, enriching, error, refresh, reload } = useCategories();

  if (loading && categories.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <AppHeader showPhone={false} />
        <LoadingState />
      </SafeAreaView>
    );
  }

  if (error && categories.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <AppHeader showPhone={false} />
        <ErrorState onRetry={reload} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader showPhone={false} />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={enriching} onRefresh={refresh} />}
      >
        <Text style={styles.title}>{t.catalog.title}</Text>
        <Text style={styles.subtitle}>{t.catalog.subtitle}</Text>
        {enriching ? <Text style={styles.hint}>{t.common.updating}</Text> : null}
        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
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
  title: {
    fontFamily: typography.heading,
    fontSize: fontSizes.headingLg,
    color: colors.dark,
  },
  subtitle: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
    lineHeight: fontSizes.body * 1.6,
  },
  hint: {
    fontFamily: typography.body,
    fontSize: fontSizes.caption,
    color: colors.textMuted,
    fontStyle: 'italic',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
});