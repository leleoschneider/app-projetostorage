import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useFonts, Roboto_400Regular, Roboto_500Medium, Roboto_700Bold, } from '@expo-google-fonts/roboto';
import TelaInicial from './src/pages/TelaInicial';      
import Feed from './src/pages/Feed';

const PilhaNavegacao = createStackNavigator(); 

export default function App() {
  useFonts({
    Roboto_400Regular,
    Roboto_500Medium,
    Roboto_700Bold,
  });

  return (
    <NavigationContainer>
      <PilhaNavegacao.Navigator initialRouteName="TelaInicial"> 
        <PilhaNavegacao.Screen
          name="TelaInicial" 
          component={TelaInicial}
          options={{ headerShown: false }}
        />
        <PilhaNavegacao.Screen
          name="Feed" 
          component={Feed}
          options={{
            title: 'Meu Feed',
            headerShown: true
          }}
        />
      </PilhaNavegacao.Navigator>
    </NavigationContainer>
  );
}