
import React from 'react';
import {
    Text,
    Image,
    View,
    FlatList,
    TouchableOpacity,
    TextInput,
    ActivityIndicator
} from 'react-native';
import styles from '../../../../style/styles';
import colors from '../../../../style/colors';
import OTPInput from '../../OTPInput';
import { EyeFill, EyeOffFill } from '../../CustomIcon';

function OtpSectionTwo({ focus,setFocus,buttonActive,loading, hidePassword, password,setPassword,setHidePassword,handleChangePassword}) {

    return (
        <View style={{ flex: 1, backgroundColor: 'white', justifyContent: 'center', paddingHorizontal: 20 }}>
            <Text style={styles.heading4}>Buat Kata Sandi Baru</Text>
            <View style={{ marginTop: 50, flexDirection: 'column', gap: 20 }}>
                <View style={{ flexDirection: 'column', gap: 10 }}>
                    <Text style={styles.subheading}>Kata Sandi Baru</Text>
                    <View style={{ flexDirection: 'row', height: 48, marginTop: 5, borderWidth: 1, borderRadius: 4, borderColor: focus.password ? colors.dark_night : '#E3E3E3' }}>
                        <TextInput
                            onBlur={() => setFocus({
                                ...focus,
                                password: false
                            })}
                            onFocus={() => setFocus({
                                ...focus,
                                password: true
                            })}
                            onChangeText={(e) => setPassword({ ...password, sandi_baru: e })}
                            style={{ width: '90%', height: 48, paddingHorizontal: 12, paddingVertical: 4, color: colors.dark_night }}

                            placeholder="Masukan Password"
                            secureTextEntry={hidePassword.sandi_baru}
                            placeholderTextColor={colors.placeholder}
                        />
                        <View style={{ alignSelf: 'center', paddingRight: 12 }}>
                            <TouchableOpacity onPress={() => setHidePassword({ ...hidePassword, sandi_baru: !hidePassword.sandi_baru })}>
                                {
                                    hidePassword.sandi_baru ?
                                        <EyeOffFill />
                                        :
                                        <EyeFill />
                                }
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
                <View style={{ flexDirection: 'column', gap: 10 }}>
                    <Text style={styles.subheading}>Konfirmasi</Text>
                    <View style={{ flexDirection: 'row', height: 48, marginTop: 5, borderWidth: 1, borderRadius: 4, borderColor: focus.confirm_password ? colors.dark_night : '#E3E3E3' }}>
                        <TextInput
                            onBlur={() => setFocus({
                                ...focus,
                                confirm_password: false
                            })}
                            onFocus={() => setFocus({
                                ...focus,
                                confirm_password: true
                            })}
                            onChangeText={(e) => setPassword({ ...password, konfirmasi_sandi: e })}
                            style={{ width: '90%', height: 48, paddingHorizontal: 12, paddingVertical: 4, color: colors.dark_night }}

                            placeholder="Masukan Password"
                            secureTextEntry={hidePassword.konfirmasi_sandi}
                            placeholderTextColor={colors.placeholder}
                        />
                        <View style={{ alignSelf: 'center', paddingRight: 12 }}>
                            <TouchableOpacity onPress={() => setHidePassword({ ...hidePassword, konfirmasi_sandi: !hidePassword.konfirmasi_sandi })}>
                                {
                                    hidePassword.konfirmasi_sandi ?
                                        <EyeOffFill />
                                        :
                                        <EyeFill />
                                }
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
                <TouchableOpacity onPress={()=>handleChangePassword()} disabled={!buttonActive} activeOpacity={0.6} style={[styles.buttonNormal, { backgroundColor: buttonActive ? colors.dark_night : '#8F8E94' }]}>
                    {
                        loading ?
                            <ActivityIndicator />
                            :
                            <Text style={styles.textButton2}>
                                Konfirmasi Kata Sandi
                            </Text>
                    }
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default OtpSectionTwo;