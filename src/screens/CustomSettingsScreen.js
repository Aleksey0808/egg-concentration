import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEggFocus } from '../context/EggFocusContext';
// import { backgroundImage, smallBackgroundImage, logoImage } from '../helpers/backgroundImage';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const CustomSettings = ({ navigation, route }) => {
  const { background, logo, setBackground, setLogo, selectBg, selectLogo } = useEggFocus();
  const { selectedTime } = route.params;

  const [backgroundIndex, setBackgroundIndex] = useState(
    selectBg.findIndex((opt) => opt.path === background) || 0
  );
  const [logoIndex, setLogoIndex] = useState(
    selectLogo.findIndex((opt) => opt.path === logo) || 0
  );

  const handleBackgroundScroll = (direction) => {
    setBackgroundIndex((prev) => {
      const newIndex =
        direction === 'next'
          ? (prev + 1) % selectBg.length
          : (prev - 1 + selectBg.length) % selectBg.length;
      return newIndex;
    });
  };

  const handleLogoScroll = (direction) => {
    setLogoIndex((prev) => {
      const newIndex =
        direction === 'next'
          ? (prev + 1) % selectLogo.length
          : (prev - 1 + selectLogo.length) % selectLogo.length;
      return newIndex;
    });
  };

  const handleChooseBackground = () => {
    setBackground(selectBg[backgroundIndex].path);
  };

  const handleChooseLogo = () => {
    if (selectLogo[logoIndex]) {
      const newLogo = selectLogo[logoIndex].path;
      setLogo(newLogo);
    }
  };

  const handleConfirm = () => {
    navigation.navigate('Game', { selectedTime });
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <Header navigation={navigation} title={'CUSTOMIZE TIMER'} />
      <SafeAreaView style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Background</Text>
          <View style={styles.selectionRow}>
            <TouchableOpacity
              style={styles.arrowButton}
              onPress={() => handleBackgroundScroll('prev')}
              disabled={selectBg.length <= 1}
            >
              <Image source={require('../../assets/custom/left.png')} />
            </TouchableOpacity>
            {/* <Image
              source={
                smallBackgroundImage[selectBg[backgroundIndex]?.path] ||
                require('../../assets/bg/main.png')
              }
              style={styles.previewImage}
              resizeMode="cover"
            /> */}
            <TouchableOpacity
              style={styles.arrowButton}
              onPress={() => handleBackgroundScroll('next')}
              disabled={selectBg.length <= 1}
            >
              <Image source={require('../../assets/custom/right.png')} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.chooseButton} onPress={handleChooseBackground}>
            <Image source={require('../../assets/custom/choose.png')} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Logo</Text>
          <View style={styles.selectionRow}>
            <TouchableOpacity
              style={styles.arrowButton}
              onPress={() => handleLogoScroll('prev')}
              disabled={selectLogo.length <= 1}
            >
              <Image source={require('../../assets/custom/left.png')} />
            </TouchableOpacity>
            {/* <Image
              source={
                logoImage[selectLogo[logoIndex]?.path] ||
                require('../../assets/bg/logo1.png')
              }
              style={styles.previewImage}
              resizeMode="contain"
            /> */}
            <TouchableOpacity
              style={styles.arrowButton}
              onPress={() => handleLogoScroll('next')}
              disabled={selectLogo.length <= 1}
            >
              <Image source={require('../../assets/custom/right.png')} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.chooseButton} onPress={handleChooseLogo}>
            <Image source={require('../../assets/custom/choose.png')} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
           <Image
              source={require('../../assets/custom/comfirm.png')} 
              resizeMode="contain"
            />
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
    marginTop: -50,
  },
  section: {
    alignItems: 'center',
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  selectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    width: width - 40,
  },
  arrowButton: {
    padding: 10,
    opacity: 0.7,
  },
  previewImage: {
    width: 150,
    height: 150,
    borderRadius: 10,
  },
  chooseButton: {
    marginTop: 20,
  },
  confirmButton: {
    marginTop: 40,
  },
});

export default CustomSettings;