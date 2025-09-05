import React from 'react';
import { View, Text, TouchableOpacity, Image, Modal, StyleSheet, onConfirm } from 'react-native';

const ResultModal = ({ visible, onClose, navigation, onConfirm }) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
         
          <View style={{ justifyContent: 'center', alignItems: 'center', }}>
          <TouchableOpacity style={styles.close} onPress={() => onClose()}>
            <Image source={require('../../assets/modal/close.png')}  />
          </TouchableOpacity>
          <Image source={require('../../assets/modal/bg1.png')} style={styles.modalBg} />
          <Image source={require('../../assets/modal/bg2.png')} style={styles.modalImage} />
              <Text style={styles.text}>Are you sure you want to break the egg?</Text>
            <TouchableOpacity 
            style={styles.button} 
            onPress={() => {
              onConfirm();     
            }}
            >
              <Image source={require('../../assets/modal/confirm.png')} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  modalView: {
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBg: {
    position: 'absolute'
  },
  modalImage: {
    position: 'absolute'
  },
  close: {
    position: 'absolute',
    top: -70,
    right: -40,
    zIndex: 999,
  },
  text: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    width: 200,
    marginBottom: 20,
  },
  textButton: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
  },
  button: {
   
  }
});

export default ResultModal;