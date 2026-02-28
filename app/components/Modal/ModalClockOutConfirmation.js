import React, { useState, useEffect } from 'react';
import {
    ScrollView,
    Text,
    Image,
    View,
    TouchableOpacity,
    Modal,
    FlatList,
} from 'react-native';
import ModalClockOut from './ModalClockOut';
import axios from 'axios';
import Endpoint from '../../config/Endpoint';
import { getToken } from '../../config/Storage';
import moment from 'moment';
import ModalActivityDynamic from './ModalActivityDynamic';
import Toast from 'react-native-toast-message';
function ModalClockOutConfirmation({ visible, setVisible, setHasClockedIn }) {

    const [loading,setLoading] = useState(false)
    const [modalClockOut, setModalClockOut] = useState(false)
    const [showNotifClockOut, setShowNotifClockOut] = useState(false)
    const [dataActivity, setDataActivity] = useState([])
    const [modalAktivitas, setModalAktivitas] = useState(false)
    const [buttonAktivitasActive, setButtonAktivitasActive] = useState(false)
    const [loadingActivity, setLoadingActivity] = useState(false)
    const [dataDefaultActivity, setDataDefaultActivity] = useState(null)
    const [activityForm, setActivityForm] = useState(null)
    const [loadingDeleteActivity,setLoadingDeleteActivity] = useState(false)
    const [attendanceForm,setAttendanceForm] = useState({
        id:null,
        details:[]
    })
    useEffect(() => {
        getMainAndroid()
        getActivities()
    }, []);

    useEffect(() => {
        if (activityForm) {
          setButtonAktivitasActive(true)
        } else {
          setButtonAktivitasActive(false)
        }
      }, [activityForm]);

      const getMainAndroid = () => {
        setLoading(true)
        axios.get(Endpoint.get_main_android, { headers: { Authorization: getToken() } })
          .then((res) => {
            if (res.data.status == 200) {
              let dataget = res.data.data
              setAttendanceForm({
                ...attendanceForm,
                id: dataget.attendanceForm[0]?.id,
                details: dataget.attendanceForm[0]?.details
              })
            setLoading(false)
        }
          }).catch((err) => {
            if (err.response.status == 401) {
              // logout()
            }
            setLoading(false)
          });
      }

    const getActivities = () => {
        axios.get(Endpoint.get_activities, { headers: { Authorization: getToken() } })
            .then((res) => {
                if (res.data.status == 200) {
                    let dataget = res.data.data
                    if (dataget.attendance_activities.length > 0) {
                        setDataActivity(dataget.attendance_activities)
                    }
                }

            }).catch((err) => {
                console.log('error ', err)
                if (err.response.status == 401) {
                    // logout()
                }
            });
    }

    const editActivity = (data) => {
        setDataDefaultActivity(data)
        setButtonAktivitasActive(true)
        setModalAktivitas(true)
    }

    const addDataActivity = () => {
        const body = {
            attendance_form_id: attendanceForm?.id || 0,
            details: [{ key: attendanceForm.key, value: activityForm }],
        };
        setLoadingActivity(true)
        axios.post(Endpoint.add_activity, body,
            {
                headers: {
                    "Authorization": getToken(),
                },
            }).then(res => {
                setLoadingActivity(false)
                Toast.show({
                    type: 'success',
                    text1: 'Aktivitas berhasil ditambah',
                });
                getActivities()
                handleCancelActivity()

            }).catch(error => {
                Toast.show({
                    type: 'error',
                    text1: 'Aktivitas gagal ditambah, Cek Kembali data anda!',
                });
                setLoading(false)
            });

    }

    const updateActivity = (id) => {
        const body = {
          id: dataDefaultActivity.id,
          details: [{ key:dataDefaultActivity.key ,value:dataDefaultActivity.name }],
        };
        setLoadingActivity(true)
        axios.put(Endpoint.update_activity, body,
          {
              headers: {
                  "Authorization": getToken(),
              },
          }).then(res => {
            setLoadingActivity(false)
            Toast.show({
                type: 'error',
                text1: 'Aktivitas berhasil diupdate',
            });
            getActivities()
            handleCancelActivity()
    
          }).catch(error => {
              Toast.show({
                type: 'error',
                text1: 'Aktivitas gagal diupdate, Cek Kembali data anda!',
            });
              setLoading(false)
          });
      }


    const handleCancelActivity = () => {
        setModalAktivitas(false)
        setActivityForm(null)
        setDataDefaultActivity(null)
    }

    const clockOutClick = () => {
        setHasClockedIn(false)
        setShowNotifClockOut(true)
        setTimeout(function () {
            setShowNotifClockOut(false)
            setModalClockOut(false)
            setVisible(false)
        }, 3000);

    }

    const clickClose = () => {
        setVisible(false)
    }

    const Item = ({ id, time, name, data }) => (

        <TouchableOpacity onPress={() => editActivity(data)} style={{ padding: 12, borderWidth: 1, borderColor: '#D1D1D6', borderRadius: 10, gap: 12 }}>
            {data.details?.map((detail) => {
                const formDetail = attendanceForm.details?.find(
                    (form) => form.key === detail.key
                );
                const name = formDetail?.name;
                let value = detail.value;

                if (Array.isArray(detail.value)) {
                    const _clone = [...detail.value];
                    const _temp = _clone.map((val) => {
                        const _formDetail = formDetail?.list?.find(
                            (_, idx) => idx === Number(val)
                        );
                        return _formDetail;
                    });
                    value = _temp.join(", ");
                }

                return (
                    <Text style={styles.textDisplay2} key={detail.key} adjustsFontSizeToFit={false}>
                        {name}: <Text style={styles.textDisplay2}>{value}</Text>
                    </Text>
                );
            })}

            <Text style={[styles.textTimeActivity, { textAlign: 'right' }]}>Terakhir diperbarui {moment(time).format('HH:mm')}</Text>
        </TouchableOpacity>
    );
    
    const addActivityClick = () => {
        setModalAktivitas(true)
    }

    const deleteActivity = () => {
        setLoadingDeleteActivity(true)
        axios.delete(Endpoint.delete_activity+'?id='+dataDefaultActivity.id,
          {
            headers: {
              "Authorization": getToken(),
              "Content-Type": "application/json"
            },
          }).then(res => {
            setLoadingDeleteActivity(false)
            Toast.show({
                type: 'success',
                text1: 'Aktivitas berhasil dihapus',
            });
            getActivities()
            handleCancelActivity()
    
          }).catch(error => {
            Toast.show({
                type: 'error',
                text1: 'Hapus Aktivitas Gagal, Cek Kembali data anda!',
            });
            setLoadingDeleteActivity(false)
          });
      }

    return (
        <Modal style={{ margin: 0 }} visible={visible} animationType='fade'>
            <View style={{ flex: 1, backgroundColor: 'white', paddingHorizontal: 20,paddingTop: Platform.OS === 'ios' ? 50 : 20 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ backgroundColor: '#F3F3F3', paddingVertical: 5, paddingHorizontal: 10, borderRadius: 4, color: '#414141', fontSize: 14, fontWeight: '500', lineHeight: 16 }}>{moment().format('dddd , DD MMMM YYYY')}</Text>
                    <TouchableOpacity onPress={() => clickClose()}>
                        <Image source={require('../../../assets/icons/close-fill.png')} style={{ width: 24, height: 24 }} />
                    </TouchableOpacity>
                </View>
                <View style={{ marginTop: 20, flexDirection: 'column', gap: 20 }}>
                    <Text style={styles.headingClockOut}>Log aktivitas hari ini</Text>
                    <Text style={{ color: '#6D6C70', fontSize: 14, lineHeight: 20, fontWeight: '400' }}>Berikut adalah log aktivitas selama hari ini</Text>
                </View>
                <View style={{ height: '60%', marginTop: 30 }}>
                    {
                        dataActivity.length>0 ?
                            <FlatList
                                style={{}}
                                data={dataActivity}
                                ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
                                renderItem={({ item }) => <Item id={item.id} data={item} name={item.details[0].value} time={item.updated_at} />}
                                keyExtractor={item => item.id}
                            />
                            :
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                <Image source={require('../../../assets/icons/info.png')} style={{ width: 24, height: 24 }} />
                                <Text style={{ fontSize: 14, lineHeight: 20, fontWeight: '400', color: '#4D4D4D', marginTop: 10 }}>Belum ada aktivitas dimasukan</Text>
                            </View>
                    }
                </View>
                <View style={{ marginTop: 20, flexDirection: 'column', gap: 20 }}>
                    <TouchableOpacity onPress={() => setModalClockOut(true)} disabled={dataActivity.length>0 ? false : true} activeOpacity={0.6} style={{ height: 44, backgroundColor: '#FF6961', opacity: dataActivity.length>0 ? 1 : 0.5, alignItems: 'center', justifyContent: 'center', borderRadius: 100 }}>
                        <Text style={{ fontSize: 14, lineHeight: 24, fontWeight: '700', color: 'white' }}>Clock Out</Text>
                    </TouchableOpacity>
                    <TouchableOpacity activeOpacity={0.6} onPress={() => addActivityClick()} style={{ borderWidth: 1, borderColor: '#1D1D1D', height: 44, borderRadius: 100, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' }}>
                        <Text style={styles.textButtonAddActivity}>Tambah Aktivitas</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <ModalClockOut visible={modalClockOut} setVisible={setModalClockOut} clockOutClick={clockOutClick} showNotifClockOut={showNotifClockOut} />
            {
                modalAktivitas &&
                // <ModalActivity loadingDeleteActivity={loadingDeleteActivity} loadingActivity={loadingActivity} addDataActivity={addDataActivity} deleteActivity={deleteActivity} updateActivity={updateActivity} setDataDefault={setDataDefaultActivity} visible={modalAktivitas} setActivityForm={setActivityForm} handleCancelActivity={handleCancelActivity} dataDefault={dataDefaultActivity} buttonAktivitasActive={buttonAktivitasActive} />
                <ModalActivityDynamic getActivities={getActivities} handleCancelActivity={handleCancelActivity} formId={attendanceForm.id} attendanceForms={attendanceForm.details} dataDefault={dataDefaultActivity} setVisible={setModalAktivitas} visible={modalAktivitas} loadingDeleteActivity={loadingDeleteActivity} deleteActivity={deleteActivity} />
            }
        </Modal>
    );
}

export default ModalClockOutConfirmation;