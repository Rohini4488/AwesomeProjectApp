import React from 'react';
import { View, StyleSheet } from 'react-native';
import PaymentForm from '../components/PaymentForm';

export default function PaymentScreen({ transferType }) {
  return (
    <View style={styles.container}>
      <PaymentForm transferType={transferType} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
});
