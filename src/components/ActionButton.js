import React from 'react';
import {Pressable, Text, StyleSheet} from 'react-native';
import {colors} from '../theme';

export default function ActionButton({title, onPress, secondary=false, disabled=false}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hasTVPreferredFocus
      style={({focused}) => [
        styles.button,
        secondary && styles.secondary,
        disabled && styles.disabled,
        focused && styles.focused,
      ]}>
      <Text style={[styles.text, secondary && styles.secondaryText]}>{title}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: {backgroundColor: colors.red, borderRadius: 10, paddingHorizontal: 24, paddingVertical: 15, minWidth: 180, alignItems: 'center', marginRight: 12, marginTop: 8},
  secondary: {backgroundColor: colors.panel2, borderWidth: 1, borderColor: colors.border},
  disabled: {opacity: 0.45},
  focused: {borderWidth: 3, borderColor: '#FFFFFF', transform: [{scale: 1.04}]},
  text: {color: '#FFFFFF', fontWeight: '800', fontSize: 15},
  secondaryText: {color: colors.text},
});
