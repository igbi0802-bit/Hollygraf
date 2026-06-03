import { StyleSheet, Text, View } from 'react-native';
import type { ProductListItem } from '@/types/catalog';
import { colors, fontSizes, radii, spacing, typography } from '@/constants/theme';
import { useI18n } from '@/i18n';
import { PrimaryButton } from './PrimaryButton';
import { RemoteImage } from './RemoteImage';

type Props = {
  product: ProductListItem;
  onOrder?: () => void;
};

export function PromoBundleCard({ product, onOrder }: Props) {
  const { t } = useI18n();

  return (
    <View style={styles.card}>
      <RemoteImage uri={product.imageUrl} aspectRatio={16 / 9} style={styles.image} />
      <View style={styles.priceRow}>
        <Text style={styles.price}>{product.price.formatted}</Text>
        {product.price.oldFormatted ? (
          <Text style={styles.oldPrice}>{product.price.oldFormatted}</Text>
        ) : null}
      </View>
      <Text style={styles.name}>{product.name}</Text>
      {product.shortDescription ? (
        <Text style={styles.description}>{product.shortDescription}</Text>
      ) : null}
      <PrimaryButton title={t.common.order} onPress={onOrder} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.lightAccent,
    gap: spacing.sm,
  },
  image: {
    borderRadius: radii.md,
    overflow: 'hidden',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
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
  name: {
    fontFamily: typography.heading,
    fontSize: fontSizes.subheading,
    color: colors.dark,
  },
  description: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
    lineHeight: fontSizes.body * 1.6,
  },
  button: {
    marginTop: spacing.sm,
    alignSelf: 'stretch',
  },
});
