import React, { useState, useEffect } from 'react';
import { useIsFocused } from '@react-navigation/native';
import { View, Text, TouchableOpacity, Image, StyleSheet, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { egg, goldEgg, fire } from '../helpers/gameLogo';
import { useEggFocus } from '../context/EggFocusContext';
import { backgroundImage } from '../helpers/backgroundImage';
import Header from '../components/Header';

const ResultScreen = ({ navigation, route }) => {
  const { logo, won, navSelectedTime } = route.params;
  const { coins, startTimer, selectedTime, background, setIsTimerRunning, setTimer, setGameResult } = useEggFocus();
  const isFocused = useIsFocused();
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    setTimer(0);
    setIsTimerRunning(false);
    setGameResult(null);
  }, []);

  let logoMap;
  if (logo === '../../assets/shop/logo2.png') {
    logoMap = require('../../assets/logos/golden_egg.png');;
  } else if (logo === '../../assets/shop/logo3.png') {
    logoMap = require('../../assets/logos/chicken.png');
  } else {
    logoMap = egg.img1;
  }

  let logoMapLose;
  if (logo === '../../assets/shop/logo2.png') {
    logoMapLose = goldEgg.img4;
  } else if (logo === '../../assets/shop/logo3.png') {
    logoMapLose = require('../../assets/logos/loseChicken.png');
  } else {
    logoMapLose = egg.img4;
  }

  const logoImage = won ? require('../../assets/result/image.png') : require('../../assets/result/egg.png');

  const resultText = won ? 'TIME’S UP!' : 'ENDING SESSION';
  const buttonText = won ? 'You hatched the egg!' : 'The egg’ll be broken...';

  const handleButtonPress = () => {
    setTimer(0);
    setIsTimerRunning(false);
    setGameResult(null);
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  const bgResult = won ? require('../../assets/background.png') : require('../../assets/bg/bgLose.png')

  return (
    <ImageBackground
      source={bgResult}
      style={styles.background}
      resizeMode="cover"
    >
      <Header show={true} navigation={navigation} title={''} coin={coins} />
    <SafeAreaView style={styles.container}>
      <Text style={styles.resultText}>{resultText}</Text>
      {!won && logo === '../../assets/shop/logo3.png' &&
        <Image source={require('../../assets/result/fire.png')} style={styles.fire} resizeMode="contain" />
      }
      {!won &&
        <Image source={require('../../assets/result/fire.png')} style={styles.fire} />
      }
      <Image source={logoImage} style={styles.logo} resizeMode="contain" />
      {won &&
      <View  style={styles.wrapper}>
        <Text style={styles.coinText}>{buttonText}</Text>
      </View>
    }
      <TouchableOpacity style={styles.button} onPress={handleButtonPress}>
        <Image source={require('../../assets/result/ok.png')} />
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
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  resultText: {
    fontSize: 45,
    color: '#fff',
    textAlign: 'center',
    marginTop: 40,
    width: 300,
    zIndex: 999,
    fontWeight: 900
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  coinText: {
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    fontWeight: 900
  },
  logo: {
    marginTop: 20,
    width: 400,
    height: 300,
  },
  fire: {
    position: 'absolute',
    top: 60,
  },
  button: {
    marginBottom: 60,
  },
});

export default ResultScreen;