import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ScreenShell from '../components/ScreenShell';
import ActionButton from '../components/ActionButton';
import { colors } from '../theme';
import { syncDeviceMedia } from '../services/sync';

export default function NoAdvertisementScreen({ navigation }) {
  const refresh = async () => {
    try {
      const data = await syncDeviceMedia();
      if (data.items?.length)
        navigation.replace('AdvertisementPlayer', {
          items: data.items,
          playlist: data.playlist,
          screenId: data.screen_id,
        });
    } catch (e) {}
  };
  useEffect(() => {
    const t = setInterval(refresh, 60000);
    return () => clearInterval(t);
  }, []);
  return (
    <ScreenShell
      title="Screen is ready"
      subtitle="Your TV is connected to AdverTV"
    >
      <View style={styles.card}>
        <Text style={styles.symbol}>▣</Text>
        <Text style={styles.heading}>No advertisements assigned</Text>
        <Text style={styles.body}>
          This screen is online. Assign an active playlist from your admin
          dashboard and the content will start playing automatically.
        </Text>
        <ActionButton title="Check for ads" onPress={refresh} />
      </View>
    </ScreenShell>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 34,
    maxWidth: 650,
    width: '100%',
    alignSelf: 'center',
    alignItems: 'center',
  },
  symbol: { color: colors.red, fontSize: 48 },
  heading: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
    marginTop: 16,
    textAlign: 'center',
  },
  body: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    marginVertical: 14,
  },
});
