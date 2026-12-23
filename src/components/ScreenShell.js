import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {colors} from '../theme';

export default function ScreenShell({title, subtitle, children}) {
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.brand}>Adver<Text style={styles.brandAccent}>TV</Text></Text>
        {!!title && <Text style={styles.title}>{title}</Text>}
        {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      <View style={styles.content}>{children}</View>
      <Text style={styles.footer}>DIGITAL SIGNAGE PLATFORM</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: colors.background, paddingHorizontal: 42, paddingVertical: 26},
  header: {marginBottom: 22},
  brand: {color: colors.text, fontSize: 23, fontWeight: '900', letterSpacing: 0.5},
  brandAccent: {color: colors.red},
  title: {color: colors.text, fontSize: 30, fontWeight: '800', marginTop: 16},
  subtitle: {color: colors.muted, fontSize: 15, marginTop: 6},
  content: {flex: 1, justifyContent: 'center'},
  footer: {color: '#52525B', fontSize: 10, letterSpacing: 2, textAlign: 'center', marginTop: 12},
});
