import React from 'react';
import {
    Text,
    Image,
    View,
    FlatList,
    TouchableOpacity,
} from 'react-native';
import styles from '../../../../style/styles';
import colors from '../../../../style/colors';
import { CheckboxCircleFill } from '../../CustomIcon';

function OtpNotif({ onClickBackLogin }) {

    return (
        <View style={{ flex: 1, backgroundColor: 'white', justifyContent: 'center', paddingHorizontal: 20 }}>
            <View style={{ flexDirection: 'column', gap: 20, alignItems: 'center' }}>
                <CheckboxCircleFill />
                <View style={{ flexDirection: 'column', gap: 2, alignItems: 'center' }}>
                    <Text style={styles.heading4}>Kata Sandi</Text>
                    <Text style={styles.heading4}>Berhasil Diperbarui</Text>
                </View>
                <TouchableOpacity onPress={() => onClickBackLogin()} activeOpacity={0.6} style={[styles.buttonNormal, { backgroundColor: colors.dark_night }]}>
                    <Text style={styles.textButton2}>
                        Kembali Ke Login
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default OtpNotif;