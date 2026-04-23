import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
    ScrollView,
    Text,
    Image,
    View,
    TouchableOpacity,
    PermissionsAndroid,
    Modal,
    Platform,
    Linking,
    AppState,
} from 'react-native';
import { ActivityIndicator, RadioButton } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, useCameraDevice, useCameraFormat } from 'react-native-vision-camera';
import Svg, { Path } from "react-native-svg";
import Geolocation from '@react-native-community/geolocation';
import axios from 'axios';
import CameraPresence from '../screens/home/CameraPresence';
import Endpoint from '../../config/Endpoint';
import { getToken } from '../../config/Storage';
import moment from 'moment';
import Toast from 'react-native-toast-message';
import { promptForEnableLocationIfNeeded } from 'react-native-android-location-enabler';
import RNFS from 'react-native-fs';
import InAreaCard from '../InAreaCard';
import OutAreaCard from '../OutAreaCard';

function ModalClockIn({ visible, setVisible, modeKerja, setModeKerja, clockInClick, showNotifClockIn, token }) {
    const hasRequestedPermission = useRef(false);
    const appState = useRef(AppState.currentState);
    const [showCamera, setShowCamera] = useState(false)
    const [facing, setFacing] = useState('front')
    const cameraRef = useRef(null)
    const [loading, setLoading] = useState(false)
    const device = useCameraDevice(facing);
    const [photo, setPhoto] = useState(null)
    const [location, setLocation] = useState(false)
    const [loadingLocation, setLoadingLocation] = useState(false);
    const [locationName, setLocationName] = useState(null)
    const [session, setSession] = useState('camera')
     const [coordinateSave,setCoordinateSave] = useState({
    lat:-6.22924916411301,
    lng:106.8536039863731
  })
  const [loadingPosition, setLoadingPosition] = useState(false)
   const [displayLocation, setDisplayLocation] = useState(null)
   const [statusArea, setStatusArea] = useState(null)
   const [distance, setDistance] = useState(null);
    const [companyRadius, setCompanyRadius] = useState(null);
    const [penempatan,setPenempatan] = useState(null)
     const [checkInTime, setCheckInTime] = useState(null)
    const [evidenceFile, setEvidenceFile] = useState(null)
    const [locationCheckIn, setLocationCheckIn] = useState(null)

    useEffect(() => {
        const subscribe = AppState.addEventListener("change", (state) => {
            if (
                appState.current.match(/inactive|background/) &&
                state === "active" &&
                !hasRequestedPermission.current
            ) {
                requestAndroidCameraPermission();
            }
            appState.current = state;
        });

        return () => {
            subscribe.remove();
        };
    }, []);

    useEffect(() => {
        if (!location) return; // biar nggak jalan kalau position masih null
        console.log('location ', location)
        //   let data = {
        //   coords: {
        //     latitude: '-6.22924916411301',
        //     longitude: '106.8536039863731'
        //   }
        // }
        fetchDataWithPosition(location)
    }, [location]);

    useEffect(()=>{
        getProfile()
    },[]);

    const fetchDataWithPosition = (pos) => {
        setLoadingPosition(true);

        axios.post(
            Endpoint.checkRadius,
            {
                lat: pos.coords.latitude,
                long: pos.coords.longitude,
            },
            {
                headers: {
                    Authorization: getToken(),
                    Accept: "application/json",
                },
            }
        )
            .then((res) => {
                console.log('hasilnya ',res)
                if (res.data.data.status.includes("IN_RANGE")) {
                    setStatusArea("in area")
                } else {
                    setStatusArea("out area")
                }

                setDistance(res.data.data.distance);
                setCompanyRadius(res.data.data.company_radius);
            })
            .catch((err) => {
                console.log("error", err);

                if (err.response?.status === 401) {
                    // logout()
                }
            })
            .finally(() => {
                setLoadingPosition(false);
            });
    };

    
    useEffect(() => {
        requestAndroidCameraPermission();
    }, []);

      const requestAndroidCameraPermission = useCallback(async () => {
            try {
                if (Platform.OS === 'android') {
                    const permissionGranted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA, {
                        title: 'Migsys Mobile',
                        message:
                            'Need Permission Camera',
                        buttonNegative: 'Deny',
                        buttonPositive: 'Allow',
                    });
                    // then access permission status
                    if (PermissionsAndroid.RESULTS.GRANTED === 'granted') {
                        requestLocationPermission()
                        // permissons have been accepted - update a useState() here or whatever your usecase is :)
                    } else {
                        Toast.show({
                            type: 'error',
                            text1: 'Aplikasi memerlukan izin kamera untuk dapat melanjutkan',
                        });
                        handleOpenPermission()
                    }
                } else {
                    const status = await Camera.requestCameraPermission();
                    setShowCamera(status === 'granted');
                    if (status === 'granted') {
                        requestLocationPermission()
                        // permissons have been accepted - update a useState() here or whatever your usecase is :)
                    } else {
                        Toast.show({
                            type: 'error',
                            text1: 'Aplikasi memerlukan izin kamera untuk dapat melanjutkan',
                        });
                        handleOpenPermission()
                    }
                }
            } catch (err) {
                console.warn(err);
            }
        }, []);

    const handleOpenPermission = () => {
        hasRequestedPermission.current = false;
        if (Platform.OS === "ios") {
            Linking.openURL("app-settings:");
        } else {
            Linking.openSettings();
        }
    };

     const requestLocationPermission = async () => {
        try {
            if (Platform.OS === 'android') {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                );

                if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                    handleGetLocation();
                } else {
                    handleOpenPermission();
                }
            } else {
                // ✅ iOS (tanpa parameter)
                Geolocation.requestAuthorization();

                setTimeout(() => {
                    handleGetLocation();
                }, 500);
            }
        } catch (error) {
            console.log('Location permission error:', error);
        }
    };
    async function handleEnabledPressed() {
        if (Platform.OS === 'android') {
            try {
                const enableResult = await promptForEnableLocationIfNeeded();
                if (enableResult == 'enabled') {
                    handleGetLocation()
                }
            } catch (error) {
                if (error instanceof Error) {
                    Toast.show({
                        type: 'error',
                        text1: 'You must enable gps before use this feature!',
                    });
                    setVisible(false)
                }
            }
        }
    }
    const handleGetLocation = () => {
        if (loadingLocation) return;
         setLoadingLocation(true)
        Geolocation.getCurrentPosition(
            position => {
                console.log('position success', position);
                getGeocoding(position);
                setLoadingLocation(false)
                // setLocation(position)
            },
            error => {
                console.log('location error', error);

                Toast.show({
                    type: 'error',
                    text1: error.message,
                });
                setLoadingLocation(false)
            },
            {
                enableHighAccuracy: true, // WAJIB TRUE untuk iOS
                timeout: 15000,
                maximumAge: 10000,
            },
        );
    };

    const getGeocoding = (position) => {
        axios.get("https://nominatim.openstreetmap.org/reverse?lat=" + position.coords.latitude + "&lon=" + position.coords.longitude + "&format=json", {
            headers: {
                "User-Agent": "CCC",
            }
        })
            .then((res) => {
                setLocationName(res.data.display_name)

            }).catch((err) => {
                Toast.show({
                    type: 'error',
                    text1: 'Error get location name ' + err,
                });
                setVisible(false)
            });
        setLocation(position)
        setShowCamera(true);
    }

    const getProfile = () => {
    // setLoading(true)
    axios.get(Endpoint.detail_profile, { headers: { Authorization: getToken() } })
      .then((res) => {
        if (res.data.status == 200) {
          let dataget = res.data.data
          // console.log('joined at ', dataget)
          setPenempatan(dataget?.company?.name)
        }
        // setLoading(false)

      }).catch((err) => {
        console.log('error ', err)
        if (err.response.status == 401) {
          // logout()
        }
        // setLoading(false)
      });
  }

    const clickClose = () => {
        setVisible(false)
        setShowCamera(false)
    }
    const handleTakePicture = async () => {

        const _photo = await cameraRef.current?.takePhoto();
        if (!_photo) {
            Toast.show({
                type: 'error',
                text1: 'Gagal Mengambil Foto',
            });
            return;
        }
        setPhoto(_photo)
        setSession('presence')

    };

    const handleClockIn = async () => {
        setLoading(true)
        const formData = new FormData()
        formData.append("lat",displayLocation ? String(coordinateSave?.lat): String(location?.coords?.latitude));
        formData.append("long",displayLocation ? String(coordinateSave?.lng): String(location?.coords?.longitude));
        formData.append("wfo", modeKerja);
        const filePath = Platform.OS === 'ios' ? photo.path.replace('file://', '') : photo.path;
        const base64Image = await RNFS.readFile(filePath, 'base64');
        formData.append("evidence", base64Image);
  //         formData.append("evidence", {
  //   uri: Platform.OS === 'ios' ? photo.path : 'file://' + photo.path,
  //   type: 'image/jpeg',
  //   name: 'photo.jpg',
  // });
  console.log('url ',Endpoint.presence)
        axios.postForm(Endpoint.presence, {
           lat: displayLocation ? String(coordinateSave?.lat) : String(location?.coords?.latitude),
        long: displayLocation ? String(coordinateSave?.lng) : String(location?.coords?.longitude),
        wfo:modeKerja,
        evidence: base64Image,
        },
            {
                headers: {
                    "Authorization": token,
                    Accept: 'application/json',
                    'Content-Type': 'application/json'
                },
                // validateStatus: () => true,

            }).then(res => {
                console.log('hasilnya ',res)
                setCheckInTime(moment(res.data.data.check_in).format('DD MMMM YYYY, HH:mm'))
                // setEvidenceFile(res.data.data.evidence[0].link)
                const text = res.data.data.range_status_check_in;
const result = text.replace("IN_RANGE", "").trim();
setLocationCheckIn(result)
                clockInClick()
                setLoading(false)

            }).catch(error => {
              console.log('Error Full:', error);
                  console.log('Error Axios:', error.response?.data); // <— penting
//   console.log('Status:', error.response?.status);
                Toast.show({
                    type: 'error',
                    text1: 'Clock In Gagal, Cek Kembali data anda!',
                });
                setLoading(false)
            });

    }

    return (
       <Modal style={{ margin: 0, }} visible={visible} animationType='fade'>
            {
                session == 'camera' ?
                    <CameraPresence showCamera={showCamera} cameraRef={cameraRef} clickClose={clickClose} handleTakePicture={handleTakePicture} />
                    :
                    <>
                        {
                            showNotifClockIn ?
                                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                                    <Image
                                        source={require('../../../assets/icons/checkbox-circle-fill.png')}
                                        style={{ width: 100, height: 100 }}
                                    />

                                    <View style={{ width: 225 }}>
                                        <Text
                                            style={{
                                                fontSize: 24,
                                                lineHeight: 28,
                                                fontWeight: '600',
                                                color: '#313131',
                                                marginTop: 30,
                                                textAlign: 'center',
                                            }}
                                        >
                                            Clock In Berhasil
                                        </Text>

                                        {/* Jam */}
                                        <Text
                                            style={{
                                                fontSize: 16,
                                                fontWeight: '500',
                                                color: '#313131',
                                                marginTop: 10,
                                                textAlign: 'center',
                                            }}
                                        >
                                            {checkInTime}
                                        </Text>
                                        {
                                            evidenceFile &&
                                            <Image
                                                source={{ uri: `${Endpoint.cdn_url}${evidenceFile}` }}
                                                style={{
                                                    width: "100%",
                                                    aspectRatio: 1 / 1,
                                                    borderRadius: 10,
                                                    resizeMode: "contain",
                                                }}
                                            />
                                        }

                                        {/* Lokasi */}
                                        <Text
                                            style={{
                                                fontSize: 14,
                                                color: '#6B6B6B',
                                                marginTop: 4,
                                                textAlign: 'center',
                                            }}
                                        >
                                            Lokasi: {locationCheckIn}
                                        </Text>

                                        <Text
                                            style={{
                                                fontSize: 14,
                                                lineHeight: 20,
                                                fontWeight: '400',
                                                color: '#6B6B6B',
                                                marginTop: 14,
                                                textAlign: 'center',
                                            }}
                                        >
                                            Ayo mulai bekerja dan jangan lupa untuk mengisi aktivitas!
                                        </Text>
                                    </View>
                                </View>
                                :
                                <View style={{ flex: 1, backgroundColor: 'white' }}>
                                    <ScrollView style={{ flex: 1, paddingHorizontal: 20, paddingTop: Platform.OS=='ios' ? 50: 20 }}>
                                        <View style={{ flexDirection: 'row', gap: 10 }}>
                                            <TouchableOpacity activeOpacity={0.6} onPress={() => clickClose()}>
                                                <Image source={require('../../../assets/icons/close-fill.png')} style={{ width: 24, height: 24 }} />
                                            </TouchableOpacity>
                                            <Text style={styles.heading5}>Clock In</Text>
                                        </View>
                                        <View style={{ flexDirection: 'column', gap: 20, marginTop: 30 }}>
                                            <View style={{ flexDirection: 'column', gap: 5 }}>
                                                <Text style={styles.titleClockIn}>Bukti Kehadiran</Text>
                                                {
                                                    photo ?
                                                        <Image source={{ uri: 'file://' + photo?.path }} style={{ width: 100, height: 100, borderRadius: 10 }} />
                                                        :
                                                        <Image source={require('../../../assets/images/foto-profile.jpg')} style={{ width: 100, height: 100, borderRadius: 10 }} />
                                                }

                                            </View>
                                            <View style={{ flexDirection: 'column', gap: 5 }}>
                                                <Text style={styles.titleClockIn}>Lokasi Presensi</Text>
                                                {
                                                    statusArea == 'in area' && <InAreaCard jarak={distance} />
                                                }
                                                {
                                                    statusArea == 'out area' &&
                                                    <OutAreaCard jarak={distance} radius={companyRadius} loading={loadingLocation} clickRefresh={handleGetLocation} />
                                                }
                                                <Text style={styles.subTitleClockIn}>{displayLocation ? displayLocation : locationName ? locationName : '-'}</Text>
                                            </View>
                                            {/* <View style={{ flexDirection: 'column', gap: 5 }}>
                                            <Text style={styles.titleClockIn}>Waktu Presensi</Text>
                                            <View style={{ flexDirection: 'column', gap: 2 }}>
                                                <Text style={styles.subTitleClockIn}>{moment().format('HH:mm - dddd, DD MMMM YYYY')}</Text>
                                                <Text style={styles.subSubTitleClockIn}>SHIFT REGULAR (08:00 - 17:00)</Text>
                                            </View>
                                        </View> */}
                                            <View style={{ flexDirection: 'column', gap: 5 }}>
                                                <Text style={styles.titleClockIn}>Penempatan</Text>
                                                <Text style={styles.subTitleClockIn}>{penempatan ?? '-'}</Text>
                                            </View>
                                            {
                                                statusArea == 'in area' &&
                                                <View style={{ flexDirection: 'column', gap: 5 }}>
                                                    <Text style={styles.titleClockIn}>Keterangan Kerja</Text>
                                                    <View style={{ flexDirection: 'row' }}>
                                                        <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center', width: '50%' }}>
                                                            <RadioButton
                                                                value="1"
                                                                status={modeKerja === '1' ? 'checked' : 'unchecked'}
                                                                onPress={() => setModeKerja('1')}
                                                            />
                                                            <Text style={styles.textDisplayModeKerja}>WFO</Text>
                                                        </View>
                                                        <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center', width: '50%' }}>
                                                            <RadioButton
                                                                value="0"
                                                                status={modeKerja === '0' ? 'checked' : 'unchecked'}
                                                                onPress={() => setModeKerja('0')}
                                                            />
                                                            <Text style={styles.textDisplayModeKerja}>WFH</Text>
                                                        </View>
                                                    </View>
                                                </View>
                                            }

                                        </View>
                                    </ScrollView>
                                    <View
                                        style={{
                                            padding: 20,
                                        }}
                                    ><TouchableOpacity disabled={
                                        statusArea !== 'in area' ||
                                        !photo ||
                                        loading
                                    } onPress={() => handleClockIn()} activeOpacity={0.6} style={{
                                        backgroundColor: statusArea !== 'in area' || !photo || loading
                                            ? '#BDBDBD'
                                            : '#1D1D1D', height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 100
                                    }}>
                                            {
                                                loading ?
                                                    <ActivityIndicator />
                                                    :
                                                    <Text style={styles.textButton2}>Clock In</Text>
                                            }
                                        </TouchableOpacity></View>

                                </View>

                        }
                    </>
            }


        </Modal>
    );
}

export default ModalClockIn;