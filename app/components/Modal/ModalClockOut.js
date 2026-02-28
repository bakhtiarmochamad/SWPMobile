import Geolocation from '@react-native-community/geolocation';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
    ScrollView,
    Text,
    Image,
    View,
    TouchableOpacity,
    Modal,
    PermissionsAndroid,
    AppState,
    Platform,
    Linking,
} from 'react-native';
import { ActivityIndicator, RadioButton } from 'react-native-paper';
import CameraPresence from '../screens/home/CameraPresence';
import axios from 'axios';
import moment from 'moment';
import Endpoint from '../../config/Endpoint';
import { getToken } from '../../config/Storage';
import Toast from 'react-native-toast-message';
import { promptForEnableLocationIfNeeded } from 'react-native-android-location-enabler';
import RNFS from 'react-native-fs';
import { Camera } from 'react-native-vision-camera';

function ModalClockOut({ visible, setVisible, clockOutClick, showNotifClockOut }) {
    const [showCamera, setShowCamera] = useState(false)
    const appState = useRef(AppState.currentState);
    const hasRequestedPermission = useRef(false);
    const cameraRef = useRef(null)
    const [photo, setPhoto] = useState(null)
    const [loading, setLoading] = useState(false)
    const [location, setLocation] = useState(false)
    const [locationName, setLocationName] = useState(null)
    const [session, setSession] = useState('camera')
    const [coordinateSave, setCoordinateSave] = useState({
        lat: -6.22924916411301,
        lng: 106.8536039863731
    })
    const [displayLocation, setDisplayLocation] = useState(null)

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
                console.log('isi status ', status)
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

    function getDistanceKm(
        lat1,
        lon1,
        lat2,
        lon2
    ) {
        const R = 6371; // Radius bumi dalam KM

        const dLat = (lat2 - lat1) * (Math.PI / 180);
        const dLon = (lon2 - lon1) * (Math.PI / 180);

        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * (Math.PI / 180)) *
            Math.cos(lat2 * (Math.PI / 180)) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return R * c; // hasil KM
    }

    useEffect(() => {
        if (!location) return; // biar nggak jalan kalau position masih null
        // console.log('location ', location)
        const jarak = getDistanceKm(coordinateSave.lat, coordinateSave.lng, location.coords.latitude, location.coords.longitude);
        // console.log('jarak ', jarak)
        if (jarak < 1) {
            setDisplayLocation("Mitramas Infosys Global")
        }
    }, [location]);

    const handleOpenPermission = () => {
        console.log('handleOpenPermission ')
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
        console.log('get location...');

        Geolocation.getCurrentPosition(
            position => {
                console.log('position success', position);
                getGeocoding(position);
            },
            error => {
                console.log('location error', error);

                Toast.show({
                    type: 'error',
                    text1: error.message,
                });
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
            });
        setLocation(position)
        setShowCamera(true);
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

    const clickClose = () => {
        setVisible(false)
    }

    const handleClockOut = async () => {
        console.log('handle clock out ')
        setLoading(true)
        let dataSend = new FormData()
        dataSend.append("lat", displayLocation ? String(coordinateSave?.lat) : String(location?.coords?.latitude));
        dataSend.append("long", displayLocation ? String(coordinateSave?.lng) : String(location?.coords?.longitude));
        const base64Image = await RNFS.readFile(photo.path, 'base64');
        dataSend.append("evidence", base64Image);
        console.log('url ', Endpoint.presence)
        axios.post(Endpoint.presence, dataSend,
            {
                headers: {
                    "Authorization": getToken(),
                    "Content-Type": "multipart/form-data",
                },
            }).then(res => {
                clockOutClick()
                setLoading(false)

            }).catch(error => {
                console.log('error ', error)
                console.log('ERROR STATUS:', error?.response?.status);
                console.log('ERROR DATA:', error?.response?.data);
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
                            showNotifClockOut ?
                                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                                    <Image source={require('../../../assets/icons/checkbox-circle-fill.png')} style={{ width: 100, height: 100 }} />
                                    <View style={{ width: 225 }}>
                                        <Text style={{ fontSize: 24, lineHeight: 28, fontWeight: '600', color: '#313131', marginTop: 30, textAlign: 'center' }}>Clock Out Berhasil</Text>
                                        <Text style={{ fontSize: 14, lineHeight: 20, fontWeight: '400', color: '#6B6B6B', marginTop: 10, textAlign: 'center' }}>Tetap semangat dan jangan lupa selalu jaga kesehatan!</Text>
                                    </View>
                                </View>
                                :
                                <ScrollView style={{ flex: 1, backgroundColor: 'white', paddingHorizontal: 20, paddingTop: Platform.OS === 'ios' ? 50 : 20 }}>
                                    <View style={{ flexDirection: 'row', gap: 10 }}>
                                        <TouchableOpacity activeOpacity={0.6} onPress={() => clickClose()}>
                                            <Image source={require('../../../assets/icons/close-fill.png')} style={{ width: 24, height: 24 }} />
                                        </TouchableOpacity>
                                        <Text style={styles.heading5}>Clock Out</Text>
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
                                            <Text style={styles.subTitleClockIn}>{displayLocation ? displayLocation : locationName ? locationName : '-'}</Text>
                                        </View>
                                        <View style={{ flexDirection: 'column', gap: 5 }}>
                                            <Text style={styles.titleClockIn}>Waktu Clock Out</Text>
                                            <View style={{ flexDirection: 'column', gap: 2 }}>
                                                <Text style={styles.subTitleClockIn}>{moment().format('HH:mm - dddd, DD MMMM YYYY')}</Text>
                                                <Text style={styles.subSubTitleClockIn}>SHIFT REGULAR (08:00 - 17:00)</Text>
                                            </View>
                                        </View>
                                        <TouchableOpacity onPress={() => handleClockOut()} activeOpacity={0.6} style={{ backgroundColor: '#1D1D1D', height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 100 }}>
                                            {
                                                loading ?
                                                    <ActivityIndicator />
                                                    :
                                                    <Text style={styles.textButton2}>Clock Out</Text>
                                            }
                                        </TouchableOpacity>
                                    </View>
                                </ScrollView>
                        }
                    </>
            }


        </Modal>
    );
}

export default ModalClockOut;