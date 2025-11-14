// app/settings.tsx
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  Pressable
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SIZES, COLORS } from '../constants/theme';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Email</Text>
      <TextInput 
        style={styles.input} 
        value="rojinasbadi.re@gmail.com" 
        autoCapitalize="none"
        keyboardType="email-address"
      />
      
      <Text style={styles.label}>Password</Text>
      <View style={styles.passwordInputContainer}>
        <TextInput 
          style={styles.passwordInput} 
          secureTextEntry
          value="********" 
        />
        <Pressable onPress={() => console.log("Toggle password visibility")}>
          <Ionicons name="eye-off-outline" size={24} color={COLORS.secondary} />
        </Pressable>
      </View>

      <Text style={styles.label}>Credit cards</Text>
      {/* ... UI Kartu Kredit ... */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SIZES.padding,
    backgroundColor: COLORS.white,
  },
  label: {
    fontSize: SIZES.medium,
    color: COLORS.secondary,
    marginTop: 20,
    marginBottom: SIZES.base / 2,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
    fontSize: SIZES.large,
    paddingVertical: SIZES.base,
    color: COLORS.primary,
  },
  passwordInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
    paddingVertical: SIZES.base,
  },
  passwordInput: {
    flex: 1,
    fontSize: SIZES.large,
    color: COLORS.primary,
  },
});