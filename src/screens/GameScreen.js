import React, { useEffect, useState } from 'react';
import { useIsFocused } from '@react-navigation/native';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEggFocus } from '../context/EggFocusContext';
import { backgroundImage } from '../helpers/backgroundImage';
import { egg, goldEgg, fire } from '../helpers/gameLogo';
import * as Progress from 'react-native-progress';
import Header from '../components/Header';
import ResultModal from '../components/ResultModal';

const { width } = Dimensions.get('window');

const GameScreen = ({ navigation, route }) => {
  const { coins, logo, background, timer, isTimerRunning, handleInterrupt, startTimer, selectedTime, gameResult, setGameResult } = useEggFocus();
  const { selectedTime: navSelectedTime } = route.params;
  const [modalVisible, setModalVisible] = useState(false);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused && !isTimerRunning && !gameResult) {
      startTimer(navSelectedTime || selectedTime);
    }
  }, [isFocused, isTimerRunning, navSelectedTime, selectedTime, startTimer, gameResult]);
  
  useEffect(() => {
    if (gameResult === 'won') {
      navigation.navigate('Result', { logo, won: true, navSelectedTime });
    } else if (gameResult === 'lost') {
      navigation.navigate('Result', { logo, won: false });
    }
  }, [gameResult, logo, navigation]);

  let logoMap;
  if (logo === '../../assets/shop/logo2.png') {
    logoMap = goldEgg;
  } else if (logo === '../../assets/shop/logo3.png') {
    logoMap = fire;
  } else {
    logoMap = egg;
  }

  const totalTime = selectedTime * 60;
  const progress = timer / totalTime;
  let logoImage;
  if (progress > 0.7) {
    logoImage = logoMap.img1;
  } else if (progress > 0.5) {
    logoImage = logoMap.img2;
  } else if (progress > 0.3) {
    logoImage = logoMap.img3;
  } else {
    logoImage = logoMap.img4;
  }

  const handleGiveUp = () => {
    handleInterrupt();
    setGameResult('lost');
  };

  return (
    <ImageBackground
      source={backgroundImage[background] || require('../../assets/main.png')}
      style={styles.background}
      resizeMode="cover"
    >
        <Header show={true} navigation={navigation} title={''} coin={coins} />
      <SafeAreaView style={styles.container}>
        <Image source={logoImage} style={styles.logo} resizeMode="contain" />
        <Progress.Bar
          progress={progress}
          width={width - 40}
          height={12}
          color="#00FBFF"
          unfilledColor="#fff"
          borderWidth={0}
          borderRadius={12}
          style={styles.progressBar}
        />
        <Text style={styles.timerText}>
          {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
        </Text>
        <TouchableOpacity style={styles.giveUpButton} onPress={() => setModalVisible(true)}>
          <Text style={styles.giveUpButtonText}>GIVE UP</Text>
        </TouchableOpacity>
      </SafeAreaView>
      <ResultModal 
        onClose={() => setModalVisible(false)}
        onConfirm={handleGiveUp}
        visible={modalVisible}
      />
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
    justifyContent: 'space-between',
  },
  logo: {

    marginTop: 20,
  },
  progressBar: {
    marginVertical: 20,
  },
  timerText: {
    fontSize: 82,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  giveUpButton: {
    backgroundColor: '#F52D22',
    paddingVertical: 15,
    paddingHorizontal: 80,
    borderRadius: 100,
    marginBottom: 20,
    marginBottom: 80,
  },
  giveUpButtonText: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default GameScreen;