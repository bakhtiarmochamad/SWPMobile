import React, { useState } from 'react';
import {
    ScrollView,
    Text,
    Image,
    View,
    TouchableOpacity,
    Modal,
    TextInput,
    KeyboardAvoidingView,
    ActivityIndicator,
    Alert,
    Platform,
} from 'react-native';
import colors from '../../../style/colors';
import styles from '../../../style/styles';
import { Dropdown } from 'react-native-element-dropdown';
import { ArrowDown } from '../CustomIcon';
import fonts from '../../../style/fonts';
import { Controller, useForm } from "react-hook-form";
import CheckBoxGroup from '../CheckBoxGroup';
import axios from 'axios';
import Endpoint from '../../config/Endpoint';
import { getToken } from '../../config/Storage';
import Toast from 'react-native-toast-message';

function ModalActivityDynamic({ visible, setVisible, dataDefault, formId, attendanceForms, getActivities, handleCancelActivity, loadingDeleteActivity, deleteActivity }) {
    const { register, setValue, handleSubmit, control, reset, formState: { errors } } = useForm({
        defaultValues: dataDefault?.details.reduce((acc, curr) => {
            acc[curr.key] = curr.value;
            return acc;
        }, {}),
    });
    const [loadingActivity, setLoadingActivity] = useState(false)
    const clickClose = () => {
        handleCancelActivity()
        setVisible(false)
    }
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

    const renderIcon = () => {
        return <ArrowDown />
    }

    const renderDynamicInput = (detail) => {
        const rules = {
            required: {
                value: detail?.required,
                message: `${detail.name} wajib diisi`,
            },
        };

        switch (detail.type) {
            case 1:
            case 2:
            case 4:
                return (
                    <Controller
                        key={detail.key}
                        control={control}
                        render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                            <>
                                <TextInput
                                    placeholderTextColor={colors.placeholder}
                                    placeholder={detail.description || `Masukkan ${detail.name}`}
                                    style={detail.type === 2 ? styles.textInputActivity : styles.textinput}
                                    onBlur={onBlur}
                                    multiline={detail.type === 2}
                                    keyboardType={detail.type === 4 ? "numeric" : "default"}
                                    onChangeText={value => onChange(value)}
                                    value={value}
                                />
                                {
                                    error && <Text style={{ color: 'red', marginTop: 5 }}>{error.message}</Text>
                                }
                            </>
                        )}
                        name={detail.key}
                        rules={rules}
                    />
                );
            case 3:
                return (
                    <Controller
                        key={detail.key}
                        control={control}
                        render={({ field: { onChange, value }, fieldState: { error } }) => (
                            <>
                                <CheckBoxGroup
                                    options={
                                        detail.list?.map((value, index) => ({
                                            value: index,
                                            label: value,
                                        })) || []
                                    }

                                    selectedValues={
                                        value?.map((v) => Number(v)) || []
                                    }
                                    onChange={onChange}
                                />
                                {
                                    error && <Text style={{ color: 'red', marginTop: 5 }}>{error.message}</Text>
                                }
                            </>
                        )}
                        name={detail.key}
                        rules={rules}
                    />
                );
            case 5: return (
                <Controller
                    key={detail.key}
                    control={control}
                    name={detail.key}
                    rules={rules}
                    render={({ field: { value, onChange }, fieldState: { error } }) => (
                        <>
                            <Dropdown
                                renderRightIcon={renderIcon}
                                label={detail.name} labelField="label"
                                valueField="value"
                                required={true}
                                style={{
                                    height: 48,
                                    borderColor: '#E3E3E3',
                                    borderWidth: 1,
                                    borderRadius: 4,
                                    paddingHorizontal: 12,
                                    paddingVertical: 14,
                                }}
                                itemTextStyle={{
                                    color: colors.black_primary
                                }}
                                selectedTextStyle={{
                                    color: colors.black_primary
                                }}
                                placeholderStyle={{ color: '#CECECE', fontSize: 16, lineHeight: 20, fontFamily: fonts.regular }}
                                placeholder={detail.description || `Pilih ${detail.name}`}
                                data={detail.list?.map((value) => ({
                                    value: value,
                                    label: value,
                                }))}
                                value={value}
                                error={error?.message}
                                onChange={onChange}
                            />
                            {
                                error && <Text style={{ color: 'red', marginTop: 5 }}>{error.message}</Text>
                            }
                        </>
                    )}
                />
            );
            default:
                return null;
        }
    }
    const onSubmit = data => {
        console.log('on submit ',data)
        const details = Object.entries(data).map(([key, value]) => ({
            key,
            value,
        }));
        let datatemp = []
        if (details.length > 0) {
            for (let a = 0; a < details.length; a++) {
                let value_temp = ''
                if(typeof details[a].value === 'object') {
                    if(Array.isArray(details[a].value)) {
                        value_temp = details[a].value
                    }
                    else if(details[a].value?.value==undefined) {
                        value_temp=''
                    }
                    else if(details[a].value?.value) {
                        value_temp = details[a].value.value
                    }
                } else {
                    if(details[a]?.value==undefined) {
                        value_temp=''
                    } 
                    else if(details[a]?.value) {
                        value_temp=details[a].value
                    }
                    
                }
                
                
                datatemp.push({
                    key: details[a].key,
                    value: value_temp
                })

            }
        }
        const body = {
            attendance_form_id: formId || 0,
            details: datatemp,
        };
        const body_update = {
            id: dataDefault?.id,
            details: datatemp,
        }
        if (dataDefault) {
            sendData(Endpoint.update_activity, body_update, 'update')
        } else {
            sendData(Endpoint.add_activity, body, 'create')
        }

    };

    const sendData = (endpoint, body, type) => {
        setLoadingActivity(true)
        axios({
            method: type == 'create' ? 'post' : 'put',
            url: endpoint,
            data: body,
            headers: {
                "Authorization": getToken(),
            }
        }).then(res => {
            setLoadingActivity(false)
            Toast.show({
                type: 'success',
                text1: type == 'create' ? 'Aktivitas berhasil ditambah' : 'Aktivitas berhasil diupdate',
            });
            getActivities()
            handleCancelActivity()

        }).catch(error => {
            console.log('Error Axios:', error.response?.data); // <— penting
            Toast.show({
                type: 'error',
                text1: type == 'create' ? 'Aktivitas gagal ditambah' : 'Aktivitas gagal diupdate',
            });
            setLoadingActivity(false)
        });
    }
    return (
        <Modal style={{ margin: 0 }} visible={visible} animationType='fade'>
            <View style={{ marginHorizontal: 20, paddingBottom: 10,marginBottom:20,paddingTop: Platform.OS === 'ios' ? 50 : 0 }}>
                <ScrollView style={{ height: '85%' }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, paddingTop: 20 }}>
                        <Text style={styles.titleModal}>{dataDefault ? 'Update' : 'Tambah'} Aktivitas</Text>
                        <TouchableOpacity onPress={() => clickClose()}>
                            <Image source={require('../../../assets/icons/close-fill.png')} style={{ width: 24, height: 24 }} />
                        </TouchableOpacity>

                    </View>
                    <KeyboardAvoidingView behavior='padding'>
                        {attendanceForms.map((detail) => (
                            <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                                <Text style={styles.subheading2}>{detail.name}{ detail.required && <Text style={{color:'red'}}> *</Text> }</Text>
                                <View key={detail.key}>{renderDynamicInput(detail)}</View>
                            </View>

                        ))}
                    </KeyboardAvoidingView>
                </ScrollView>
                <TouchableOpacity onPress={handleSubmit(onSubmit)} activeOpacity={0.6} style={[styles.buttonModalActivity, { marginTop: 20, backgroundColor: colors.black_primary }]}>
                    {
                        loadingActivity ?
                            <ActivityIndicator />
                            :
                            <Text style={{ color: 'white', fontSize: 14, lineHeight: 24, fontWeight: '700' }}>{dataDefault ? 'Update' : 'Tambah'}</Text>
                    }
                </TouchableOpacity>
                {
                    console.log('form id ',formId)
                }
                {
                    dataDefault &&
                    <TouchableOpacity onPress={() => deleteConfirmation()} activeOpacity={0.6} style={[styles.buttonModalActivity, { marginTop: 20, backgroundColor: colors.red_blood }]}>
                        {
                            loadingDeleteActivity ?
                                <ActivityIndicator />
                                :
                                <Text style={{ color: 'white', fontSize: 14, lineHeight: 24, fontWeight: '700' }}>Hapus</Text>
                        }
                    </TouchableOpacity>
                }
            </View>
        </Modal>
    );
}

export default ModalActivityDynamic;