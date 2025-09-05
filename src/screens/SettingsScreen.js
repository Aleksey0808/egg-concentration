import React, { useContext } from 'react';
import { View, Image, StyleSheet, ImageBackground, TouchableOpacity, Dimensions, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const SettingsScreen = ({ navigation }) => {

  const handlePolicy = () => {
    Linking.openURL('https://immedbtcnow.digital/eggconcentrationn-policy');
  };

  return (
       <ImageBackground
          source={require('../../assets/background.png')}
          style={styles.background}
          resizeMode="cover"
        >
        <Header navigation={navigation} title={'Settings'} />
      <SafeAreaView style={styles.container}>
        
          <TouchableOpacity onPress={handlePolicy} style={styles.wrapperText}>
            <Image source={require('../../assets/settings/policy.png')} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handlePolicy} style={styles.wrapperText}>
            <Image source={require('../../assets/settings/terms.png')} />
        </TouchableOpacity>
      </SafeAreaView>
      </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    gap: 20,
  },
  wrapperText: {
  
  },
});

export default SettingsScreen;