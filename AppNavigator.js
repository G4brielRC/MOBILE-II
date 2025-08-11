import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from './Home';
import Screen2 from './Page2'

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';

           } else if (route.name === 'Page2') {
              iconName = focused ? 'home' : 'home-outline';

          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#bfa706',
        tabBarInactiveTintColor: 'ghostwhite',
        tabBarActiveBackgroundColor: '#253340', 
        tabBarInactiveBackgroundColor: '#253340', 
        headerShown: false,
      })}
    >
      <Tab.Screen name= "Home"component={HomeScreen} />
      <Tab.Screen name="Page2" component={Screen2} />

    </Tab.Navigator>
  );
};

export default AppNavigator;