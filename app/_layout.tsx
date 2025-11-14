// app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen 
        name="settings" 
        options={{ 
          presentation: 'modal', 
          title: 'Setting' 
        }} 
      />
      <Stack.Screen 
        name="advice" 
        options={{ 
          presentation: 'modal', 
          title: 'Good Advice' 
        }} 
      />
      <Stack.Screen 
        name="product/[id]" // Halaman detail produk
        options={{ 
          title: "Product Detail",
          headerShown: true,
          headerBackTitle: "Back"
        }} 
      />
    </Stack>
  );
}