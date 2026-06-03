import { Stack } from 'expo-router';
import { useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import {
  Montserrat_400Regular_Italic,
  useFonts as useMontserrat,
} from '@expo-google-fonts/montserrat';
import { Roboto_500Medium, useFonts as useRoboto } from '@expo-google-fonts/roboto';
import {
  Ubuntu_400Regular,
  Ubuntu_500Medium,
  useFonts as useUbuntu,
} from '@expo-google-fonts/ubuntu';
import { StatusBar } from 'expo-status-bar';
import { I18nProvider } from '@/i18n';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [ubuntuLoaded] = useUbuntu({
    Ubuntu_400Regular,
    Ubuntu_500Medium,
  });
  const [robotoLoaded] = useRoboto({
    Roboto_500Medium,
  });
  const [montserratLoaded] = useMontserrat({
    Montserrat_400Regular_Italic,
  });

  const fontsLoaded = ubuntuLoaded && robotoLoaded && montserratLoaded;

  useEffect(() => {
    if (fontsLoaded) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <I18nProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="category/[slug]" />
        <Stack.Screen name="product/[slug]" />
        <Stack.Screen name="checkout" />
        <Stack.Screen name="dealer/login" />
        <Stack.Screen name="dealer/register" />
      </Stack>
    </I18nProvider>
  );
}

export const unstable_settings = {
  initialRouteName: '(tabs)',
};
