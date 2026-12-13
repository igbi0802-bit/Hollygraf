import { Image, type ImageStyle } from 'expo-image';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors } from '@/constants/theme';

type Props = {
  uri?: string;
  style?: StyleProp<ImageStyle>;
  aspectRatio?: number;
};

export function RemoteImage({ uri, style, aspectRatio = 1 }: Props) {
  if (!uri) {
    return (
      <View style={[styles.placeholder, { aspectRatio }, style as StyleProp<ViewStyle>]} />
    );
  }

  return (
    <Image
      source={{ uri }}
      style={[styles.image, { aspectRatio }, style]}
      contentFit="cover"
      transition={200}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    backgroundColor: colors.lightAccent,
  },
  placeholder: {
    width: '100%',
    backgroundColor: colors.lightAccent,
  },
});
