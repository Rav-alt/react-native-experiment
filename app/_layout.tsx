import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import Home from './component/home';
import ModalScreen from './modal';
import HomeScreen from './(tabs)';
import MoodScreen from './component/Mood';


import { useColorScheme } from '@/hooks/use-color-scheme';
import Login from './component/LogIn';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  

  return (
    <>
    <Login/>
    <Stack/> 
    
    </>
      
      );
}
