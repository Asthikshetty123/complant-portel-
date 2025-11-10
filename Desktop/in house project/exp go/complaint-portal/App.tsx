import React, { ReactNode } from 'react';
import { NavigationContainer, NavigationContainerProps } from '@react-navigation/native';
import { createStackNavigator, StackNavigationOptions } from '@react-navigation/stack';
import { Provider as PaperProvider, DefaultTheme } from 'react-native-paper';
import { AuthProvider, useAuth } from './contexts/MongoDBAuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import AuthStack from './navigation/AuthStack';
import StudentStack from './navigation/StudentStack';
import ProfessorStack from './navigation/ProfessorStack';
import AdminStack from './navigation/AdminStack';
import LoadingScreen from './screens/LoadingScreen';

// Configure theme
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#d32f2f', // Red color for admin
    accent: '#1976d2',  // Blue color for student
    primaryContainer: '#ff5252',
    secondary: '#2962ff',
    secondaryContainer: '#448aff',
    tertiary: '#00bfa5',
    tertiaryContainer: '#1de9b6',
    surface: '#ffffff',
    surfaceVariant: '#f5f5f5',
    background: '#fafafa',
    error: '#b00020',
    onPrimary: '#ffffff',
    onSecondary: '#ffffff',
    onSurface: '#000000',
    onError: '#ffffff'
  },
};

const Stack = createStackNavigator();

function AppContent() {
  const { user, userProfile, loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  const getInitialRouteName = () => {
    if (!user || !userProfile) {
      return 'Auth';
    }
    
    switch (userProfile.role) {
      case 'student':
        return 'Student';
      case 'professor':
        return 'Professor';
      case 'admin':
        return 'Admin';
      default:
        return 'Auth';
    }
  };

  const screenOptions: StackNavigationOptions = {
    headerShown: false,
  };

  const renderAuthScreens = (): ReactNode => (
    <Stack.Screen name="Auth" component={AuthStack} />
  );

  const renderRoleScreens = (): ReactNode => (
    <>
      {userProfile?.role === 'student' && (
        <Stack.Screen name="Student" component={StudentStack} />
      )}
      {userProfile?.role === 'professor' && (
        <Stack.Screen name="Professor" component={ProfessorStack} />
      )}
      {userProfile?.role === 'admin' && (
        <Stack.Screen name="Admin" component={AdminStack} />
      )}
    </>
  );

  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName={getInitialRouteName()}
        screenOptions={screenOptions}
      >
        {!user || !userProfile ? renderAuthScreens() : renderRoleScreens()}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const App: React.FC = () => {
  return (
    <PaperProvider theme={theme}>
      <AuthProvider>
        <NotificationProvider>
          <AppContent />
        </NotificationProvider>
      </AuthProvider>
    </PaperProvider>
  );
};

export default App;