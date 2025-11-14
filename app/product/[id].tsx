// app/product/[id].tsx
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SIZES, COLORS } from '../../constants/theme';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();

  return (
    // GANTI DI SINI
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <View style={styles.container}>
        <Text style={styles.title}>Product Detail Page</Text>
        <Text style={styles.text}>
          Ini adalah halaman untuk produk dengan ID: {id}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SIZES.padding,
    // (backgroundColor otomatis ikut dari SafeAreaView)
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    marginBottom: SIZES.medium,
  },
  text: {
    fontSize: SIZES.large,
  },
});