import React, { useState, useEffect } from 'react';
import {
    ScrollView,
    Text,
    View,
    Button,
    TextInput,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import styles from '../../../style/styles';
import { getToken, removeToken } from '../../config/Storage';
import Endpoint from '../../config/Endpoint';
import axios from 'axios';
import { useForm, Controller } from 'react-hook-form';
import Header from '../../components/Header';
import colors from '../../../style/colors';
import Toast from 'react-native-toast-message';

function Setting({ navigation }) {
    const [loading, setLoading] = useState(true)
    const [dataProfile, setDataProfile] = useState({
        name: null,
        email: null,
        nip: null,
        annual_leave: null,
        joined_at: null,
        contract_until: null
    })
    const { register, setValue, handleSubmit, control, reset, formState: { errors } } = useForm();
    const onSubmit = (data) => {
        const body = {
            name: data.name,
            phone_number: data.phone,
        };
        axios.post(Endpoint.update_profile, body,
            {
                headers: {
                    "Authorization": getToken(),
                },
            }).then(res => {
                Toast.show({
                    type: 'success',
                    text1: 'Profil berhasil diupdate',
                });
                navigation.navigate({
                    name: 'Profile',
                    params: {
                        update: true
                    },
                    merge: true // merge new params with previous page params
                });

            }).catch(error => {
                Toast.show({
                    type: 'success',
                    text1: 'Profil gagal diupdate',
                });
            });

    };

    useEffect(() => {
        getProfile()
    }, []);

    const getProfile = () => {
        setLoading(true)
        axios.get(Endpoint.detail_profile, { headers: { Authorization: getToken() } })
            .then((res) => {
                if (res.data.status == 200) {
                    let dataget = res.data.data
                    setValue('name', dataget.name)
                    setValue('phone', dataget.phone_number)
                    setDataProfile({
                        ...dataProfile,
                        name: dataget.name,
                        nip: dataget.nip,
                        email: dataget.email,
                        annual_leave: dataget.employee.contract.annual_leave,
                        joined_at: dataget.employee.join_at,
                        contract_until: dataget.employee.contract.contract_end_at
                    })
                }
                setLoading(false)

            }).catch((err) => {
                console.log('error ', err)
                if (err.response.status == 401) {
                    // logout()
                }
                setLoading(false)
            });
    }

    const leftClick = () => {
        navigation.goBack()
    }

    return (
        <ScrollView style={{ flex: 1, backgroundColor: 'white',paddingTop: Platform.OS === 'ios' ? 50 : 0  }}>
            <Header leftClick={leftClick} title={'Edit Profile'} />
            <KeyboardAvoidingView behavior='padding'>
                <View style={{ paddingHorizontal: 20, paddingTop: 30, paddingBottom: 20 }}>
                    <View style={{ flexDirection: 'column', gap: 5 }}>
                        <Text style={styles.labelModal}>Email</Text>
                        <TextInput
                            editable={false}
                            defaultValue={dataProfile?.email}
                            placeholder='Input Email'
                            placeholderTextColor={colors.placeholder}
                            style={{color: colors.placeholder, height: 40, backgroundColor: 'white', borderRadius: 8, borderWidth: 1, paddingHorizontal: 10 }}

                        />
                    </View>
                    <View style={{ marginTop: 20, flexDirection: 'column', gap: 5 }}>
                        <Text style={styles.labelModal}>Name</Text>
                        <Controller
                            control={control}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    placeholderTextColor={colors.placeholder}
                                    style={{ color: colors.dark_night, height: 40, backgroundColor: 'white', borderRadius: 8, borderWidth: 1, paddingHorizontal: 10 }}
                                    onBlur={onBlur}
                                    onChangeText={value => onChange(value)}
                                    value={value}
                                />
                            )}
                            name="name"
                            rules={{ required: true }}
                        />
                    </View>
                    <View style={{ marginTop: 20, flexDirection: 'column', gap: 5 }}>
                        <Text style={styles.labelModal}>Phone Number</Text>
                        <Controller
                            control={control}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    placeholderTextColor={colors.placeholder}
                                    keyboardType='phone-pad'
                                    style={{ height: 40, color: colors.dark_night, backgroundColor: 'white', borderRadius: 8, borderWidth: 1, paddingHorizontal: 10 }}
                                    onBlur={onBlur}
                                    onChangeText={value => onChange(value)}
                                    value={value}
                                />
                            )}
                            name="phone"
                            rules={{ required: true }}
                        />
                    </View>
                    <View style={{ marginTop: 40 }}>
                        <Button title='Update Data' onPress={handleSubmit(onSubmit)} style={{ backgroundColor: '#121212', borderRadius: 100, justifyContent: 'center', alignItems: 'center', width: '100%', height: 48, paddingVertical: 12 }} />
                    </View>

                </View>
            </KeyboardAvoidingView>

        </ScrollView>
    );
}

export default Setting;