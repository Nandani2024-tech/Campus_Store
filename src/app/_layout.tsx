import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ title: 'Home', headerShown: false }} />
      <Stack.Screen
        name="category/[id]"
        options={{
          title: 'Category',
          headerStyle: { backgroundColor: '#F6F4EE' },
          headerTintColor: '#14213D',
          headerTitleStyle: { fontWeight: '700' },
        }}
      />
    </Stack>
  );
}
