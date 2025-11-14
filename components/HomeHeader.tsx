// components/HomeHeader.tsx
import React from 'react';
import { View, Pressable, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SIZES, COLORS } from '../constants/theme'; 

export default function HomeHeader() {
  return (
    <View style={styles.headerContainer}>
      <Pressable style={styles.menuButton} onPress={() => { /* Nanti bisa buka menu */ }}>
        <Ionicons name="options-outline" size={28} color={COLORS.primary} />
      </Pressable>
      
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={22} color={COLORS.secondary} style={styles.searchIcon} />
        <TextInput
          placeholder="Search"
          style={styles.searchInput}
          placeholderTextColor={COLORS.secondary}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.base,
    backgroundColor: COLORS.white,
  },
  menuButton: {
    padding: SIZES.base,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    borderRadius: SIZES.radius,
    paddingHorizontal: SIZES.small,
    marginLeft: SIZES.medium,
    height: 48,
  },
  searchIcon: {
    marginRight: SIZES.small,
  },
  searchInput: {
    flex: 1,
    fontSize: SIZES.medium,
    color: COLORS.primary,
  },
});