import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';
import { MD3DarkTheme, MD3LightTheme, PaperProvider } from 'react-native-paper';

import AppTabs from '@/components/app-tabs';
import { Colors } from '@/constants/theme';

const paperLightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: Colors.light.primaryButton,
    secondary: Colors.light.secondaryButton,
    background: Colors.light.background,
    surface: Colors.light.backgroundElement,
    onSurface: Colors.light.text,
    onSurfaceVariant: Colors.light.textSecondary,
  },
};

const paperDarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: Colors.dark.primaryButton,
    secondary: Colors.dark.secondaryButton,
    background: Colors.dark.background,
    surface: Colors.dark.backgroundElement,
    onSurface: Colors.dark.text,
    onSurfaceVariant: Colors.dark.textSecondary,
  },
};

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const paperTheme = colorScheme === 'dark' ? paperDarkTheme : paperLightTheme;

  return (
    <PaperProvider theme={paperTheme}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <AppTabs />
      </ThemeProvider>
    </PaperProvider>
  );
}
