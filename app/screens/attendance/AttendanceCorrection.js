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
import Feather from 'react-native-vector-icons/Feather';
import { getToken } from '../../config/Storage';
import Endpoint from '../../config/Endpoint';
import axios from 'axios';
import Toast from 'react-native-toast-message';
import { ActivityIndicator, Checkbox, RadioButton } from 'react-native-paper';
import RNFS from 'react-native-fs';
import RNBlobUtil from 'react-native-blob-util'
import moment from 'moment';
import { getCompanyId, hasRole } from '../../config/AccessControl';

function AttendanceCorrection({ navigation }) {
    const [notes, setNotes] = useState('');
    const [projectName, setProjectName] = useState('');
    const [managerName, setManagerName] = useState('');
    const [loading, setLoading] = useState(false)
    const [isStartVisible, setStartVisible] = useState(false);
    const [isEndVisible, setEndVisible] = useState(false);
    const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
    const [checkInTime, setCheckInTime] = useState(null);
    const [loadingEmployee, setLoadingEmployee] = useState(false);
    const [dataCompanies, setDataCompanies] = useState([]);
    const [dataEmployees, setDataEmployees] = useState([]);
    const [checkOutTime, setCheckOutTime] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);
    const [clockInStatus, setClockInStatus] = useState(false);
    const [clockOutStatus, setClockOutStatus] = useState(false);
    const [companyId, setCompanyId] = useState(null);
    const [employeeName, setEmployeeName] = useState(null);
    const [isFocus, setIsFocus] = useState(false);
    const [isFocus2, setIsFocus2] = useState(false);
    const [dataShift, setDataShift] = useState({
        name: null,
        check_in: null,
        check_out: null
    });
    const isFormValid =
        selectedDate &&
        employeeName &&
        (clockInStatus || clockOutStatus) &&
        (
            !clockInStatus || checkInTime
        ) &&
        (
            !clockOutStatus || checkOutTime
        ) &&
        (
            !(clockInStatus && clockOutStatus) ||
            moment(checkOutTime).isAfter(checkInTime)
        );
    const isBothVisible = clockInStatus !== null && clockOutStatus !== null;
    const isAllEmpty =
        !dataShift?.name?.trim() &&
        !dataShift?.check_in?.trim() &&
        !dataShift?.check_out?.trim();

    useEffect(() => {
        let companyIdValue = getCompanyId();
        if (companyIdValue && hasRole('Shift Leader')) {
            setCompanyId(companyIdValue)
        }
    }, []);

    useEffect(() => {
        fetchDataCompanies();
    }, []);

    useEffect(() => {
        if (companyId) {
            setEmployeeName(null);

            // delay dikit fetch-nya, bukan dropdown-nya
            setTimeout(() => {
                fetchDataEmployees();
            }, 0);
        }
    }, [companyId]);


    useEffect(() => {
        if (employeeName && selectedDate) {
            fetchDataShift();
        }
    }, [employeeName, selectedDate]);

    const fetchDataCompanies = () => {
        axios.get(Endpoint.get_companies + '?with_mig=true', { headers: { Authorization: getToken() } })
            .then((res) => {
                if (res.data.status == 200) {
                    let dataget = res.data.data
                    const mapped = dataget.map(item => ({
                        label: item.name,
                        value: item.id,
                    }));

                    setDataCompanies(mapped);
                }
            })
            .catch((err) => {
                if (err.response.status == 401) {
                    // logout()
                }
            });
    };

    const fetchDataEmployees = () => {

        setLoadingEmployee(true);
        axios.get(Endpoint.get_agent_dropdown, {
            headers: { Authorization: getToken() },
            params: {
                company_id: companyId ?? undefined
            }
        })
            .then((res) => {
                if (res.data.status == 200) {
                    const mapped = res.data.data.map(item => ({
                        label: item.name,
                        value: item.id,
                    }));

                    setDataEmployees(mapped);
                }
            })
            .catch((err) => {
                console.log('ERROR FETCH EMPLOYEE 🔥', err);
                console.log('ERROR RESPONSE', err?.response);
            })
            .finally(() => setLoadingEmployee(false));
    };

    const fetchDataShift = () => {
        // console.log('fetch shift with employee ', employeeName, ' and date ', selectedDate)

        setLoadingEmployee(true);
        axios.get(Endpoint.get_attendance_by_date, {
            headers: { Authorization: getToken() },
            params: {
                user_id: employeeName ?? undefined,
                date: selectedDate ?? undefined
            }
        })
            .then((res) => {
                // console.log('res shift ', res)
                setCheckInTime(res.data.data.attendance?.check_in ? new Date(res.data.data.attendance.check_in) : null)
                setCheckOutTime(res.data.data.attendance?.check_out ? new Date(res.data.data.attendance.check_out) : null)
                setDataShift({
                    name: res.data.data?.shift?.name ?? null,
                    check_in: res.data.data?.attendance?.check_in
                        ? moment(res.data.data.attendance.check_in).format('HH:mm')
                        : null,

                    check_out: res.data.data?.attendance?.check_out
                        ? moment(res.data.data.attendance.check_out).format('HH:mm')
                        : null,
                })
            })
            .catch((err) => {
                console.log('ERROR FETCH EMPLOYEE 🔥', err);
                console.log('ERROR RESPONSE', err?.response);
            })
            .finally(() => setLoadingEmployee(false));
    };

    const showDatePicker = () => {
        setIsDatePickerVisible(true);
    };

    const hideDatePicker = () => {
        setIsDatePickerVisible(false);
    };

    const handleConfirm = (date) => {
        setSelectedDate(moment(date).format('YYYY-MM-DD'))
        hideDatePicker();
    };
    const handleSubmitCorrection = async () => {
        if (!employeeName || !selectedDate) {
            Alert.alert("Error", "Employee & Date wajib diisi");
            return;
        }

        if (clockInStatus && clockOutStatus && checkInTime && checkOutTime) {
            const checkIn = moment(`${selectedDate} ${moment(checkInTime).format("HH:mm:ss")}`);
            const checkOut = moment(`${selectedDate} ${moment(checkOutTime).format("HH:mm:ss")}`);

            if (!checkOut.isAfter(checkIn)) {
                Alert.alert("Error", "Check Out harus lebih besar dari Check In");
                return;
            }
        }

        let types = [];
        let correctedTimes = [];

        if (clockInStatus && checkInTime) {
            types.push("check_in");
            correctedTimes.push(
                moment(`${selectedDate} ${moment(checkInTime).format("HH:mm:ss")}`)
                    .format("YYYY-MM-DD HH:mm:ss")
            );
        }

        if (clockOutStatus && checkOutTime) {
            types.push("check_out");
            correctedTimes.push(
                moment(`${selectedDate} ${moment(checkOutTime).format("HH:mm:ss")}`)
                    .format("YYYY-MM-DD HH:mm:ss")
            );
        }

        const payload = {
            user_id: employeeName,
            date: selectedDate,
            type: types,
            corrected_time: correctedTimes,
            notes: notes || null,
        };

        // console.log("payload 🔥", payload);

        try {
            setLoading(true);

            const res = await axios.post(
                Endpoint.create_attendance_correction, // sesuaikan endpoint lu
                payload,
                {
                    headers: {
                        Authorization: getToken(),
                    },
                }
            );

            Toast.show({
                type: "success",
                text1: "Berhasil submit correction",
            });

            navigation.goBack();
        } catch (err) {
            console.log("ERROR", err?.response || err);

            Toast.show({
                type: "error",
                text1: "Gagal submit",
            });
        } finally {
            setLoading(false);
        }
    };



    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <ScrollView>
                <View style={{ marginHorizontal: 20, paddingBottom: 10, marginBottom: 20 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, paddingTop: 20 }}>
                        <Text style={styles.titleModal}>Attendance Correction</Text>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Image source={require('../../../assets/icons/close-fill.png')} style={{ width: 24, height: 24 }} />
                        </TouchableOpacity>

                    </View>
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>
                            Select Company<Text style={{ color: 'red' }}> *</Text>
                        </Text>
                        <Dropdown
                            data={dataCompanies}
                            key={companyId}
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
                                backgroundColor: hasRole('Shift Leader') ? '#f5f5f5' : '#fff',
                            }}
                            itemTextStyle={{
                                color: colors.black_primary
                            }}
                            selectedTextStyle={{
                                color: colors.black_primary
                            }}
                            disable={hasRole('Shift Leader')}
                            placeholder={isFocus ? '...' : 'Select Company Name'}
                            searchPlaceholder="Search..."
                            value={companyId}
                            onFocus={() => setIsFocus(true)}
                            onBlur={() => setIsFocus(false)}
                            onChange={item => {
                                setIsFocus(false);
                                setCompanyId(item.value);
                            }}
                        />
                    </View>
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>
                            Select Employee<Text style={{ color: 'red' }}> *</Text>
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
                                backgroundColor: !companyId ? '#f5f5f5' : '#fff',
                                color: !companyId ? '#999' : '#000'
                            }}
                            itemTextStyle={{
                                color: colors.black_primary
                            }}
                            selectedTextStyle={{
                                color: colors.black_primary
                            }}
                            disable={!companyId}
                            placeholder={!companyId
                                ? 'Select Company First'
                                : !isFocus2
                                    ? 'Select Name'
                                    : '...'}
                            searchPlaceholder="Search..."
                            value={employeeName}
                            onFocus={() => setIsFocus2(true)}
                            onBlur={() => setIsFocus2(false)}
                            onChange={item => {
                                setEmployeeName(item.value);
                                setIsFocus2(false);
                            }}
                        />
                    </View>
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>
                            Effective Date<Text style={{ color: 'red' }}> *</Text>
                        </Text>

                        <TouchableOpacity
                            style={[styles.dateInput]}
                            onPress={() => setIsDatePickerVisible(true)}
                            activeOpacity={0.7}
                        >
                            <Text style={selectedDate ? styles.inputText : styles.placeholderText}>
                                {selectedDate ? moment(selectedDate).format("YYYY-MM-DD") : 'Select Date'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>
                            Shift
                        </Text>
                        <Text style={{
                            fontSize: 14,
                            color: '#666',
                            fontWeight: '500'
                        }}>
                            {
                                isAllEmpty
                                    ? '-'
                                    : `${dataShift?.name || ''} (in: ${dataShift?.check_in || '09:00:00'} | out: ${dataShift?.check_out || '17:00:00'})`
                            }                  </Text>
                    </View>
                    <View style={{ flexDirection: 'row', marginLeft: -10 }}>
                        <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center', width: '50%' }}>
                            <Checkbox
                                value={clockInStatus}
                                status={clockInStatus ? 'checked' : 'unchecked'}
                                onPress={() => setClockInStatus(!clockInStatus)}
                            />
                            <Text style={styles.textDisplayModeKerja}>Check In</Text>
                        </View>
                        <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center', width: '50%' }}>
                            <Checkbox
                                value={clockOutStatus}
                                status={clockOutStatus ? 'checked' : 'unchecked'}
                                onPress={() => setClockOutStatus(!clockOutStatus)}
                            />
                            <Text style={styles.textDisplayModeKerja}>Check Out</Text>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', gap: 8, marginRight: 10 }}>
                        {/* Start Date */}
                        {
                            clockInStatus && <TouchableOpacity
                                style={[styles.dateInput, !checkInTime && styles.placeholderBorder, { width: isBothVisible ? '50%' : '100%', flex: isBothVisible ? 0 : 1 }]}
                                onPress={() => setStartVisible(true)}
                                activeOpacity={0.7}
                            >
                                <Text style={checkInTime ? styles.inputText : styles.placeholderText}>
                                    {checkInTime ? moment(checkInTime).format("HH:mm") : 'Select Check In'}
                                </Text>
                            </TouchableOpacity>
                        }

                        {/* End Date */}
                        {
                            clockOutStatus && !clockInStatus && <View style={{ width: '50%' }} />
                        }
                        {
                            clockOutStatus && <TouchableOpacity
                                style={[
                                    styles.dateInput, { width: isBothVisible ? '50%' : '100%', flex: isBothVisible ? 0 : 1 }
                                    ,
                                ]}
                                onPress={() => setEndVisible(true)}
                                activeOpacity={0.7}
                            >
                                <Text style={checkOutTime ? styles.inputText : styles.placeholderText}>
                                    {checkOutTime ? moment(checkOutTime).format("HH:mm") : 'Select Check Out'}
                                </Text>
                            </TouchableOpacity>
                        }
                    </View>
                    <DateTimePickerModal
                        isVisible={isDatePickerVisible}
                        mode="date"
                        date={selectedDate ? new Date(selectedDate) : new Date()}
                        onConfirm={handleConfirm}
                        onCancel={hideDatePicker}
                    />
                    <DateTimePickerModal
                        isVisible={isStartVisible}
                        mode="time"
                        date={checkInTime ? checkInTime : new Date()}
                        is24Hour={true}
                        onConfirm={(date) => {
                            setCheckInTime(date);
                            setStartVisible(false);
                        }}
                        onCancel={() => setStartVisible(false)}
                    />

                    <DateTimePickerModal
                        isVisible={isEndVisible}
                        mode="time"
                        date={checkOutTime ? checkOutTime : new Date()}
                        is24Hour={true}
                        onConfirm={(date) => {
                            setCheckOutTime(date);
                            setEndVisible(false);
                        }}
                        onCancel={() => setEndVisible(false)}
                    />
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>Notes</Text>
                        <View>
                            <TextInput
                                value={notes}
                                placeholderTextColor={colors.placeholder}
                                placeholder={'Input Notes'}
                                style={styles.textInputActivity}
                                multiline={true}
                                onChangeText={(e) => setNotes(e)}
                                keyboardType={"default"}
                            />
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
                    disabled={!isFormValid || loading}
                    style={[
                        styles.submitButton,
                        (!isFormValid || loading) && { backgroundColor: '#a5d6a7' },
                    ]}
                    onPress={() => handleSubmitCorrection()}
                    activeOpacity={0.8}
                >
                    {
                        loading ? <ActivityIndicator size={'small'} color='white' style={{ marginRight: 8 }} /> :
                            <Feather name="check" size={18} color="#fff" style={{ marginRight: 8 }} />
                    }
                    <Text style={styles.submitText}>Submit</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default AttendanceCorrection;