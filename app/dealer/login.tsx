import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { AppHeader } from '@/components/AppHeader';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, fontSizes, spacing, typography } from '@/constants/theme';
import { useI18n } from '@/i18n';
import { useAuthStore } from '@/store/authStore';

export default function DealerLoginScreen() {
  const { t } = useI18n();
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    const result = await login(email, password);
    if (result.ok) {
      router.replace('/account');
      return;
    }
    setError(t.common.error);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader showPhone={false} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{t.account.login}</Text>
        <FormField
          label={t.checkout.email}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <FormField
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton title={t.account.login} onPress={handleLogin} />
        <PrimaryButton
          title={t.account.register}
          variant="outline"
          onPress={() => router.replace('/dealer/register')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  content: { padding: spacing.md, gap: spacing.md },
  title: {
    fontFamily: typography.heading,
    fontSize: fontSizes.headingLg,
    color: colors.dark,
  },
  error: {
    fontFamily: typography.body,
    color: colors.brand,
  },
});
