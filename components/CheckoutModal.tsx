// components/CheckoutModal.tsx
import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SIZES, COLORS } from '../constants/theme';

type CartItem = typeof import('../data/products').products[0] & { quantity: number };

interface CheckoutModalProps {
  isVisible: boolean;
  cart: CartItem[];
  total: number;
  onClose: () => void;
  onPayment: () => void;
}

export default function CheckoutModal({ isVisible, cart, total, onClose, onPayment }: CheckoutModalProps) {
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
          
          <Text style={styles.title}>Keranjang Belanja ({cart.length} Item)</Text>

          <ScrollView style={styles.cartList}>
            {cart.map(item => (
              <View key={item.id} style={styles.cartItem}>
                <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.itemDetails}>
                  {item.quantity} x ${item.price.toFixed(2)} = **${(item.quantity * item.price).toFixed(2)}**
                </Text>
              </View>
            ))}
          </ScrollView>

          <View style={styles.summary}>
            <Text style={styles.summaryText}>Subtotal:</Text>
            <Text style={styles.summaryTotal}>${total.toFixed(2)}</Text>
          </View>

          <TouchableOpacity 
            style={styles.paymentButton} 
            onPress={onPayment}
            disabled={total === 0}
          >
            <Ionicons name="card-outline" size={20} color={COLORS.white} style={{ marginRight: 10 }} />
            <Text style={styles.paymentText}>Bayar Sekarang (${total.toFixed(2)})</Text>
          </TouchableOpacity>
          
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: SIZES.radius,
    borderTopRightRadius: SIZES.radius,
    padding: SIZES.padding,
    height: '70%',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: -3 },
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
  title: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: SIZES.font,
    textAlign: 'center',
  },
  cartList: {
    flexGrow: 1,
    marginBottom: SIZES.padding,
  },
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SIZES.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  itemName: {
    fontSize: SIZES.medium,
    color: COLORS.black,
    flex: 2,
  },
  itemDetails: {
    fontSize: SIZES.medium,
    color: COLORS.darkGray,
    flex: 1,
    textAlign: 'right',
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SIZES.font,
    borderTopWidth: 2,
    borderTopColor: COLORS.lightGray,
    marginBottom: SIZES.font,
  },
  summaryText: {
    fontSize: SIZES.large,
    fontWeight: '600',
    color: COLORS.black,
  },
  summaryTotal: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  paymentButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary, // Warna pink Anda
    borderRadius: SIZES.radius,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  paymentText: {
    color: COLORS.white,
    fontSize: SIZES.large,
    fontWeight: 'bold',
  },
});