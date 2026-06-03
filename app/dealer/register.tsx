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

export default function DealerRegisterScreen() {
  const { t } = useI18n();
  const router = useRouter();
  const register = useAuthStore((state) => state.register);
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleRegister = async () => {
    const result = await register({
      companyName,
      contactName,
      phone,
      email,
      city,
      password,
    });

    if (result.ok) {
      router.replace('/account');
      return;
    }

    setError(result.error === 'email_exists' ? 'Email вже зареєстровано' : t.common.error);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <AppHeader showPhone={false} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{t.account.register}</Text>
        <Text style={styles.body}>{t.account.dealerBenefits}</Text>
        <FormField label={t.account.company} value={companyName} onChangeText={setCompanyName} />
        <FormField label={t.account.contactName} value={contactName} onChangeText={setContactName} />
        <FormField
          label={t.checkout.phone}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <FormField
          label={t.checkout.email}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <FormField label={t.checkout.city} value={city} onChangeText={setCity} />
        <FormField label="Password" value={password} onChangeText={setPassword} secureTextEntry />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton title={t.account.register} onPress={handleRegister} />
        <PrimaryButton
          title={t.account.login}
          variant="outline"
          onPress={() => router.replace('/dealer/login')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  content: { padding: spacing.md, gap: spacing.md, paddingBottom: spacing.xxl },
  title: {
    fontFamily: typography.heading,
    fontSize: fontSizes.headingLg,
    color: colors.dark,
  },
  body: {
    fontFamily: typography.body,
    fontSize: fontSizes.body,
    color: colors.textMuted,
    lineHeight: fontSizes.body * 1.6,
  },
  error: {
    fontFamily: typography.body,
    color: colors.brand,
  },
});
