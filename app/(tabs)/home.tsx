// app/(tabs)/home.tsx
import { 
  View, 
  Text, 
  StyleSheet, 
  Pressable, 
  ScrollView, 
  SafeAreaView, 
  FlatList 
} from 'react-native';
import { Link } from 'expo-router';
import { SIZES, COLORS, STYLES } from '../../constants/theme';
import HomeHeader from '../../components/HomeHeader';
import PetCard from '../../components/PetCard';
import ProductCard from '../../components/ProductCard';

// Pastikan Anda punya gambar-gambar ini di assets/images/
const petData = [
  { id: '1', name: 'Cats', image: require('../../assets/images/cat.jpeg') },
  { id: '2', name: 'Dogs', image: require('../../assets/images/dog.jpeg') },
];

const productData = [
  { id: '1', name: 'Premium Cat Food', price: '$25.99', image: require('../../assets/images/Cute Cats.jpeg') },
  { id: '2', name: 'Squeaky Dog Toy', price: '$9.99', image: require('../../assets/images/dogFood.jpeg') },
];

export default function HomeScreen() {
  return (
    // GANTI DI SINI
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <HomeHeader />
      
      <ScrollView>
        <View style={styles.container}>
          <Text style={styles.title}>Welcome back, Nelsa!</Text>
          <Text style={styles.subtitle}>Find everything that you need for your pet</Text>

          <Text style={styles.sectionTitle}>Select your pet</Text>
          <FlatList
            data={petData}
            renderItem={({ item }) => (
              <PetCard 
                name={item.name} 
                image={item.image} 
                onPress={() => console.log(item.name)} 
              />
            )}
            keyExtractor={item => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: SIZES.base }}
          />
          
          <Text style={styles.sectionTitle}>Products</Text>
          <View style={styles.productGrid}>
            {productData.map((item) => (
              <Link key={item.id} href={`/product/${item.id}`} asChild>
                <ProductCard
                  name={item.name}
                  price={item.price}
                  image={item.image}
                />
              </Link>
            ))}
          </View>

          <Link href="/advice" asChild>
            <Pressable style={styles.adviceButton}>
              <Text style={styles.buttonText}>See Pet Care Advice</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SIZES.padding,
    paddingBottom: SIZES.padding,
  },
  title: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: SIZES.medium,
    color: COLORS.secondary,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: SIZES.large,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: SIZES.medium,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  adviceButton: {
    // Kita buat tombol ini 'white' agar menonjol dari background
    backgroundColor: COLORS.white, 
    ...STYLES.shadow, // Tambahkan sedikit shadow
    padding: SIZES.medium,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    fontSize: SIZES.medium,
    fontWeight: 'bold',
  }
});