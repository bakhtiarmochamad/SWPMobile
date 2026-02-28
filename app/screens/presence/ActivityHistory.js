import React, { useState, useEffect, useRef } from 'react';
import {
    Text,
    View,
    FlatList,
    TouchableOpacity,
    Image,
    Platform,
} from 'react-native';
import styles from '../../../style/styles';
import moment from 'moment';
import { ArrowLeftIcon, CalendarIcon } from '../../components/CustomIcon';
import Calendar from '../../components/Calendar';
import ActivityCard from '../../components/ActivityCard';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import Endpoint from '../../config/Endpoint';
import { getToken } from '../../config/Storage';
import axios from 'axios';


function ActivityHistory({ navigation }) {
    const [selectedDate, setSelectedDate] = useState(moment().format('YYYY-MM-DD'));
    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
    const [dataPresence, setDataPresence] = useState({
        clockIn: null,
        clockOut: null,
        evidence: []
    })
    const [dataActivity, setDataActivity] = useState([])
    const [attendanceFormDetail, setAttendanceFormDetail] = useState(null)

    useEffect(() => {
        getMainAndroid()
    }, []);

    useEffect(() => {
        if (selectedDate) {
            getDataHistory()
        }
    }, [selectedDate]);

    const getMainAndroid = () => {
        axios.get(Endpoint.get_main_android, { headers: { Authorization: getToken() } })
            .then((res) => {
                if (res.data.status == 200) {
                    let dataget = res.data.data
                    setAttendanceFormDetail(
                        dataget.attendanceForm[0]?.details
                    )
                }

            }).catch((err) => {
                if (err.response.status == 401) {
                    // logout()
                }
            });
    }

    const getDataHistory = () => {
        axios.get(`${Endpoint.get_attendance_by_date}?date=${selectedDate}`, { headers: { Authorization: getToken() } })
            .then((res) => {
                if (res.data.status == 200) {
                    let dataget = res.data.data
                    setDataPresence({
                        ...dataPresence,
                        clockIn: dataget.user_attendance.check_in,
                        clockOut: dataget.user_attendance.check_out,
                        evidence: dataget.user_attendance.evidence
                    })
                    if (dataget.attendance_activities.length > 0) {
                        setDataActivity(dataget.attendance_activities)
                    } else {
                        setDataActivity([])
                    }
                }
            }).catch((err) => {
                if (err.status == 400) {
                    setDataPresence({
                        ...dataPresence,
                        clockIn: null,
                        clockOut: null,
                        evidence: []
                    })
                    setDataActivity([])
                }
            });
    }

    const showDatePicker = () => {
        setDatePickerVisibility(true);
    };

    const hideDatePicker = () => {
        setDatePickerVisibility(false);
    };

    const handleConfirm = (date) => {
        setSelectedDate(moment(date).format('YYYY-MM-DD'))
        hideDatePicker();
    };

    return (
        <View style={{ flex: 1, backgroundColor: 'white',paddingTop: Platform.OS === 'ios' ? 50 : 0 }}>
            <View style={{ marginHorizontal: 20 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <ArrowLeftIcon size={24} color={'black'} />
                    </TouchableOpacity>
                    <View style={{ flexDirection: 'column', gap: 2, alignItems: 'center' }}>
                        <Text style={styles.subheading1}>Log Aktivitas</Text>
                        <Text style={styles.textSubheadingHistory}>{moment(selectedDate).format('dddd, DD MMMM YYYY')}</Text>
                    </View>
                    <TouchableOpacity onPress={() => showDatePicker()}>
                        <CalendarIcon size={24} color={'#09121F'} />
                    </TouchableOpacity>
                </View>
                <View style={{ marginTop: 20 }}>
                    <Calendar onSelectDate={setSelectedDate} selected={selectedDate} />
                </View>
            </View>
            <View style={{ height: 1, marginTop: 20, width: '100%', borderWidth: 1, borderColor: '#F2F2F7' }} />
            <View
                style={{
                    flex: 1,
                    paddingHorizontal: 20,
                    borderBottomWidth: 1,
                    borderBottomColor: '#F2F2F7',
                }}
            >
                {/* HEADER FIX */}
                <View style={{ gap: 20, paddingVertical: 20 }}>
                    <Text style={styles.textTitle1}>
                        {moment(selectedDate).format('dddd, DD MMMM YYYY')}
                    </Text>
                    <View style={{ flexDirection: 'row', gap: 12 }}>
                        <View style={{ width: '50%',flexDirection:'column',gap:5 }}>
                            <Text>Clock In</Text>

                            <Text>
                                {dataPresence?.clockIn
                                    ? moment(dataPresence.clockIn).format('HH:mm:ss')
                                    : '-'}
                            </Text>
                            {
                                dataPresence.evidence.length > 1 &&
                                <Image source={{ uri: "https://cdn.mig.id/" + dataPresence.evidence[0].link, }} style={{ width: 100, height: 100, }} />
                            }
                        </View>
                        <View style={{ width: '50%',flexDirection:'column',gap:5  }}>
                            <Text>Clock Out</Text>

                            <Text>
                                {dataPresence?.clockOut
                                    ? moment(dataPresence.clockOut).format('HH:mm:ss')
                                    : '-'}
                            </Text>
                            {
                                dataPresence.evidence.length > 1 &&
                                <Image source={{ uri: "https://cdn.mig.id/" + dataPresence.evidence[1].link, }} style={{ width: 100, height: 100, }} />
                            }
                        </View>

                    </View>

                </View>


                {/* LIST SCROLL */}
                <FlatList
                    style={{ flex: 1 }} // ⭐ ini penting
                    data={dataActivity}
                    contentContainerStyle={{
                        paddingBottom: 40, // ⭐ tambahin ini
                    }}
                    keyExtractor={(item) => item.id.toString()}
                    ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
                    renderItem={({ item }) => (
                        <ActivityCard
                            id={item.id}
                            data={item}
                            name={item.details[0].value}
                            time={item.updated_at}
                            attendanceFormDetail={attendanceFormDetail}
                        />
                    )}
                    ListEmptyComponent={() => (
                        <View
                            style={{
                                alignItems: 'center',
                                marginTop: 40,
                            }}
                        >
                            <Image
                                source={require('../../../assets/icons/info.png')}
                                style={{ width: 24, height: 24 }}
                            />

                            <Text style={{ marginTop: 10 }}>
                                Belum ada data
                            </Text>
                        </View>
                    )}
                />

            </View>
            <DateTimePickerModal
                isVisible={isDatePickerVisible}
                mode="date"
                onConfirm={handleConfirm}
                onCancel={hideDatePicker}
            />
        </View>
    );
}

export default ActivityHistory;