import React, { useState, useEffect, useRef } from 'react';
import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  RefreshControl,
  Platform
} from 'react-native';
import styles from '../../../style/styles';
import Menu from '../../components/Menu';
import moment from 'moment';
import ModalClockIn from '../../components/Modal/ModalClockIn';
import ModalClockOutConfirmation from '../../components/Modal/ModalClockOutConfirmation';
import HomeHeader from '../../components/screens/home/HomeHeader';
import PresenceCard from '../../components/screens/home/PresenceCard';
import ActivityLog from '../../components/screens/home/ActivityLog';
import Announcement from '../../components/screens/home/Announcement';
import ModalActivityDynamic from '../../components/Modal/ModalActivityDynamic';
import { getToken } from '../../config/Storage';
import Endpoint from '../../config/Endpoint';
import axios from 'axios';
import SkeletonHome from '../../components/screens/home/SkeletonHome';
import SkeletonAnnouncement from '../../components/screens/home/SkeletonAnnouncement';
import fonts from '../../../style/fonts';
import Toast from 'react-native-toast-message';
import { hasFeature, hasRole } from "../../config/AccessControl";

function Home({ navigation }) {
  const [activity, setActivity] = useState([])
  const [refreshing, setRefreshing] = useState(false);
  const [dataAnnouncement, setDataAnnouncement] = useState([])
  const [hasClockedIn, setHasClockedIn] = useState(false)
  const [dataPresenceCard, setDataPresenceCard] = useState({
    shift: 'REGULER',
    jam_masuk: '08:00',
    placement: null,
  })
  const [dataProfile, setDataProfile] = useState({
    userId: null,
    name: null
  })
  const [dataDefaultActivity, setDataDefaultActivity] = useState(null)
  const bottomSheetModalRef = useRef(null);
  const [activityForm, setActivityForm] = useState(null)
  const [buttonActive, setButtonActive] = useState(false)
  const [menuImage, setMenuImage] = useState([
    require('../../../assets/icons/checkbox-multiple-fill.png'),
    require('../../../assets/icons/time-fill.png'),
    require('../../../assets/icons/calendar-fill.png'),
    require('../../../assets/icons/more-fill.png')
  ])
  const [loadingAnnouncement, setLoadingAnnouncement] = useState(false)
  const [modalAktivitas, setModalAktivitas] = useState(false)
  const [buttonAktivitasActive, setButtonAktivitasActive] = useState(false)
  const [modeKerja, setModeKerja] = useState('1')
  const [modalClockIn, setModalClockIn] = useState(false)
  const [modalClockOut, setModalClockOut] = useState(false)
  const [modalClockOutConfirmation, setModalClockOutConfirmation] = useState(false)
  const [showNotifClockIn, setShowNotifClockIn] = useState(false)
  const [token, setToken] = useState(null)
  const [attendanceForm, setAttendanceForm] = useState({
    id: null,
    details: [],
  })
  const [loadingActivity, setLoadingActivity] = useState(false)
  const [loadingDeleteActivity, setLoadingDeleteActivity] = useState(false)
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    console.log('hasRRole ', hasRole('Super Admin'))
    if (token) {
      getMainAndroid()
      getAnnouncements()
    }
    else {
      getData()
    }

  }, [token]);

  useEffect(() => {
    if (hasClockedIn) {

      getActivities()
    }

  }, [hasClockedIn]);

  const onRefresh = () => {
    setRefreshing(true);

    // contoh simulasi fetch data
    setTimeout(() => {
      getMainAndroid()
      getAnnouncements()
      if (hasClockedIn) {
        getActivities()
      }
      setRefreshing(false);
    }, 1500);
  };

  const getData = async () => {
    // console.log('get data ')
    try {
      const value = getToken();
      // console.log('value ', value)
      if (value !== null && value != undefined) {
        setToken(value)
      }
    } catch (e) {
      // error reading value
      // console.log('error value token ', e)
    }
  };

  const getMainAndroid = () => {
    setLoading(true)
    axios.get(Endpoint.get_main_android, { headers: { Authorization: getToken() } })
      .then((res) => {
        if (res.data.status == 200) {
          let dataget = res.data.data
          setDataProfile({
            ...dataProfile,
            userId: dataget?.user?.id,
            name: dataget?.user?.name
          })
          if (dataget.last_check_in.check_in != dataget.last_check_in.check_out) {
            if (dataget.last_check_in.check_out) {
              setHasClockedIn(false)
            }
            else {
              setHasClockedIn(true)
            }
          } else {
            if (dataget.last_check_in.check_in == '0000-00-00 00:00:00' && dataget.last_check_in.check_out == '0000-00-00 00:00:00') {
              setHasClockedIn(false)
            } else {
              setHasClockedIn(true)
            }

          }
          setAttendanceForm({
            ...attendanceForm,
            id: dataget.attendanceForm[0]?.id,
            details: dataget.attendanceForm[0]?.details
          })
          getCurrentSchedule(dataget?.user?.id, dataget?.user?.company_name)
        }
        setLoading(false)

      }).catch((err) => {
        if (err.response.status == 401) {
          // logout()
        }
        setLoading(false)
      });
  }

  const getCurrentSchedule = (userId, companyName) => {
    axios.get(Endpoint.get_current_schedule + '?user_id=' + userId + '&date=' + moment().format('YYYY-MM-DD'), { headers: { Authorization: getToken() } })
      .then((res) => {
        if (res.data.status == 200) {
          let dataget = res.data.data
          setDataPresenceCard({
            ...dataPresenceCard,
            shift: dataget?.shift?.title,
            jam_masuk: dataget?.shift?.start_at,
            placement: companyName
          })
        }
      }).catch((err) => {
        if (err.response.status == 404) {
          setDataPresenceCard({
            ...dataPresenceCard,
            placement: companyName
          })
        }
        if (err.response.status == 401) {
          // logout()
        }
      });
  }

  const getAnnouncements = () => {
    setLoadingAnnouncement(true)
    axios.get(Endpoint.get_announcements + '?page=1&rows=3&order_by=publish_at&order_to=desc&keyword=&status=published', { headers: { Authorization: getToken() } })
      .then((res) => {
        if (res.data.status == 200) {
          let dataget = res.data.data
          if (dataget.data.length > 0) {
            setDataAnnouncement(dataget.data)
          }
        }
        setLoadingAnnouncement(false)
      }).catch((err) => {
        if (err.response.status == 401) {
          // logout()
        }
        setLoadingAnnouncement(false)
      });
  }

  const getActivities = () => {
    setLoading(true)
    axios.get(Endpoint.get_activities, { headers: { Authorization: getToken() } })
      .then((res) => {
        if (res.data.status == 200) {
          let dataget = res.data.data
          if (dataget.attendance_activities.length > 0) {
            if (dataget.attendance_activities.length > 3) {
              setActivity(dataget.attendance_activities.slice(0, 3))
            } else {
              setActivity(dataget.attendance_activities)
            }

          }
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
  useEffect(() => {
    if (activityForm) {
      setButtonActive(true)
    } else {
      setButtonActive(false)
    }
  }, [activityForm]);


  const editActivity = (data) => {
    setDataDefaultActivity(data)
    setButtonAktivitasActive(true)
    setModalAktivitas(true)
  }

  const deleteActivity = () => {
    setLoadingDeleteActivity(true)
    axios.delete(Endpoint.delete_activity + '?id=' + dataDefaultActivity.id,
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
          text1: 'Aktivitas gagal dihapus, cek kembali data anda!',
        });
        setLoadingDeleteActivity(false)
      });
  }


  const addActivity = () => {
    setModalAktivitas(true)
  }

  const handleCancelActivity = () => {
    setModalAktivitas(false)
    setActivityForm(null)
    setDataDefaultActivity(null)
  }

  const clickClockIn = () => {
    setModalClockIn(true)
  }


  const clickClockOut = () => {
    setModalClockOutConfirmation(true)
  }

  const checkClick = () => {
    if (hasClockedIn) {
      clickClockOut()
    } else {
      clickClockIn()
    }
  }
  const clockInClick = () => {
    setHasClockedIn(true)
    setShowNotifClockIn(true)
    getActivities()
    setTimeout(function () {
      setShowNotifClockIn(false)
      setModalClockIn(false)
    }, 3000);

  }


  useEffect(() => {
    if (activityForm) {
      setButtonAktivitasActive(true)
    } else {
      setButtonAktivitasActive(false)
    }
  }, [activityForm]);

  const clickPresence = () => {
    navigation.navigate('ActivityHistory')
  }

  const clickLeave = () => {
    navigation.navigate('LeaveList')
  }
  const clickLeaveApproval = () => {
    navigation.navigate('ApprovalLeaveList')
  }
  const clickOvertime = () => {
    navigation.navigate('OvertimeList')
  }

  const clickOvertimeApproval = () => {
    navigation.navigate('OvertimeApprovalList')
  }

  const clickNotification = () => {
    navigation.navigate('Notification')
  }

  const clickAttendanceCorrection = () => {
    navigation.navigate('AttendanceCorrection')
  }

  return (
    <ScrollView refreshControl={
      <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
    } style={{ flex: 1, backgroundColor: 'white',paddingTop: Platform.OS === 'ios' ? 50 : 0  }}>
      <View style={{ paddingHorizontal: 20 }}>
        {
          loading ?
            <SkeletonHome /> :
            <View>
              <HomeHeader clickNotification={clickNotification} name={dataProfile?.name} />
              <PresenceCard dataPresenceCard={dataPresenceCard} hasClockedIn={hasClockedIn} checkClick={checkClick} />

              {
                hasClockedIn &&
                <ActivityLog attendanceFormDetail={attendanceForm?.details} editActivity={editActivity} activity={activity} addActivity={addActivity} />
              }
              <View style={{ marginTop: 20, flexDirection: 'column', gap: 10 }}>
                <Text style={styles.subheading1}>Menu</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={{
                    backgroundColor: 'transparent', // ⭐ biar gak kayak kotak
                  }}
                  contentContainerStyle={{
                    flexDirection: 'row',
                    gap: 14,
                    paddingHorizontal: 10,
                    paddingVertical: 10
                  }}
                >

                  <Menu onPress={clickPresence} title={'Presensi'} image_name={menuImage[0]} />

                  <Menu onPress={clickLeave} title={'Cuti'} image_name={menuImage[2]} />
                  {/* {
                    (hasFeature('LEAVES_GET') || hasRole('Super Admin')) && <Menu onPress={clickLeaveApproval} title={'Approval Cuti'} image_name={menuImage[2]} />
                  } */}
                  
                  <Menu onPress={clickOvertime} title={'Overtime'} image_name={menuImage[1]} />
                  {/* {
                    (hasFeature('OVERTIMES_GET') || hasRole('Super Admin'))  && <Menu onPress={clickOvertimeApproval} title={'Approval'} image_name={menuImage[1]} />
                    
                  }
                   */}
                  {/* {
                     (hasFeature('AGENT_GET') || hasRole('Super Admin'))  && <Menu onPress={clickAttendanceCorrection} title={'Correction'} image_name={menuImage[1]} />
                  
                  } */}
                  
                </ScrollView>
              </View>
              <View style={{ marginTop: 20, flexDirection: 'column', gap: 10 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={styles.subheading1}>Pengumuman</Text>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Announcement')}
                    activeOpacity={0.6}
                  >
                    <Text style={{ fontSize: 14, fontFamily: fonts.regular, color: 'green' }}>Lainnya</Text>
                  </TouchableOpacity>
                </View>

                {
                  loadingAnnouncement ?
                    <SkeletonAnnouncement />
                    :
                    <Announcement dataAnnouncement={dataAnnouncement} />
                }


              </View>
            </View>
        }

      </View>
      {/* {
        modalAktivitas &&
        <ModalActivity loadingDeleteActivity={loadingDeleteActivity} loadingActivity={loadingActivity} addDataActivity={addDataActivity} deleteActivity={deleteActivity} updateActivity={updateActivity} setDataDefault={setDataDefaultActivity} visible={modalAktivitas} setActivityForm={setActivityForm} handleCancelActivity={handleCancelActivity} dataDefault={dataDefaultActivity} buttonAktivitasActive={buttonAktivitasActive} />
      } */}
      {
        modalAktivitas &&
        <ModalActivityDynamic getActivities={getActivities} handleCancelActivity={handleCancelActivity} formId={attendanceForm.id} attendanceForms={attendanceForm.details} dataDefault={dataDefaultActivity} setVisible={setModalAktivitas} visible={modalAktivitas} loadingDeleteActivity={loadingDeleteActivity} deleteActivity={deleteActivity} />
      }

      {
        modalClockIn &&
        <ModalClockIn token={token} visible={modalClockIn} showNotifClockIn={showNotifClockIn} setVisible={setModalClockIn} modeKerja={modeKerja} setModeKerja={setModeKerja} clockInClick={clockInClick} />
      }
      {
        modalClockOutConfirmation &&
        <ModalClockOutConfirmation attendanceForm={attendanceForm} setHasClockedIn={setHasClockedIn} visible={modalClockOutConfirmation} setVisible={setModalClockOutConfirmation} dataActivity={activity} />
      }

    </ScrollView>
  );
}

export default Home;