// app/ProductScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SIZES, COLORS, STYLES } from '../../constants/theme';
import { products } from '../../data/products'; // Pastikan path ini benar
import ProductDetailModal from '../../components/ProductDetailModal'; // Pastikan path ini benar
import CheckoutModal from '../../components/CheckoutModal'; // Pastikan path ini benar

// Definisikan tipe untuk item di keranjang
type CartItem = typeof products[0] & { quantity: number };

export default function ProductScreen() {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCheckoutVisible, setIsCheckoutVisible] = useState(false);

  // --- LOGIKA KERANJANG ---
  const handleAddToCart = (product: typeof products[0]) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
    Alert.alert("Berhasil!", `${product.name} telah ditambahkan ke keranjang.`);
  };

  const totalItemsInCart = cart.reduce((sum, item) => sum + item.quantity, 0);

  // --- LOGIKA PEMBAYARAN ---
  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };
  
  const handlePayment = () => {
    // Simulasi proses pembayaran
    Alert.alert("Pembayaran Berhasil!", `Total pesanan Anda sebesar $${calculateTotal().toFixed(2)} telah dibayar.`);
    setCart([]); // Kosongkan keranjang
    setIsCheckoutVisible(false); // Tutup modal checkout
  };

  // --- Komponen Item Grid Produk ---
  const renderProductItem = ({ item }: { item: typeof products[0] }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => setSelectedProduct(item)} // Membuka pop-up saat diklik
    >
      <View style={styles.imageContainer}>
        // app/(tabs)/products.tsx (di dalam renderProductItem)

      <Image 
        // Hapus kurung kurawal ganda dan gunakan item.image langsung
      source={item.image} 
      style={styles.productImage} 
      />
      </View>
      <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => handleAddToCart(item)}
        >
          <Ionicons name="add" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    // Menggunakan STYLES.container secara langsung di sini
    <View style={STYLES.container}>
      <Text style={styles.headerTitle}>Products</Text>
      
      <FlatList
        data={products}
        renderItem={renderProductItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Pop-up Detail Produk */}
      <ProductDetailModal
        isVisible={!!selectedProduct}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Floating Tombol Keranjang */}
      {totalItemsInCart > 0 && (
        <TouchableOpacity 
          style={styles.cartButton}
          onPress={() => setIsCheckoutVisible(true)}
        >
          <Ionicons name="basket-outline" size={24} color={COLORS.white} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{totalItemsInCart}</Text>
          </View>
        </TouchableOpacity>
      )}

      {/* Modal Checkout/Payment */}
      <CheckoutModal
        isVisible={isCheckoutVisible}
        cart={cart}
        total={calculateTotal()}
        onClose={() => setIsCheckoutVisible(false)}
        onPayment={handlePayment}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  // *** BAGIAN INI SUDAH DIPERBAIKI DENGAN MENGHILANGKAN SPREAD STYLES.container ***
  headerTitle: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.black,
    paddingHorizontal: SIZES.padding,
    paddingTop: SIZES.padding,
    marginBottom: SIZES.font,
  },
  listContent: {
    paddingHorizontal: SIZES.padding,
    paddingBottom: 100, // Ruang untuk tombol keranjang mengambang
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: SIZES.font,
  },
  card: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.base,
    ...STYLES.shadow, // Asumsi STYLES.shadow hanya berisi ViewStyle, ini aman
    marginBottom: SIZES.base,
  },
  imageContainer: {
    width: '100%',
    height: 120,
    marginBottom: SIZES.base,
    overflow: 'hidden',
    borderRadius: SIZES.radius / 2,
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  productName: {
    fontSize: SIZES.medium,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: SIZES.base / 2,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontSize: SIZES.large,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  addButton: {
    backgroundColor: COLORS.accent,
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartButton: {
    position: 'absolute',
    bottom: 30,
    right: SIZES.padding,
    backgroundColor: COLORS.primary,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    ...STYLES.shadow,
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: COLORS.danger,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 2,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: SIZES.small,
    fontWeight: 'bold',
  }
});