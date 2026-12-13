import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '@/constants/theme';
import { useI18n } from '@/i18n';
import { useCartStore } from '@/store/cartStore';

function tabIconColor(color: unknown): string {
  return typeof color === 'string' ? color : colors.textMuted;
}

export default function TabLayout() {
  const { t } = useI18n();
  const cartCount = useCartStore((state) => state.totalCount());

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brand,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: {
          fontFamily: typography.bodyMedium,
          fontSize: 11,
        },
        tabBarStyle: {
          borderTopColor: colors.lightAccent,
          backgroundColor: colors.white,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t.tabs.home,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={tabIconColor(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="catalog"
        options={{
          title: t.tabs.catalog,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid-outline" size={size} color={tabIconColor(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: t.tabs.cart,
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart-outline" size={size} color={tabIconColor(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: t.tabs.account,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={tabIconColor(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="contacts"
        options={{
          title: t.tabs.contacts,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="call-outline" size={size} color={tabIconColor(color)} />
          ),
        }}
      />
    </Tabs>
  );
}
