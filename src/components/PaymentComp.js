import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { TRANSFER_TYPES } from '../data/mockData';

export default function PaymentComp({ transferType }) {
  const [formData, setFormData] = useState({
    recipientName: '',
    accountNumber: '',
    amount: '',
    iban: '',
    swiftCode: '',
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    console.log('Sending Payment:', formData);
    alert('Payment Sent (Mock)');
  };

  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="Recipient Name"
        value={formData.recipientName}
        onChangeText={text => handleChange('recipientName', text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Account Number"
        value={formData.accountNumber}
        onChangeText={text => handleChange('accountNumber', text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Amount"
        keyboardType="numeric"
        value={formData.amount}
        onChangeText={text => handleChange('amount', text)}
      />

      {transferType === TRANSFER_TYPES.INTERNATIONAL && (
        <>
          <TextInput
            style={styles.input}
            placeholder="IBAN"
            maxLength={34}
            value={formData.iban}
            onChangeText={text => handleChange('iban', text)}
          />
          <TextInput
            style={styles.input}
            placeholder="SWIFT Code (e.g., AAAA-BB-CC-12)"
            value={formData.swiftCode}
            onChangeText={text => handleChange('swiftCode', text)}
          />
        </>
      )}

      <Button title="Send Payment" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 10,
    borderRadius: 4,
  },
});
