import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState } from 'react-native';

const EggFocusContext = createContext();

export const EggFocusProvider = ({ children }) => {
  const [coins, setCoins] = useState(0);
  const [timer, setTimer] = useState(5 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [background, setBackground] = useState('main');
  const [logo, setLogo] = useState('../../assets/bg/logo1.png');
  const [selectBg, setSelectBg] = useState([{ path: 'main', name: 'Default' }]);
  const [selectLogo, setSelectLogo] = useState([{ path: '../../assets/bg/logo1.png', name: 'Egg' }]);
  const [selectedTime, setSelectedTime] = useState(5);
  const [gameResult, setGameResult] = useState(null); 

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedCoins = await AsyncStorage.getItem('eggFocusCoins');
        const savedBackground = await AsyncStorage.getItem('eggFocusBackground');
        const savedLogo = await AsyncStorage.getItem('eggFocusLogo');
        const savedSelectBg = await AsyncStorage.getItem('eggFocusSelectBg');
        const savedSelectLogo = await AsyncStorage.getItem('eggFocusSelectLogo');
        const savedSelectedTime = await AsyncStorage.getItem('eggFocusSelectedTime');
        if (savedCoins !== null) setCoins(parseInt(savedCoins, 10));
        if (savedBackground !== null) setBackground(savedBackground);
        if (savedLogo !== null) setLogo(savedLogo);
        if (savedSelectBg !== null) setSelectBg(JSON.parse(savedSelectBg));
        if (savedSelectLogo !== null) setSelectLogo(JSON.parse(savedSelectLogo));
        if (savedSelectedTime !== null) setSelectedTime(parseInt(savedSelectedTime, 10));
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('eggFocusCoins', coins.toString());
        await AsyncStorage.setItem('eggFocusBackground', background);
        await AsyncStorage.setItem('eggFocusLogo', logo);
        await AsyncStorage.setItem('eggFocusSelectBg', JSON.stringify(selectBg));
        await AsyncStorage.setItem('eggFocusSelectLogo', JSON.stringify(selectLogo));
        await AsyncStorage.setItem('eggFocusSelectedTime', selectedTime.toString());
      } catch (error) {
        console.error('Error saving data:', error);
      }
    };
    saveData();
  }, [coins, background, logo, selectBg, selectLogo, selectedTime]);

  useEffect(() => {
    if (!isTimerRunning || gameResult !== null) return;
  
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsTimerRunning(false);
          setGameResult('won');
          setCoins((c) => c + selectedTime); 
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  
    return () => clearInterval(interval);
  }, [isTimerRunning, gameResult]);
  

  const handleInterrupt = () => {
    if (isTimerRunning) {
      setIsTimerRunning(false);
      setGameResult('lost');
      setTimer(0); 
    }
  };  

  useEffect(() => {
    const handleAppStateChange = (nextAppState) => {
      if (nextAppState === 'background' || nextAppState === 'inactive') {
        handleInterrupt();
      }
    };
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription.remove();
  }, [isTimerRunning]);

  const startTimer = (minutes = selectedTime) => {
    setSelectedTime(minutes);
    setTimer(minutes * 60);
    setIsTimerRunning(true);
    setGameResult(null);
  };

  const buyBackground = (backgroundItem) => {
    if (coins < backgroundItem.price) return false;
    setCoins((prev) => prev - backgroundItem.price);
    setSelectBg((prev) => {
      if (!prev.some((item) => item.path === backgroundItem.path)) {
        return [...prev, { path: backgroundItem.path, name: backgroundItem.name }];
      }
      return prev;
    });
    return true;
  };

  const buyLogo = (logoItem) => {
    if (coins < logoItem.price) return false;
    setCoins((prev) => prev - logoItem.price);
    setSelectLogo((prev) => {
      if (!prev.some((item) => item.path === logoItem.path)) {
        return [...prev, { path: logoItem.path, name: logoItem.name }];
      }
      return prev;
    });
    return true;
  };

  return (
    <EggFocusContext.Provider
      value={{
        coins,
        setCoins,
        timer,
        setTimer,
        isTimerRunning,
        background,
        setBackground,
        logo,
        setLogo,
        selectBg,
        selectLogo,
        startTimer,
        handleInterrupt,
        buyBackground,
        buyLogo,
        selectedTime,
        setSelectedTime,
        gameResult,
        setGameResult,
        setIsTimerRunning
      }}
    >
      {children}
    </EggFocusContext.Provider>
  );
};

export const useEggFocus = () => {
  const context = useContext(EggFocusContext);
  if (!context) {
    throw new Error('useEggFocus must be used within an EggFocusProvider');
  }
  return context;
};