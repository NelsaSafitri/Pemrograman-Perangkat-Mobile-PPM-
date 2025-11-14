// components/PetCard.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, Pressable, ImageSourcePropType } from 'react-native';
import { SIZES, COLORS, STYLES } from '../constants/theme';

interface PetCardProps {
  name: string;
  image: ImageSourcePropType;
  onPress?: () => void;
}

export default function PetCard({ name, image, onPress }: PetCardProps) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <Image source={image} style={styles.image} />
      <Text style={styles.name}>{name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.medium,
    width: 100,
    height: 120,
    marginRight: SIZES.medium,
    ...STYLES.shadow,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: SIZES.base,
  },
  name: {
    fontSize: SIZES.font,
    fontWeight: '600',
    color: COLORS.primary,
  },
});