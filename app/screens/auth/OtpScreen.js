import React, { useState } from 'react';
import OtpSectionOne from '../../components/screens/otp/OtpSectionOne';
import axios from 'axios';
import Endpoint from '../../config/Endpoint';
import { getToken } from '../../config/Storage';
import Toast from 'react-native-toast-message';
function OtpScreen({ route, navigation }) {
    const { email } = route.params;
    const [loading, setLoading] = useState(false)
    const [otpCode, setOTPCode] = useState("");
    const [isPinReady, setIsPinReady] = useState(false);
    const maximumCodeLength = 4;

    const onClickBack = () => {
        navigation.goBack()
    }

    const validateOtp = () => {
        setLoading(true)
        axios.get(Endpoint.validate_otp, { headers: { Authorization: getToken() },params:{
            email:email,
            token:otpCode
        } })
            .then((res) => {
                if (res.data.status == 200) {
                    Toast.show({
                        type: 'success',
                        text1: 'Validasi OTP Berhasil',
                    });
                    navigation.navigate('ChangePassword', {
                        email: route.params.email,
                        token: otpCode
                    })
                } else {
                    Toast.show({
                        type: 'error',
                        text1: 'Validasi OTP Gagal, Cek Kembali',
                    });
                }
                setLoading(false)

            }).catch((err) => {
                if (err.response.status == 401) {
                    // logout()
                }
                Toast.show({
                    type: 'error',
                    text1: 'Validasi OTP Gagal,Cek Kembali',
                });
                setLoading(false)
            });
    }
    return (
        <>
            <OtpSectionOne requestOtp={validateOtp} email={email} otpCode={otpCode} setOTPCode={setOTPCode} maximumCodeLength={maximumCodeLength} isPinReady={isPinReady} setIsPinReady={setIsPinReady} onClickBack={onClickBack} loading={loading} />
        </>
    );
}

export default OtpScreen;