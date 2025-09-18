
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import PaymentScreen from '../screens/PaymentScreen';
import { TRANSFER_TYPES } from '../data/mockData';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="DomesticTransfer">
        <Stack.Screen
          name="DomesticTransfer"
          options={{ title: 'Domestic Transfer' }}
        >
          {props => <PaymentScreen {...props} transferType={TRANSFER_TYPES.DOMESTIC} />}
        </Stack.Screen>
        <Stack.Screen
          name="InternationalTransfer"
          options={{ title: 'International Transfer' }}
        >
          {props => <PaymentScreen {...props} transferType={TRANSFER_TYPES.INTERNATIONAL} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
