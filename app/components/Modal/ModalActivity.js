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
function ModalActivity({ visible, setActivityForm, handleCancelActivity, dataDefault, setDataDefault, buttonAktivitasActive, updateActivity, deleteActivity, addDataActivity, loadingActivity,loadingDeleteActivity }) {

    const deleteConfirmation = () => {
        Alert.alert(
            '',
            'Are you sure you want to delete this Activity?',
            [
                { text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel' },
                { text: 'OK', onPress: () => deleteActivity() },
            ],
            { cancelable: false }
        )
    }
    return (
        <Modal visible={visible} contentContainerStyle={styles.containerModalActivity}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
                <Text></Text>
                <Text style={styles.titleModal}>{dataDefault ? 'Update' : 'Tambah'} Aktivitas</Text>
                <TouchableOpacity onPress={handleCancelActivity}>
                    <Image source={require('../../../assets/icons/close-fill.png')} style={{ width: 24, height: 24 }} />
                </TouchableOpacity>

            </View>
            <View style={{ flexDirection: 'row', gap: 4, marginBottom: 10 }}>
                <Text style={[styles.labelModal, { color: 'black' }]}>Aktivitas</Text>
                <Text style={[styles.labelModal, { color: colors.red_blood }]}>*</Text>
            </View>
            <TextInput defaultValue={dataDefault ? dataDefault.name : null} style={styles.textInputActivity} onChangeText={(e) => dataDefault ? setDataDefault({ ...dataDefault, name: e }) : setActivityForm(e)} />
            <TouchableOpacity onPress={() => dataDefault ? updateActivity(dataDefault.id) : addDataActivity()} disabled={!buttonAktivitasActive} activeOpacity={0.6} style={[styles.buttonModalActivity, { marginTop: 20, backgroundColor: buttonAktivitasActive ? '#1D1D1D' : '#8F8E94' }]}>
                {
                    loadingActivity ?
                        <ActivityIndicator />
                        :
                        <Text style={{ color: 'white', fontSize: 14, lineHeight: 24, fontWeight: '700' }}>{dataDefault ? 'Update' : 'Tambah'}</Text>
                }
            </TouchableOpacity>
            {
                dataDefault &&
                <TouchableOpacity onPress={() => deleteConfirmation()} activeOpacity={0.6} style={[styles.buttonModalActivity, { marginTop: 20, backgroundColor: colors.red_blood }]}>
                    {
                        loadingDeleteActivity ?
                        <ActivityIndicator/>
                        :
                        <Text style={{ color: 'white', fontSize: 14, lineHeight: 24, fontWeight: '700' }}>Hapus</Text>
                    }
                </TouchableOpacity>
            }
        </Modal>
    );
}

export default ModalActivity;