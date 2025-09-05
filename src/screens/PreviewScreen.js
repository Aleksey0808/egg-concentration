import React, { useEffect, useState, useRef } from 'react';
import {
  Text,
  StyleSheet,
  StatusBar, 
  View,
  Platform,
  KeyboardAvoidingView,
  ImageBackground,
  Image,
  Linking,
  ActivityIndicator
} from 'react-native';
import * as Updates from "expo-updates";
import axios from 'axios';
import {WebView} from 'react-native-webview';
import appsFlyer from "react-native-appsflyer";
import {OneSignal} from "react-native-onesignal";
import * as ScreenOrientation from "expo-screen-orientation";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PlayInstallReferrer } from 'react-native-play-install-referrer';
import { SafeAreaView } from 'react-native-safe-area-context';
import analytics from '@react-native-firebase/analytics';

const PreviewScreen = ({ navigation }) => {

const getDeepLinkPath = async () => {
  const handleDeepLink = ({ url }) => {
    if (!url) return null;
    return url.replace(/.*?:\/\//g, '');
  };

  try {
    const initialUrl = await Linking.getInitialURL();
    let path = initialUrl ? handleDeepLink({ url: initialUrl }) : null;

    const subscription = Linking.addEventListener('url', ({ url }) => {
      const newPath = handleDeepLink({ url });
      if (newPath) path = newPath; 
    });

    return { path, cleanup: () => subscription.remove() };
  } catch (error) {
    console.error('Error processing deeplink:', error);
    return { path: null, cleanup: () => {} };
  }
};

    const navigateToWelcome = () => {
      navigation.replace('Home');
    };

  const [urlStatus, setUrlStatus] = useState(false);
  const [urlString, setUrlString] = useState("");

  async function updatestart() {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  }

  const fetchInstanceId = async () => {
    try {
      const id = await analytics().getAppInstanceId();
      const analytic = await analytics();
      const appId = analytic._app._options.appId;
      // console.log('App Instance ID:', id);
      // console.log('Firebase App ID:', appId);
      return { id, appId };
    } catch (error) {
      console.error('Failed to get AppInstanceId:', error);
      return null;
    }
  };

  const getAppsUID = () => {
    return new Promise((resolve, reject) => {
        appsFlyer.getAppsFlyerUID((err, appsUID) => {
            if (err) {
                reject(err);
            } else {
                resolve(appsUID);
            }
        });
    });
  };

  const checkAsyncStorage = async () => {
    try {
        const checkAnswer = await AsyncStorage.getItem('answer');
        if (checkAnswer) {
            setUrlString(checkAnswer);
            setUrlStatus(true);
        } else {
          checkDeepLink();
        }
    } catch (error) {
        checkDeepLink();
    }
}

const checkStatus = async (param) => {
    try {
        const response = await axios.get(param);
        setUrlString(param);
        setUrlStatus(true);
        await AsyncStorage.setItem('answer', param);
        console.log('URL status:', response.status);
    } catch (error) {
        await AsyncStorage.removeItem('answer');
        if (error.response) {
            console.log('URL status:', error.response.status);
        }
        navigateToWelcome();
        return;
    }
};

const withTimeout = (promise, timeout = 8000) => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('Timeout: Operation did not complete in time.'));
    }, timeout);

    promise
      .then((result) => {
        clearTimeout(timer);
        resolve(result);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
};

const awaitConversionData = async () => {
  return withTimeout(
    new Promise((resolve, reject) => {
      appsFlyer.onInstallConversionData(
        (conversion_data) => {
          resolve(conversion_data?.data || conversion_data);
        },
        (error) => {
          reject(error || new Error('AppsFlyer conversion data error.'));
        }
      );
    }),
    8000
  ).catch((err) => {
    console.warn("Conversion data failed:", err.message);
    return {appsFlyerData: 'Conversion data failed'};
  });
};

const assetaceReferrer = () => {
  return withTimeout(
    new Promise((resolve, reject) => {
      PlayInstallReferrer.getInstallReferrerInfo((installReferrerInfo, error) => {
        if (!error && installReferrerInfo) {
          resolve(installReferrerInfo);
        } else {
          reject(new Error("Install referrer info error."));
        }
      });
    }),
    8000
  ).catch((err) => {
    console.warn("Referrer info failed:", err.message);
    return {installReferrerInfo: 'No data'};
  });
};

async function fetchData(data) {
  try {
    const appHead = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    const techLink = 'https://immedbtcnow.digital/eggconcentration-tech';
   
  const result = await axios.post(techLink, data, {
    headers: appHead,
  });
    return result.data.status;
  } catch (error) {
    console.log("Error during fetchData:", error);
  }
};

const checkDeepLink = async () => {
  const { path: deepLinkPath, cleanup } = await getDeepLinkPath();
  const appInstanceId = await fetchInstanceId();
  const appuid = await getAppsUID();
  let storedExternalId = await AsyncStorage.getItem('external_id');
  let appsFlyerData = await awaitConversionData();
  let sourceData = {
    app_id: "com.eggconcentrationn",
    // deeplinkhost: deepLinkPath,
    deeplinkshema: 'eggconcentration',
    app_instance_id: `${appInstanceId.id}`,
    firebase_app_id: `${appInstanceId.appId}`,
    api_secret: 'XIkiUMoqRz6p7dn1uWQZJA',
    associatedDomains: 'eggconcentration.onelink.me',
    appsflyer_id: `${appuid}`,
    package_id: "com.eggconcentrationn",
    dev_key: "WBGYWh54fimJ5vxf8prB4n",
    onesignal_app_id: "5c05993e-a3f9-49d6-a75f-69c2aeb34d9c",
    onesignal_external_id: `${storedExternalId}`,
    app_name: "eggconcentration"
  };

  const fullData = { ...sourceData, ...appsFlyerData };
  console.log('fullData', fullData)

  if (Platform.OS === 'ios') {
    fullData.platform = 'ios';
    fullData.app_id = "";
    fullData.package_id = "com.eggconcentrationn";
    fullData.dev_key = 'WBGYWh54fimJ5vxf8prB4n';
    fullData.onesignal_app_id = "5c05993e-a3f9-49d6-a75f-69c2aeb34d9c";
    let deepLinkData = {};
    appsFlyer.onDeepLink((res) => {
      deepLinkData.deepLinkStatus = res.deepLinkStatus;
      deepLinkData.deepLinkStatusFull = res.status;
      deepLinkData = { ...deepLinkData, ...res.data };
    });
    const iosData = { ...fullData, ...deepLinkData }; 
    const result = await fetchData(iosData);
    checkStatus(result);
  } else if (Platform.OS === 'android') {
    fullData.platform = 'android';
    fullData.app_id = "com.eggconcentrationn";
    fullData.package_id = "com.eggconcentrationn";
    fullData.dev_key = 'WBGYWh54fimJ5vxf8prB4n';
    fullData.onesignal_app_id = "5c05993e-a3f9-49d6-a75f-69c2aeb34d9c";
    const assetaceIInfo = await assetaceReferrer();
    const androidData = { ...fullData, ...assetaceIInfo };
    const result = await fetchData(androidData);
    checkStatus(result);
  } else {
    console.log('Platform not recognized');
    return;
  }
}

const initializeExternalId = async () => {
  try {
  let storedExternalId = await AsyncStorage.getItem('external_id');
  if (!storedExternalId) {
      storedExternalId = Date.now().toString();
      OneSignal.login(storedExternalId);
      await AsyncStorage.setItem('external_id', storedExternalId);
  } 
  } catch (error) {
    console.error('Error generating or retrieving external_id:', error);
  }
};

const initParams = () => {
  const options = {
    isDebug: false,
    devKey: "WBGYWh54fimJ5vxf8prB4n",
    onInstallConversionDataListener: true,
    onDeepLinkListener: true,
    timeToWaitForATTUserAuthorization: 10,
    appId: "",
  };
  if (Platform.OS === 'ios') {
    options.devKey = 'WBGYWh54fimJ5vxf8prB4n';
    options.appId = '';
  } else if (Platform.OS === 'android') {
    options.devKey = 'WBGYWh54fimJ5vxf8prB4n';
  } 
  return options
}

    useEffect(() => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.DEFAULT);
      const updateOptions = initParams();
      updatestart();
     
      OneSignal.initialize("5c05993e-a3f9-49d6-a75f-69c2aeb34d9c");
      OneSignal.Notifications.requestPermission(true);
      initializeExternalId();
      
      checkAsyncStorage();

      appsFlyer.initSdk(updateOptions);
    }, [])

    return (
      <SafeAreaView style={styles.safeContainer}>
        <KeyboardAvoidingView
          style={styles.keyboardContainer}
          behavior={'padding'}
          keyboardVerticalOffset={0} 
        >
          <StatusBar
            hidden={true}
            backgroundColor="#000"
            barStyle="light-content"
          />
            {urlStatus ? (
              <WebView
                source={{ uri: urlString }}
                style={styles.webView}
              />
            ) : (
          <ImageBackground
                  source={require('../../assets/loading/loading.png')}
                  style={styles.backgroundImg}
                >
                  <View style={styles.progressContainer}>
                    <ActivityIndicator size="60" color="#F52D22" marginTop= '40' />
                  </View>
              </ImageBackground>
            )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  };
  
  export default PreviewScreen;
  
  const styles = StyleSheet.create({
    safeContainer: {
      flex: 1,
      backgroundColor: '#000',
    },
    keyboardContainer: {
      flex: 1,
    },
    webView: {
      flex: 1,
    },
  backgroundImg: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 80, 
    marginRight: 20,
  },
  });
