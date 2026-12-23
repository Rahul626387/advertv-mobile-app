import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import ScreenShell from '../components/ScreenShell';
import ActionButton from '../components/ActionButton';
import { colors } from '../theme';
import { registerDevice, getPairCode } from '../services/device';

export default function DeviceRegistrationScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const setup = async () => {
    setLoading(true);
    setError('');
    try {
      const existing = await getPairCode();
      if (existing) {
        setCode(existing);
        navigation.replace('DeviceConnection');
        return;
      }
      const result = await registerDevice();
      setCode(String(result.pair_code || ''));
      navigation.replace('DeviceConnection');
    } catch (e) {
      setError(
        e.response?.data?.message || e.message || 'Could not register this TV',
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setup();
  }, []);

  return (
    <ScreenShell
      title="Register your TV"
      subtitle="Connecting this display to your AdverTV account"
    >
      <View style={styles.card}>
        <Text style={styles.icon}>▣</Text>
        <Text style={styles.heading}>Device registration</Text>
        <Text style={styles.body}>
          Your TV will receive a unique pairing code. Enter this code in your
          AdverTV admin dashboard to add this screen.
        </Text>
        {loading ? <ActivityIndicator size="large" color={colors.red} /> : null}
        {!!error && <Text style={styles.error}>{error}</Text>}
        <ActionButton
          title="Try again"
          onPress={setup}
          secondary={!!error}
          disabled={loading}
        />
      </View>
    </ScreenShell>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.panel,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 30,
    maxWidth: 650,
    alignSelf: 'center',
    width: '100%',
  },
  icon: { fontSize: 44, color: colors.red, marginBottom: 12 },
  heading: { fontSize: 24, color: colors.text, fontWeight: '800' },
  body: {
    fontSize: 16,
    color: colors.muted,
    lineHeight: 25,
    marginTop: 10,
    marginBottom: 24,
  },
  error: { color: '#FCA5A5', marginVertical: 12, fontSize: 14 },
});
