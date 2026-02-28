import React, { useState, useEffect } from 'react';
import OtpNotif from '../../components/screens/otp/OtpNotif';
import OtpSectionTwo from '../../components/screens/otp/OtpSectionTwo';
import Endpoint from '../../config/Endpoint';
import axios from 'axios';
import { getToken } from '../../config/Storage';
import Toast from 'react-native-toast-message';
function ChangePassword({ route, navigation }) {
    const [loading, setLoading] = useState(false)
    const [session, setSession] = useState('change_password')
    const [password, setPassword] = useState({
        sandi_baru: null,
        konfirmasi_sandi: null
    });
    const [hidePassword, setHidePassword] = useState({
        sandi_baru: true,
        konfirmasi_sandi: true
    })
    const [focus, setFocus] = useState({
        confirm_password: false,
        password: false
    })
    const [buttonActive, setButtonActive] = useState(false)

    useEffect(() => {
        if (password.konfirmasi_sandi && password.sandi_baru && password.konfirmasi_sandi == password.sandi_baru) {
            setButtonActive(true)
        } else {
            setButtonActive(false)
        }
    }, [password]);

    const onClickBackLogin = () => {
        navigation.replace('Login')
    }

    const handleChangePassword = () => {
        
        const body = {
            email: route?.params?.email,
            token:route?.params?.token,
            password : password.sandi_baru,
            confirm_password : password.konfirmasi_sandi
        };
        console.log('body ',body)
        setLoading(true)
        axios.post(Endpoint.reset_password_otp, body,
            {
                headers: {
                    "Authorization": getToken(),
                },
            }).then(res => {
                console.log('hasilnya ',res)
                if (res.data.status == 200) {
                    Toast.show({
                        type: 'success',
                        text1: 'Change Password Berhasil',
                    });
                    setSession('notif')
                } else {
                    // console.log('isi res ',res)
                }
                setLoading(false)

            }).catch(error => {
                console.log('error change password ',error)
                Toast.show({
                    type: 'error',
                    text1: 'Change Password Gagal',
                });
                setLoading(false)
            });
    }

    return (
        <>
            {
                session == 'change_password' &&
                <OtpSectionTwo
                    focus={focus}
                    setFocus={setFocus}
                    buttonActive={buttonActive}
                    loading={loading}
                    hidePassword={hidePassword}
                    password={password}
                    setPassword={setPassword}
                    setHidePassword={setHidePassword}
                    handleChangePassword={handleChangePassword}
                />
            }
            {
                session == 'notif' &&
                <OtpNotif onClickBackLogin={onClickBackLogin} />
            }
        </>
    );
}

export default ChangePassword;