import { useColorScheme as RNUseColorScheme } from 'react-native';
import { useAppContext } from '@/context/app-context';

export function useColorScheme() {
  const systemColorScheme = RNUseColorScheme();
  const { settings } = useAppContext();

  if (settings.theme === 'auto') {
    return systemColorScheme;
  }

  return settings.theme;
}
