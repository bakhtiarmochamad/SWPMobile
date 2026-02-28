import React, { useState, useEffect } from 'react';
import {
    TextInput,
    Text,
    Image,
    View,
    TouchableOpacity,
    ActivityIndicator,
} from 'react-native';
import styles from '../../../style/styles';
import Endpoint from '../../config/Endpoint';
import { getToken } from '../../config/Storage';
import axios from 'axios';
import Toast from 'react-native-toast-message';

function ForgotPassword({ navigation }) {
    const [loading, setLoading] = useState(false)
    const [focus, setFocus] = useState({
        email: false,
    })
    const [email, setEmail] = useState(null)
    const [buttonActive, setButtonActive] = useState(false)
    const forgotPasswordAction = () => {
        const body = {
            email: email,
        };
        setLoading(true)
        axios.post(Endpoint.request_otp, body,
            {
                headers: {
                    "Authorization": getToken(),
                },
            }).then(res => {
                if (res.status == 200) {
                    Toast.show({
                        type: 'success',
                        text1: res.data.data.message,
                    });
                    navigation.navigate('Otp', {
                        email: email
                    })
                }
                setLoading(false)

            }).catch(error => {
                Toast.show({
                    type: 'error',
                    text1: 'Request OTP Gagal! Cek kembali data anda',
                });
                setLoading(false)
            });

    }



    useEffect(() => {
        if (email) {
            if (validateEmail(email)) {
                setButtonActive(true)
            } else {
                setButtonActive(false)
            }
        }
    }, [email]);

    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
    };

    return (
        <View style={{ flex: 1, backgroundColor: 'white', paddingHorizontal: 20 }}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 20, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Image source={require('../../../assets/icons/arrow-left-line.png')} style={{ width: 24, height: 24 }} />
                <Text style={{ fontSize: 16, color: '#1D1D1D', fontWeight: '400', lineHeight: 20 }}>Kembali</Text>
            </TouchableOpacity>
            <View style={{ marginTop: 50 }}>
                <Text style={styles.heading4}>Lupa Kata Sandi</Text>
            </View>
            <View style={{ marginTop: 40, flexDirection: 'column', gap: 10 }}>
                <Text style={styles.subheading}>Alamat Email</Text>
                <TextInput
                    value={email}
                    onChangeText={(e) => setEmail(e)}
                    style={focus.email ? styles.textinputFocus : styles.textinput}
                    onBlur={() => setFocus({
                        ...focus,
                        email: false
                    })}
                    onFocus={() => setFocus({
                        ...focus,
                        email: true
                    })}
                    // value={username}
                    placeholder="your@mail.com"
                    placeholderTextColor={'#878A99'}
                />
            </View>
            <View style={{ marginTop: 40 }}>
                <TouchableOpacity activeOpacity={0.6} onPress={() => forgotPasswordAction()} disabled={!buttonActive} style={{ backgroundColor: buttonActive ? '#121212' : '#8F8E94', borderRadius: 100, justifyContent: 'center', alignItems: 'center', width: '100%', height: 48, paddingVertical: 12 }}>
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

export default ForgotPassword;