// components/ProductDetailModal.tsx
import React from 'react';
import { Modal, View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SIZES, COLORS } from '../constants/theme'; // Pastikan COLORS sudah memiliki 'black'

// Definisikan tipe untuk produk
type Product = typeof import('../data/products').products[0];

interface ProductDetailModalProps {
  isVisible: boolean;
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductDetailModal({ isVisible, product, onClose, onAddToCart }: ProductDetailModalProps) {
  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCart(product);
    onClose(); // Tutup modal setelah menambahkan ke keranjang
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close-circle" size={30} color={COLORS.darkGray} />
          </TouchableOpacity>

          <Image 
            source={{ uri: `https://via.placeholder.com/300x200?text=${product.name}` }} // Ganti dengan logika gambar Anda
            style={styles.productImage} 
          />
          
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productPrice}>${product.price.toFixed(2)}</Text>
          <Text style={styles.productDescription}>{product.description}</Text>

          <TouchableOpacity 
            style={styles.addToCartButton} 
            onPress={handleAddToCart}
          >
            <Ionicons name="cart-outline" size={20} color={COLORS.white} style={{ marginRight: 5 }} />
            <Text style={styles.addToCartText}>Tambahkan ke Keranjang</Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    width: '90%',
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
  },
  productImage: {
    width: '100%',
    height: 150,
    borderRadius: SIZES.radius / 2,
    marginBottom: SIZES.base,
  },
  productName: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.black,
    marginTop: SIZES.base,
  },
  productPrice: {
    fontSize: SIZES.large,
    color: COLORS.primary, // Gunakan warna Pink Terang Anda
    marginBottom: SIZES.font,
    fontWeight: '600',
  },
  productDescription: {
    fontSize: SIZES.medium,
    textAlign: 'center',
    color: COLORS.darkGray,
    marginBottom: SIZES.padding,
  },
  addToCartButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.accent, // Gunakan warna Teal Anda
    borderRadius: SIZES.radius,
    paddingVertical: 12,
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  addToCartText: {
    color: COLORS.white,
    fontSize: SIZES.large,
    fontWeight: 'bold',
  },
});