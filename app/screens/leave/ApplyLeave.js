import React, { useState, useEffect, useRef } from 'react';
import {
    Text,
    View,
    Platform,
    TouchableOpacity,
    TextInput,
    Image,
    ScrollView,
    Alert,
} from 'react-native';
import styles from '../../../style/styles';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { Dropdown } from 'react-native-element-dropdown';
import { ArrowDown } from '../../components/CustomIcon';
import colors from '../../../style/colors';
import { pick, types } from '@react-native-documents/picker';
import Feather from 'react-native-vector-icons/Feather';
import { getToken } from '../../config/Storage';
import Endpoint from '../../config/Endpoint';
import axios from 'axios';
import Toast from 'react-native-toast-message';
import { ActivityIndicator } from 'react-native-paper';
import RNFS from 'react-native-fs';
import RNBlobUtil from 'react-native-blob-util'

function ApplyLeave({ navigation }) {
    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false)
    const [loadingEmployee, setLoadingEmployee] = useState(false);
    const [dataEmployees, setDataEmployees] = useState([]);
    const [dataTipeCutis, setDataTipeCutis] = useState([]);
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [activePicker, setActivePicker] = useState(null); // 'start' | 'end'
    const [delegateName, setDelegateName] = useState(null);
    const [tipeCuti, setTipeCuti] = useState(null);
    const [files, setFiles] = useState({
        approval: null,
        supporting: null,
    });
    const isFormValid =
        startDate && endDate && delegateName && tipeCuti;
    const [isFocus, setIsFocus] = useState(false);
    const [isFocus2, setIsFocus2] = useState(false);

    const formatDate = (date) => {
        if (!date) return '';

        const parsedDate = date instanceof Date ? date : new Date(date);

        return parsedDate.toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        });
    };

    const pickFile = async (field) => {
        try {
            const result = await pick({
                type: [types.pdf],
                allowMultiSelection: false,
            });

            const file = result[0];

            if (!file?.size || file.size > MAX_FILE_SIZE) {
                Alert.alert('File tidak valid', 'Maksimal ukuran 5 MB');
                return;
            }

            setFiles(prev => ({
                ...prev,
                [field]: {
                    uri: file.uri,
                    name: file.name,
                    type: file.type || 'application/octet-stream',
                    size: file.size,
                },
            }));
        } catch (err) {
            if (err?.code === 'DOCUMENT_PICKER_CANCELED') return;
            console.log(err);
        }
    };
    useEffect(() => {
        fetchDataEmployees();
        fetchDataTipeCuti();
    }, []);

    const fetchDataEmployees = () => {
        setLoadingEmployee(true)
        axios.get(Endpoint.get_employee_list, { headers: { Authorization: getToken() } })
            .then((res) => {
                if (res.data.status == 200) {
                    let dataget = res.data.data
                    const mapped = dataget.map(item => ({
                        label: item.name,
                        value: item.id,
                    }));

                    setDataEmployees(mapped);
                }
                setLoadingEmployee(false)
            }).catch((err) => {
                if (err.response.status == 401) {
                    // logout()
                }
                setLoadingEmployee(false)
            });
    }

    const fetchDataTipeCuti = () => {
        setLoadingEmployee(true)
        axios.get(Endpoint.get_leave_types, { headers: { Authorization: getToken() } })
            .then((res) => {
                if (res.data.status == 200) {
                    let dataget = res.data.data
                    const mapped = dataget.map(item => ({
                        label: item.name,
                        value: item.id,
                    }));

                    setDataTipeCutis(mapped);
                }
                setLoadingEmployee(false)
            }).catch((err) => {
                if (err.response.status == 401) {
                    // logout()
                }
                setLoadingEmployee(false)
            });
    }

    const normalizeFile = async (file) => {
        if (!file?.uri) return null;

        // ANDROID content:// → file://
        if (Platform.OS === 'android' && file.uri.startsWith('content://')) {
            const destPath =
                RNBlobUtil.fs.dirs.CacheDir + '/' + file.name;

            await RNBlobUtil.fs.cp(file.uri, destPath);

            return {
                uri: 'file://' + destPath,
                name: file.name,
                type: file.type || 'application/pdf',
            };
        }

        // IOS / already file://
        return {
            uri:
                Platform.OS === 'ios'
                    ? file.uri.replace('file://', '')
                    : file.uri,
            name: file.name,
            type: file.type || 'application/pdf',
        };
    };

    const formatForApi = date =>
        new Date(date).toISOString().slice(0, 10);

    const handleApplyLeave = async () => {
        setLoading(true);

        const token = await getToken(); // ⬅️ WAJIB

        const formData = new FormData();
        formData.append('type', String(tipeCuti));
        formData.append('start_date', formatForApi(startDate));
        formData.append('end_date', formatForApi(endDate));
        formData.append('notes', notes);
        formData.append('delegate_id', String(delegateName));

        const approvalFile = await normalizeFile(files.approval);
        const documentFile = await normalizeFile(files.supporting);
        //  const approvalFile = await normalizeFile(files.approval);
        RNBlobUtil.fetch(
            'POST',
            Endpoint.add_leave_user,
            {
                Authorization: `${token}`,
                Accept: 'application/json',
            },
            [
                { name: 'type', data: String(tipeCuti) },
                { name: 'start_date', data: formatForApi(startDate) },
                { name: 'end_date', data: formatForApi(endDate) },
                { name: 'notes', data: notes || '' },
                { name: 'delegate_id', data: String(delegateName) },

                // FILE
                approvalFile
                    ? {
                        name: 'approval',
                        filename: approvalFile.name,
                        type: approvalFile.type,
                        data: RNBlobUtil.wrap(
                            approvalFile.uri.replace('file://', '')
                        ),
                    }
                    : null,
                documentFile
                    ? {
                        name: 'document',
                        filename: documentFile.name,
                        type: documentFile.type,
                        data: RNBlobUtil.wrap(
                            documentFile.uri.replace('file://', '')
                        ),
                    }
                    : null,
            ].filter(Boolean)
        )
            .then(res => {
                const data = JSON.parse(res.data);
                if (data.success) {
                    Toast.show({
                        type: 'success',
                        text1: 'Ajukan Cuti Berhasil!',
                    });
                    setLoading(false)
                    navigation.goBack()
                } else {
                    Toast.show({
                        type: 'error',
                        text1: data.message,
                    });
                    setLoading(false)
                }

            })
            .catch(err => {
                console.log('errr ', err)
                setLoading(false)
            });

    };



    return (
        <View style={{ flex: 1, backgroundColor: 'white',paddingTop: Platform.OS === 'ios' ? 50 : 0  }}>
            <ScrollView>
                <View style={{ marginHorizontal: 20, paddingBottom: 10, marginBottom: 20 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, paddingTop: 20 }}>
                        <Text style={styles.titleModal}>Apply Leave</Text>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Image source={require('../../../assets/icons/close-fill.png')} style={{ width: 24, height: 24 }} />
                        </TouchableOpacity>

                    </View>
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>
                            Leave Range<Text style={{ color: 'red' }}> *</Text>
                        </Text>

                        <View style={{ flexDirection: 'row', gap: 8 }}>
                            {/* Start Date */}
                            <TouchableOpacity
                                style={[styles.dateInput, !startDate && styles.placeholderBorder]}
                                onPress={() => setActivePicker('start')}
                                activeOpacity={0.7}
                            >
                                <Text style={startDate ? styles.inputText : styles.placeholderText}>
                                    {startDate ? formatDate(startDate) : 'Start date'}
                                </Text>
                            </TouchableOpacity>

                            {/* End Date */}
                            <TouchableOpacity
                                style={[
                                    styles.dateInput,
                                    !startDate && { backgroundColor: '#f2f2f2' },
                                ]}
                                onPress={() => setActivePicker('end')}
                                disabled={!startDate}
                                activeOpacity={0.7}
                            >
                                <Text style={endDate ? styles.inputText : styles.placeholderText}>
                                    {endDate ? formatDate(endDate) : 'End date'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <DateTimePickerModal
                        isVisible={!!activePicker}
                        mode="date"
                        minimumDate={activePicker === 'end' ? startDate : undefined}
                        onConfirm={(date) => {
                            if (activePicker === 'start') {
                                setStartDate(date);
                                setEndDate(null);
                            } else {
                                setEndDate(date);
                            }
                            setActivePicker(null);
                        }}
                        onCancel={() => setActivePicker(null)}
                    />
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>
                            Task Delegate<Text style={{ color: 'red' }}> *</Text>
                        </Text>
                        <Dropdown
                            data={dataEmployees}
                            search
                            labelField="label"
                            valueField="value"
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

                            placeholder={!isFocus ? 'Select Delegate Name' : '...'}
                            searchPlaceholder="Search..."
                            value={delegateName}
                            onFocus={() => setIsFocus(true)}
                            onBlur={() => setIsFocus(false)}
                            onChange={item => {
                                setDelegateName(item.value);
                                setIsFocus(false);
                            }}
                        />
                    </View>
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>
                            Leave Type<Text style={{ color: 'red' }}> *</Text>
                        </Text>
                        <Dropdown
                            data={dataTipeCutis}
                            search
                            labelField="label"
                            valueField="value"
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

                            placeholder={!isFocus2 ? 'Select Leave Type' : '...'}
                            searchPlaceholder="Search..."
                            value={tipeCuti}
                            onFocus={() => setIsFocus2(true)}
                            onBlur={() => setIsFocus2(false)}
                            onChange={item => {
                                setTipeCuti(item.value);
                                setIsFocus2(false);
                            }}
                        />
                    </View>
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>Notes</Text>
                        <View>
                            <TextInput
                                value={notes}
                                placeholderTextColor={colors.placeholder}
                                placeholder={'Input Reason for taking leave'}
                                style={styles.textInputActivity}
                                multiline={true}
                                onChangeText={(e) => setNotes(e)}
                                keyboardType={"default"}
                            />
                        </View>
                    </View>
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>
                            Leave Form Approved by Manager<Text style={{ color: 'red' }}> *</Text>
                        </Text>

                        <View style={{}}>
                            <TouchableOpacity
                                style={styles.uploadButton}
                                onPress={() => pickFile('approval')}
                                activeOpacity={0.7}
                            >
                                <Feather
                                    name="upload"
                                    size={18}
                                    color="#2E7D32"
                                    style={{ marginRight: 8 }}
                                />
                                <Text style={styles.uploadButtonText}>Upload File</Text>
                            </TouchableOpacity>

                            <Text style={styles.uploadHint}>
                                Upload File (Max. 5 MB).
                            </Text>

                            {files.approval && (
                                <Text style={styles.uploadFileName}>
                                    {files.approval.name}
                                </Text>
                            )}
                        </View>

                    </View>
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>
                            MIG Leave Form<Text style={{ color: 'red' }}> *</Text>
                        </Text>

                        <View style={{ marginBottom: 20 }}>
                            <TouchableOpacity
                                style={styles.uploadButton}
                                onPress={() => pickFile('supporting')}
                                activeOpacity={0.7}
                            >
                                <Feather
                                    name="upload"
                                    size={18}
                                    color="#2E7D32"
                                    style={{ marginRight: 8 }}
                                />
                                <Text style={styles.uploadButtonText}>Upload File</Text>
                            </TouchableOpacity>

                            <Text style={styles.uploadHint}>
                                Upload File (Max. 5 MB).
                            </Text>

                            {files.supporting && (
                                <Text style={styles.uploadFileName}>
                                    {files.supporting.name}
                                </Text>
                            )}
                        </View>

                    </View>

                </View>
            </ScrollView>
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                >
                    <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    disabled={!isFormValid}
                    style={[
                        styles.submitButton,
                        !isFormValid && { backgroundColor: '#a5d6a7' },
                    ]}
                    onPress={() => handleApplyLeave()}
                    activeOpacity={0.8}
                >
                    {
                        loading ? <ActivityIndicator color='white' style={{ marginRight: 8 }} /> :
                            <Feather name="check" size={18} color="#fff" style={{ marginRight: 8 }} />
                    }
                    <Text style={styles.submitText}>Add Request</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default ApplyLeave;