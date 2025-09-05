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
import { backgroundImage } from '../helpers/backgroundImage';
import Header from '../components/Header';

const { width } = Dimensions.get('window');

const CustomTimerScreen = ({ navigation }) => {
  const { background, setTimer } = useEggFocus();
  const [selectedTime, setSelectedTime] = useState(5);

  const timeOptions = [5, 10, 15, 20, 25, 30, 40, 60]; 

  const handleTimeSelect = (minutes) => {
    setSelectedTime(minutes);
  };

  const handleNext = () => {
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
        <Image
          source={require('../../assets/custom/watch.png')} 
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.wrapperTime}>
          <Text style={styles.selectedTime}>{selectedTime} min</Text>
        </View>
        <View style={styles.timeOptionsContainer}>
          {timeOptions.map((time, index) => (
            <TouchableOpacity
              key={time}
              style={[
                styles.timeButton,
                selectedTime === time && styles.timeButtonSelected,
                index % 4 === 3 && { marginRight: 0 }, 
              ]}
              onPress={() => handleTimeSelect(time)}
            >
              <Text
                style={[
                  styles.timeButtonText,
                  selectedTime === time && styles.timeButtonTextSelected,
                ]}
              >
                {time}
              </Text>
              <Text
                style={[
                  styles.timeButtonText,
                  selectedTime === time && styles.timeButtonTextSelected,
                ]}
              >
                min
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Image
            source={require('../../assets/custom/next.png')} 
            style={styles.nextImage}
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
    marginTop: -20,
  },
  logo: {
    marginBottom: 20,
  },
  wrapperTime: {
    borderWidth: 5,
    borderRadius: 22,
    borderColor: '#00FBFF',
    marginBottom: 30,
    paddingHorizontal: 30,
    paddingVertical: 10,
  },
  selectedTime: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#fff',
    
  },
  timeOptionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: width - 40, 
    marginBottom: 30,
  },
  timeButton: {
    backgroundColor: '#383C54',
    width: (width - 80) / 4,
    height: 80,
    borderRadius: 10,
    borderWidth: 5,
    borderColor: '#00FBFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    marginRight: 10,
  },
  timeButtonSelected: {
    backgroundColor: '#00FBFF', 
  },
  timeButtonText: {
    fontSize: 18,
    color: '#fff',
  },
  timeButtonTextSelected: {
    fontWeight: 'bold',
  },
  nextButton: {
    padding: 10,
  },
  nextImage: {
  },
});

export default CustomTimerScreen;