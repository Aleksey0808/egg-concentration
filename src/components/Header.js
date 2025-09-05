import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';

const Header = ({ show, title, coin, navigation }) => {
    const fonts = useFont();

  return (
    <View style={[styles.container, {justifyContent: show ? 'space-between' : 'center'}]}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Image source={require('../../assets/header/back.png')} style={styles.backImage} />
      </TouchableOpacity>
      <View style={styles.containerTitle}>
        <Text style={[styles.title, { fontFamily: fonts?.bold }]}>{title}</Text>
      </View>
      {show &&
      <View style={styles.wrapperCoin}>
        <Image source={require('../../assets/header/coins.png')} />
        <Text style={styles.textCoin}>{coin}</Text>
      </View>
       }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginTop: 80,
    zIndex: 999,
  },
  backButton: {
    position: 'absolute',
    left: 10,
    padding: 5,
  },
  backImage: {
    resizeMode: 'contain',
  },
  containerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  title: {
    fontSize: 25,
    fontWeight: 700,
    color: '#fff',
  },
  wrapperCoin: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCoin: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    position: 'absolute',
    marginLeft: 20,
  },
});

export default Header;
