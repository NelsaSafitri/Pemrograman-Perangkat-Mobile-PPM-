// app/(tabs)/profile.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
    Image,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    View
} from 'react-native';
import ProfileMenuItem from '../../components/ProfileMenuItem';
import { COLORS, SIZES } from '../../constants/theme';

// Pastikan Anda punya gambar ini
const PROFILE_PIC = require('../../assets/images/avatar.jpeg'); 

export default function ProfileScreen() {
  return (
    // GANTI DI SINI
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      {/* Header container harus 'white' agar rapi */}
      <View style={styles.headerContainer}>
        <Pressable onPress={() => router.push('/settings')} style={styles.settingsIcon}>
          <Ionicons name="settings-outline" size={28} color={COLORS.primary} />
        </Pressable>
      </View>

      {/* Info profil juga 'white' */}
      <View style={styles.profileInfo}>
        <Image source={PROFILE_PIC} style={styles.profileImage} />
        <Text style={styles.profileName}>Rojina Ebadisohi</Text>
      </View>

      {/* Menu tetap 'white' */}
      <View style={styles.menuContainer}>
        <ProfileMenuItem 
          iconName="create-outline" 
          title="Edit your profile" 
          onPress={() => router.push('/settings')} 
        />
        <ProfileMenuItem 
          iconName="cube-outline" 
          title="My last orders" 
          onPress={() => console.log('My last orders')} 
        />
        <ProfileMenuItem 
          iconName="heart-outline" 
          title="Favorites" 
          onPress={() => console.log('Favorites')} 
          isLast
        />
      </View>

      <View style={styles.menuContainer}>
        <ProfileMenuItem 
          iconName="help-circle-outline" 
          title="FAQ" 
          onPress={() => console.log('FAQ')} 
        />
        <ProfileMenuItem 
          iconName="chatbox-outline" 
          title="Questions" 
          onPress={() => console.log('Questions')} 
          isLast 
        />
      </View>

      <Pressable style={styles.logoutButton} onPress={() => console.log('Log out')}>
        <Text style={styles.logoutButtonText}>Log out</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    width: '100%',
    alignItems: 'flex-end',
    paddingTop: SIZES.padding / 2,
    paddingHorizontal: SIZES.padding,
    backgroundColor: COLORS.white, // Biarkan 'white'
  },
  settingsIcon: {
    padding: SIZES.base,
  },
  profileInfo: {
    alignItems: 'center',
    paddingVertical: SIZES.padding * 1.5,
    backgroundColor: COLORS.white, // Biarkan 'white'
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: SIZES.medium,
    backgroundColor: COLORS.lightGray,
  },
  profileName: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  menuContainer: {
    backgroundColor: COLORS.white, // Biarkan 'white'
    marginTop: SIZES.medium,
  },
  logoutButton: {
    marginTop: SIZES.padding,
    marginHorizontal: SIZES.padding,
    backgroundColor: COLORS.white, // Biarkan 'white'
    borderColor: COLORS.danger,
    borderWidth: 1,
    borderRadius: SIZES.radius,
    paddingVertical: SIZES.medium,
    alignItems: 'center',
  },
  logoutButtonText: {
    fontSize: SIZES.large,
    fontWeight: 'bold',
    color: COLORS.danger,
  },
});