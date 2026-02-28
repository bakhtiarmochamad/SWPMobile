import React, { useState, useEffect } from 'react';
import {
    ScrollView,
    Text,
    Image,
    View,
    TextInput,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { Modal } from 'react-native-paper';
import styles from '../../../style/styles';
import colors from '../../../style/colors';
function ModalAddLeave({ visible,handleCancelAddLeave}) {
    return (
        <Modal style={{ margin: 0 }} visible={visible} animationType='fade'>
                    <View style={{ marginHorizontal: 20, paddingBottom: 10,marginBottom:20 }}>
                        <ScrollView style={{ height: '85%' }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, paddingTop: 20 }}>
                                <Text style={styles.titleModal}>Ajukan Cuti</Text>
                                <TouchableOpacity onPress={() => handleCancelAddLeave()}>
                                    <Image source={require('../../../assets/icons/close-fill.png')} style={{ width: 24, height: 24 }} />
                                </TouchableOpacity>
        
                            </View>
                        </ScrollView>
                    </View>
                </Modal>
    );
}

export default ModalAddLeave;