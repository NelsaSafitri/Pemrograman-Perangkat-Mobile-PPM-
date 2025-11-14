// app/advice.tsx
import { Ionicons } from '@expo/vector-icons'; // Untuk ikon panah kembali
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

export default function AdviceScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color="black" />
      </View>
      <Image
        source={require('../assets/images/kucing.jpg')}
        style={styles.dogImage}
        resizeMode="cover"
      />
      <Text style={styles.title}>some good advice for taking care of your pet:</Text>

      <Text style={styles.adviceHeading}>patience and understanding:</Text>
      <Text style={styles.adviceText}>understand the pets have their personalities. be patient, especially during training.</Text>

      <Text style={styles.adviceHeading}>educate yourself:</Text>
      <Text style={styles.adviceText}>learn about your pet's specific breed, behaviors, and health requirements.</Text>

      <Text style={styles.adviceHeading}>emergency preparedness:</Text>
      <Text style={styles.adviceText}>familiairaze yourself with the location of the nearest emergency veterinary clinic.</Text>

      <Text style={styles.adviceHeading}>positive reinforcement:</Text>
      <Text style={styles.adviceText}>leaen positive reinforcement techniques</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SIZES.padding,
    backgroundColor: COLORS.white,
  },
  header: {
    paddingVertical: SIZES.padding / 2,
    marginBottom: SIZES.padding,
  },
  dogImage: {
    width: '100%',
    height: 500, // Sesuaikan tinggi sesuai kebutuhan
    marginBottom: SIZES.padding * 1.5,
    backgroundColor: COLORS.lightGray, // Warna latar belakang placeholder
  },
  title: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    marginBottom: SIZES.padding * 1.5,
    color: COLORS.black,
  },
  adviceHeading: {
    fontSize: SIZES.large,
    fontWeight: 'bold',
    marginBottom: 5,
    color: COLORS.black, // Mengatur warna sesuai gambar
  },
  adviceText: {
    fontSize: SIZES.medium, // Mengurangi ukuran font agar lebih mirip
    lineHeight: 22,
    marginBottom: SIZES.padding * 1.5, // Menambah jarak antar item nasihat
    color: COLORS.gray, // Mengatur warna sesuai gambar
  },
});