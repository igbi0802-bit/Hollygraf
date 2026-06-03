import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import type { ProductListItem } from '@/types/catalog';
import { colors, fontSizes, radii, spacing, typography } from '@/constants/theme';
import { RemoteImage } from './RemoteImage';

type Props = {
  product: ProductListItem;
};

export function ProductCard({ product }: Props) {
  const router = useRouter();

  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => router.push(`/product/${product.slug}`)}
    >
      <RemoteImage uri={product.imageUrl} aspectRatio={1} />
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.price}>{product.price.formatted}</Text>
        {product.price.oldFormatted ? (
          <Text style={styles.oldPrice}>{product.price.oldFormatted}</Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: '46%',
    backgroundColor: colors.white,
    borderRadius: radii.md,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.lightAccent,
  },
  pressed: {
    opacity: 0.92,
  },
  body: {
    padding: spacing.sm,
    gap: 2,
  },
  name: {
    fontFamily: typography.bodyMedium,
    fontSize: fontSizes.caption,
    color: colors.dark,
  },
  price: {
    fontFamily: typography.heading,
    fontSize: fontSizes.body,
    color: colors.brand,
  },
  oldPrice: {
    fontFamily: typography.body,
    fontSize: fontSizes.caption,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
});
