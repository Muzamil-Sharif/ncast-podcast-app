import { View, Text, Image, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Button from '../components/Buttons/login button';

export default function WelcomeScreen() {
  const router = useRouter();

  const handleLogin = () => {
    // Navigate to tabs/home upon login/signup for now
    router.replace('/(tabs)/home');
  };

  return (
    <ImageBackground
      source={require('../assets/images/bg image.png')}
      style={styles.container}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Image
            source={require('../assets/icons/Ncast logo.png')}
            style={styles.logoIcon}
            resizeMode="contain"
          />
        </View>

        {/* Main Image & Text */}
        <View style={styles.imageContainer}>
          <Text style={styles.backgroundText}>NCAS</Text>
          <Text style={styles.backgroundText2}>CAST</Text>
          <Image
            source={require('../assets/images/headphone-dynamic-gradient.png')}
            style={styles.mainImage}
            resizeMode="contain"
          />
        </View>

        {/* Bottom Footer Box */}
        <View style={styles.bottomBox}>
          <View style={styles.footerContent}>
            <Button
              title="Sign up with email"
              variant="filled"
              icon={require('../assets/icons/Message Icon.png')}
              onPress={handleLogin}
            />

            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or continue with</Text>
              <View style={styles.dividerLine} />
            </View>

            <Button
              title="Sign up with Google"
              variant="outline"
              icon={require('../assets/icons/Google Icon.png')}
              onPress={handleLogin}
            />

            <Button
              title="Sign up with Apple"
              variant="outline"
              icon={require('../assets/icons/Apple Icon.png')}
              onPress={handleLogin}
            />

            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity onPress={handleLogin}>
                <Text style={styles.loginLink}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 44,
  },
  logoIcon: {
    width: 175.35,
    height: 36.20,
    marginTop: 7,
    marginLeft: 5,
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginTop: 40,
    position: 'relative',
    height: 400,
  },
  backgroundText: {
    position: 'absolute',
    top: 23,
    left: 66 - 38,
    width: 462,
    height: 150,
    fontFamily: 'Public Sans',
    fontWeight: '900',
    fontSize: 128,
    lineHeight: 128,
    textAlign: 'center',
    color: '#FFFFFF80', // As per previous intermediate step or adjustment
    opacity: 0.7,
    includeFontPadding: false,
  },
  backgroundText2: {
    position: 'absolute',
    top: 143,
    right: 19,
    width: 462,
    height: 150,
    fontFamily: 'Public Sans',
    fontWeight: '900',
    fontSize: 128,
    lineHeight: 128,
    textAlign: 'center',
    color: '#FFFFFF80', // As per previous intermediate step or adjustment
    opacity: 0.7,
    includeFontPadding: false,
  },
  mainImage: {
    width: 358,
    height: 388,
    shadowColor: '#000000',
    shadowOffset: { width: -20, height: 50 },
    shadowOpacity: 0.24,
    shadowRadius: 32,
    elevation: 20,
    zIndex: 1,
    marginRight: 12,
  },
  bottomBox: {
    paddingTop: 40,
    paddingHorizontal: 24,
    paddingBottom: 40,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
    top: 483,
    width: '100%',
    height: 369,
  },
  footerContent: {
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  dividerText: {
    marginHorizontal: 16,
    color: '#9E9E9E',
    fontSize: 12,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  loginText: {
    color: '#666666',
  },
  loginLink: {
    color: '#8A2BE2',
    fontWeight: 'bold',
  },
});