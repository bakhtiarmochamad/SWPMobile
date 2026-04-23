import React, {  useState } from 'react';
import {
  Text,
  View,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import styles from '../../../../style/styles';
import { SafeAreaView,useSafeAreaInsets } from 'react-native-safe-area-context';
import { Camera, useCameraDevice, useCameraFormat } from 'react-native-vision-camera';
import Svg, { Path } from "react-native-svg";
import Geolocation from '@react-native-community/geolocation';
import axios from 'axios';
import { ArrowLeftIcon } from '../../CustomIcon';

function CameraPresence({ showCamera, clickClose, handleTakePicture, cameraRef }) {
  const [facing, setFacing] = useState('front')
  const insets = useSafeAreaInsets();
  const device = useCameraDevice(facing);
 const format = useCameraFormat(device,[
  { photoResolution:{width:1280, height:720} }
 ])
  return (
    <>
      {
        showCamera &&
        <Camera format={format} ref={cameraRef} device={device} isActive={showCamera}
          photo={true}
          style={{ flex: 1 }} />
      }
      {
        showCamera &&
        <SafeAreaView
          style={
            {
              backgroundColor: showCamera ? "transparent" : colors.black,
              flex: 1,
              width: "100%",
              height: "100%",
              position: "absolute",
              zIndex: 1,
            }}
        >
          <TouchableOpacity onPress={() => clickClose()} style={{ flexDirection: 'row', gap: 7, marginTop: insets.top + 10, marginHorizontal: 20 }}>
            <ArrowLeftIcon size={24} color={'white'} />
            <Text style={{ fontSize: 14, lineHeight: 24, fontWeight: '500', color: 'white' }}>Kembali</Text>
          </TouchableOpacity>
          <View style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            opacity: 0.75,
          }}>
            {/* <CameraPresence /> */}
          </View>
          <TouchableOpacity onPress={() => handleTakePicture()} activeOpacity={0.6} style={{ backgroundColor: 'white', borderRadius: 100, height: 44, justifyContent: 'center', alignItems: 'center', marginHorizontal: 20, marginBottom: 20 }}>
            <Text style={{ color: '#4D4D4D', fontSize: 14, lineHeight: 24, fontWeight: '600' }}>Ambil Foto</Text>
          </TouchableOpacity>
        </SafeAreaView>
      }
      {
        showCamera == false &&
        <View style={{
          flex: 1,
          justifyContent: 'center', alignItems: 'center'
        }}>
          <ActivityIndicator size={'large'} animating={!showCamera} />
          <Text style={styles.subheading1}>Please Wait..</Text>
        </View>
      }
    </>
  )

}

export default CameraPresence;