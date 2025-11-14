// app/index.tsx
import { 
  View, 
  Text, 
  StyleSheet, 
  Pressable, 
  SafeAreaView, 
  ImageBackground
} from 'react-native';
import { router } from 'expo-router';
import { COLORS, SIZES } from '../constants/theme';

// Pastikan Anda punya gambar ini di assets/images/pug-welcome.jpg
const WELCOME_IMAGE = require('../assets/images/pug-welcome.jpeg'); 

export default function WelcomeScreen() {
  return (
    <ImageBackground source={WELCOME_IMAGE} style={styles.background}>
      <SafeAreaView style={styles.container}>
        <View style={styles.overlay}>
          <Text style={styles.title}>Welcome</Text>

          <Pressable style={styles.button} onPress={() => router.push('/home')}>
            <Text style={styles.buttonText}>Get Started</Text>
          </Pressable>

          <Pressable onPress={() => router.push('/home')}>
            <Text style={styles.loginText}>Already have an account? Log in</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  overlay: {
    padding: SIZES.padding,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderTopLeftRadius: SIZES.radius * 2,
    borderTopRightRadius: SIZES.radius * 2,
  },
  title: {
    fontSize: SIZES.h1,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SIZES.medium,
  },
  button: {
    backgroundColor: COLORS.white,
    paddingVertical: SIZES.medium,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    marginBottom: SIZES.medium,
  },
  buttonText: {
    fontSize: SIZES.large,
    fontWeight: 'bold',
    color: COLORS.darkGray,
  },
  loginText: {
    fontSize: SIZES.medium,
    color: COLORS.white,
    textAlign: 'center',
  },
});