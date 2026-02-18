import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Импортируем экраны (пока пустые, но мы их скоро заполним)
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import ProductsScreen from './screens/ProductsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Создаём нижнее меню для главной и товаров
function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Главная" component={HomeScreen} />
      <Tab.Screen name="Товары" component={ProductsScreen} />
    </Tab.Navigator>
  );
}

// Главный стек: сначала экран входа, потом – меню
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}