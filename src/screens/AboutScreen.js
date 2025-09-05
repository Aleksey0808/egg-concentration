import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();

  return (
      <ImageBackground
          source={require('../../assets/background.png')}
          style={styles.backgroundImg}
        >
      <SafeAreaView style={styles.container}>
        {/* <View style={styles.imageContainer}> */}
          <Image source={require('../../assets/welcome/title.png')} style={styles.bgImg} />
          <Image source={require('../../assets/welcome/image.png')} style={styles.stepImage} />
          <Image source={require('../../assets/welcome/text.png')} style={styles.bgImg} />
        {/* </View> */}
       
        {/* <View style={styles.wrapperText}>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>{stepsData[step].text}</Text> 
        </View> */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.nextButton} onPress={() => {
             navigation.navigate('Home')
          }}>
              <Image source={require('../../assets/welcome/go.png')} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
      </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    // justifyContent: 'flex-end',
  },
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 20,
  },
  title: {
    resizeMode: 'contain',
    marginTop: 100,
    marginBottom: 40,
  },
  text: { 
    fontSize: 32, 
    color: '#fff', 
    textAlign: 'center', 
    marginBottom: 20,
  },
  imageContainer: {
    // flex: 1,
    // position: 'absolute',
    // top: 120,
    alignItems: 'center',
    justifyContent: 'center'
  },
  stepImage: {
    resizeMode: 'contain',
  },
  bgImg: {
    // position: 'absolute',
  },
  wrapperText: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
    // marginBottom: 40,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
    marginBottom: 60,
  },
  nextButton: {
  
  },
});

export default WelcomeScreen;