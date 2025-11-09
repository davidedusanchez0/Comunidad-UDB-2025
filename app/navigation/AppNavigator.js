// app/navigation/AppNavigator.js
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importar pantallas
import EventDetailScreen from '../screens/EventDetailScreen';
import EventFormScreen from '../screens/EventFormScreen';
import EventsListScreen from '../screens/EventsListScreen';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Comunidad UDB Virtual' }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Iniciar Sesión' }} />
        <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Registro de Usuario' }} />
        <Stack.Screen name="EventsList" component={EventsListScreen} options={{ title: 'Eventos' }} />
        <Stack.Screen name="EventDetail" component={EventDetailScreen} options={{ title: 'Detalles del Evento' }} />
        <Stack.Screen name="EventForm" component={EventFormScreen} options={{ title: 'Nuevo Evento' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
