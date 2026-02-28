import React, { useEffect, useState } from 'react';
import {
    Text,
    Image,
    View,
    TouchableOpacity,
    Keyboard,
    Pressable,
    ActivityIndicator,
} from 'react-native';
import styles from '../../../../style/styles';
import colors from '../../../../style/colors';
import OTPInput from '../../OTPInput';
import Endpoint from '../../../config/Endpoint';
import axios from 'axios';
import { getToken } from '../../../config/Storage';
import Toast from 'react-native-toast-message';

function OtpSectionOne({ email, otpCode, setOTPCode, maximumCodeLength, isPinReady, setIsPinReady, onClickBack, requestOtp, loading }) {
    const [counter, setCounter] = useState(30)

    useEffect(() => {
        const timer = counter > 0 && setInterval(() => setCounter(counter - 1), 1000);
        return () => clearInterval(timer);
    }, [counter]);

    const counterAgain = () => {
        const body = {
            email: email,
        };
        axios.post(Endpoint.request_otp, body,
            {
                headers: {
                    "Authorization": getToken(),
                },
            }).then(res => {
                if (res.data.status == 200) {
                    Toast.show({
                        type: 'success',
                        text1: res.data.data,
                    });
                    setCounter(30)
                }

            }).catch(error => {
                Toast.show({
                    type: 'error',
                    text1: 'Request OTP Gagal, Cek Kembali data anda!',
                });
            });
        
    }




    return (
        <View style={{ flex: 1, backgroundColor: 'white', paddingHorizontal: 20 }}>
            <TouchableOpacity onPress={() => onClickBack()} style={{ marginTop: 20, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Image source={require('../../../../assets/icons/arrow-left-line.png')} style={{ width: 24, height: 24 }} />
                <Text style={{ fontSize: 16, color: '#1D1D1D', fontWeight: '400', lineHeight: 20 }}>Kembali</Text>
            </TouchableOpacity>
            <View style={{ marginTop: 30, flexDirection: 'column', gap: 20 }}>
                <Text style={styles.heading4}>Masukkan Kode OTP</Text>
                <View style={{ flexDirection: 'column', gap: 2 }}>
                    <Text style={[styles.textSubheadingOtp, { color: colors.text4 }]}>Kami telah mengirim kode OTP ke email</Text>
                    <Text style={[styles.textSubheadingOtp, { color: colors.black_primary }]}>{email}</Text>
                </View>
            </View>
            <Pressable style={{ marginTop: 50 }} onPress={Keyboard.dismiss}>
                <OTPInput
                    code={otpCode}
                    setCode={setOTPCode}
                    maximumLength={maximumCodeLength}
                    setIsPinReady={setIsPinReady}
                />
            </Pressable>
            <View style={{ flexDirection: 'column', gap: 40, marginTop: 50 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <View style={{width:'50%'}}>
                    {
                        counter!=0 &&
                        <Text style={{ fontSize: 14, lineHeight: 16, fontFamily: fonts.medium, color: '#747474' }}>Mohon tunggu 30 detik untuk mengirim ulang Kode</Text>
                    }
                    </View>
                    {
                        counter > 0 ?
                            <Text style={{ fontSize: 14, lineHeight: 24, fontFamily: fonts.medium, color: colors.dark_night }}>00:{counter > 9 ? counter : '0' + counter}</Text>
                            :
                            <TouchableOpacity onPress={() => counterAgain()}>
                                <Text style={{ fontSize: 14, lineHeight: 24, fontFamily: fonts.medium, color: colors.dark_night }}>Kirim lagi</Text>
                            </TouchableOpacity>

                    }
                </View>
                <TouchableOpacity onPress={() => requestOtp()} activeOpacity={0.6} disabled={!isPinReady} style={{ backgroundColor: isPinReady ? '#121212' : '#8F8E94', borderRadius: 100, justifyContent: 'center', alignItems: 'center', width: '100%', height: 48, paddingVertical: 12 }}>
                    {
                        loading ?
                            <ActivityIndicator />
                            :
                            <Text style={styles.textButton2}>
                                Selanjutnya
                            </Text>
                    }
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default OtpSectionOne;