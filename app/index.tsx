import { SafeAreaView, View } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootIndexScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? '#000' : '#FFF' }}>
      <View style={{ flex: 1 }} />
    </SafeAreaView>
  );
}
