// components/ProductCard.tsx
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, Pressable, ImageSourcePropType } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SIZES, COLORS, STYLES } from '../constants/theme';

interface ProductCardProps {
  name: string;
  price: string;
  image: ImageSourcePropType;
}

export default function ProductCard({ name, price, image }: ProductCardProps) {
  const [isAdded, setIsAdded] = useState(false);

  const handleBuyPress = () => {
    setIsAdded(!isAdded); // Toggle status
  };

  return (
    <View style={styles.container}>
      <Image source={image} style={styles.image} resizeMode="cover" />
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={2}>{name}</Text>
        <Text style={styles.price}>{price}</Text>
      </View>
      
      <Pressable 
        style={[
          styles.buyButton,
          // Gunakan 'accent' untuk tombol beli
          { backgroundColor: isAdded ? COLORS.secondary : COLORS.accent }
        ]}
        onPress={handleBuyPress}
      >
        <Ionicons 
          name={isAdded ? "checkmark" : "add"} 
          size={24} 
          color={COLORS.white} 
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    width: '48%',
    marginBottom: SIZES.medium,
    ...STYLES.shadow,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 150,
  },
  infoContainer: {
    padding: SIZES.small,
  },
  name: {
    fontSize: SIZES.font,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: SIZES.base / 2,
  },
  price: {
    fontSize: SIZES.medium,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  buyButton: {
    position: 'absolute',
    bottom: SIZES.small,
    right: SIZES.small,
    // Pastikan warna default juga 'accent'
    backgroundColor: COLORS.accent, 
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});