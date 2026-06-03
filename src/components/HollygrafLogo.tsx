import { StyleSheet, Text, View, type TextProps } from 'react-native';
import { colors, fontSizes, typography } from '@/constants/theme';

type Props = TextProps & {
  size?: 'mobile' | 'desktop';
};

export function HollygrafLogo({ size = 'mobile', style, ...rest }: Props) {
  const fontSize = size === 'desktop' ? 35 : fontSizes.logo;

  return (
    <Text
      accessibilityRole="header"
      style={[styles.logo, { fontSize }, style]}
      {...rest}
    >
      Hollygraf
    </Text>
  );
}

const styles = StyleSheet.create({
  logo: {
    fontFamily: typography.heading,
    fontStyle: 'italic',
    color: colors.dark,
    lineHeight: fontSizes.logo * 1.44,
  },
});
