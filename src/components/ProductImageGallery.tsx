import { useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { colors, fontSizes, spacing, typography } from '@/constants/theme';
import { RemoteImage } from './RemoteImage';

type Props = {
  images: string[];
};

const width = Dimensions.get('window').width - spacing.md * 2;

export function ProductImageGallery({ images }: Props) {
  const [index, setIndex] = useState(0);
  const list = images.length > 0 ? images : [];

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = event.nativeEvent.contentOffset.x;
    setIndex(Math.round(x / width));
  };

  if (list.length <= 1) {
    return (
      <RemoteImage
        uri={list[0]}
        aspectRatio={1}
        style={styles.single}
      />
    );
  }

  return (
    <View>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        {list.map((uri) => (
          <RemoteImage key={uri} uri={uri} aspectRatio={1} style={styles.slide} />
        ))}
      </ScrollView>
      <Text style={styles.counter}>
        {index + 1} / {list.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  single: {
    borderRadius: 12,
    overflow: 'hidden',
    width: '100%',
  },
  slide: {
    width,
    borderRadius: 12,
    overflow: 'hidden',
  },
  counter: {
    marginTop: spacing.xs,
    textAlign: 'center',
    fontFamily: typography.body,
    fontSize: fontSizes.caption,
    color: colors.textMuted,
  },
});