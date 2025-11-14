// components/ProfileMenuItem.tsx
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SIZES, COLORS } from '../constants/theme';

interface ProfileMenuItemProps {
  iconName: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress: () => void;
  isLast?: boolean;
}

export default function ProfileMenuItem({ iconName, title, onPress, isLast }: ProfileMenuItemProps) {
  return (
    <Pressable 
      style={[
        styles.container, 
        isLast ? null : styles.borderBottom
      ]} 
      onPress={onPress}
    >
      <View style={styles.leftContent}>
        <Ionicons name={iconName} size={22} color={COLORS.secondary} style={styles.icon} />
        <Text style={styles.title}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={22} color={COLORS.secondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SIZES.medium,
    paddingHorizontal: SIZES.padding,
    backgroundColor: COLORS.white,
  },
  borderBottom: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.lightGray,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: SIZES.medium,
  },
  title: {
    fontSize: SIZES.large,
    color: COLORS.primary,
  },
});