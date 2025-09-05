import React, { useEffect, useState } from 'react';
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
import * as Progress from 'react-native-progress';
// import { backgroundImage } from '../helpers/backgroundImage';
import { useEggFocus, logo } from '../context/EggFocusContext';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { background, logo, coins, timer, isTimerRunning, selectedTime, } = useEggFocus();

  const progress = isTimerRunning && selectedTime > 0 ? timer / (selectedTime * 60) : 0;

  let logoMap;
  if (logo === '../../assets/shop/logo2.png') {
    logoMap = require('../../assets/logos/golden_egg.png');
  } else if (logo === '../../assets/shop/logo3.png') {
    logoMap = require('../../assets/logos/chicken.png');
  } else {
    logoMap = require('../../assets/logos/egg.png')
  }

  const handleCustomizeTimer = () => {
    if (isTimerRunning) {
      navigation.navigate('Game', { selectedTime });
    } else {
      navigation.navigate('CustomTimer');
    }
  };

  const handleStartButton = () => {
    if (isTimerRunning) {
      navigation.navigate('Game', { selectedTime });
    } else {
      navigation.navigate('Game', { selectedTime: 1 }); 
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() =>  navigation.navigate('Settings')} style={[styles.nextButton, {padding: 20}]}>
           
          </TouchableOpacity>
          <View style={styles.wrapperCoin}>
            <Image source={require('../../assets/header/coins.png')} />
            <Text style={styles.textCoin}>{coins}</Text>
          </View>
          <TouchableOpacity style={styles.nextButton} onPress={() => navigation.navigate('About')}>
            <Image source={require('../../assets/header/about.png')} />
          </TouchableOpacity>
        </View>
        <Image source={logoMap} style={styles.eggImage} />
        <View style={styles.progressContainer}>
          <Progress.Bar
            progress={progress}
            width={260}
            height={12}
            color="#A60E18"
            unfilledColor="#fff"
            borderWidth={1}
            borderColor="#FCBF37"
            borderRadius={30}
            animated={true}
          />
        </View>
        <Text style={styles.text}>Egg Focus is incubating...</Text>
        <View style={styles.wrapperButton}>
          <TouchableOpacity style={styles.button} onPress={handleCustomizeTimer}>
            <Text style={styles.textButton}>CUSTOMIZE TIMER</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => {
            navigation.navigate('Settings')
          }}>
            <Text style={styles.textButton}>SETTINGS</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.buttonStart} onPress={handleStartButton}>
          <Image source={require('../../assets/home/start.png')} />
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
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 60,
  },
  wrapperCoin: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  eggImage: {
    height: 280,
    width: 200,
  },
  textCoin: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    position: 'absolute',
    marginLeft: 20,
  },
  progressContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  text: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  wrapperButton: {
    marginTop: 20,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  button: {
    width: 260,
    paddingVertical: 10,
    borderWidth: 2,
    borderRadius: 10,
    borderColor: '#F5AE22',
  },
  textButton: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    fontWeight: '900',
  },
  buttonStart: {
    marginTop: 40,
  },
  nextButton: {
    padding: 10,
  },
});

export default HomeScreen;