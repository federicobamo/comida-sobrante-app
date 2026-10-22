import { Stack } from 'expo-router';
import { useFonts, InterTight_800ExtraBold } from '@expo-google-fonts/inter-tight';
import { Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { Caveat_400Regular } from '@expo-google-fonts/caveat';

export default function RootLayout() {
  const [fuentesListas] = useFonts({
    InterTight_800ExtraBold,
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
    Caveat_400Regular,
  });

  // Mientras cargan, no mostramos nada
  if (!fuentesListas) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}