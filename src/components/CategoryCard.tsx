import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import type { Category } from '@/types/catalog';
import { colors, fontSizes, radii, spacing, typography } from '@/constants/theme';
import { RemoteImage } from './RemoteImage';

type Props = {
  category: Category;
};

export function CategoryCard({ category }: Props) {
  const router = useRouter();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(`/category/${category.slug}`)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <RemoteImage uri={category.imageUrl} aspectRatio={1} />
      <View style={styles.textBlock}>
        <Text style={styles.title} numberOfLines={2}>
          {category.name}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.white,
    borderRadius: radii.md,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.lightAccent,
  },
  pressed: {
    opacity: 0.92,
  },
  textBlock: {
    padding: spacing.sm,
    alignItems: 'center',
  },
  title: {
    fontFamily: typography.bodyMedium,
    fontSize: fontSizes.caption,
    color: colors.dark,
    textAlign: 'center',
  },
});
