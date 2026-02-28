import React, { useState, useEffect, useRef } from 'react';
import {
  ScrollView,
  Text,
  Image,
  View,
  Platform,
} from 'react-native';
import styles from '../../../style/styles';
import moment from 'moment';
import ProfileInformation from '../../components/ProfileInformation';
import MenuSetting from '../../components/MenuSetting';
import { getToken, removeToken } from '../../config/Storage';
import Endpoint from '../../config/Endpoint';
import axios from 'axios';
import SkeletonProfileTop from '../../components/screens/profile/SkeletonProfileTop';
import SkeletonProfileInformation from '../../components/screens/profile/SkeletonProfileInformation';
import Toast from 'react-native-toast-message';

function Profile({ route,navigation }) {
  const [dataProfile, setDataProfile] = useState({
    name: null,
    email: null,
    nip: null,
    annual_leave: null,
    profile_image:null,
    joined_at: null,
    contract_until: null
  })
  const [loading, setLoading] = useState(false)
  const [menuImage, setMenuImage] = useState([
    require('../../../assets/icons/settings-fill.png'),
    require('../../../assets/icons/lock-fill.png'),
    require('../../../assets/icons/faq-icon.png'),
    require('../../../assets/icons/logout.png')
  ])

  useEffect(() => {
    getProfile()
  }, []);

  useEffect(() => {
    if(route.params) {
      if(route.params.update) {
        getProfile();
      }
    } 
  }, [route]);

  const getProfile = () => {
    setLoading(true)
    axios.get(Endpoint.detail_profile, { headers: { Authorization: getToken() } })
      .then((res) => {
        if (res.data.status == 200) {
          let dataget = res.data.data
          console.log('joined at ', dataget.employee)
          setDataProfile({
            ...dataProfile,
            name: dataget.name,
            nip: dataget.nip,
            email: dataget.email,
            profile_image:dataget.profile_image,
            annual_leave: dataget?.employee?.contract?.annual_leave? dataget.employee?.contract?.annual_leave+' Hari' : '-',
            joined_at: dataget?.employee?.join_at,
            contract_until: dataget?.employee?.contract?.contract_end_at
          })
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

  const clickSetting = () => {
    navigation.navigate('Setting')
  }

  const clickSecurity = () => {
    // Toast.show({
    //   type: 'success',
    //   text1: 'Hello',
    //   text2: 'This is some something 👋'
    // });
  }

  const clickFaqs = () => {
    navigation.navigate('Faq')
  }

  const clickLogout = () => {
    removeToken();
    navigation.replace('Auth')
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: 'white',paddingTop: Platform.OS === 'ios' ? 50 : 0 }}>
      <Text style={{ marginTop: 10, textAlign: 'center', color: '#1D1D1D', fontSize: 16, fontWeight: '500', lineHeight: 24 }}>Profil</Text>
      {
        loading ?
          <SkeletonProfileTop />
          :
          <View>
            <View style={{ marginTop: 30, alignItems: 'center' }}>
              {
                dataProfile?.profile_image ?
                <Image source={{ uri: `${Endpoint.cdn_url}${dataProfile?.profile_image?.link}` }} style={styles.profilePicture} />
                :
                <View style={styles.profilePicture}/>
              }
              
            </View>
            <View style={{ flexDirection: 'column', gap: 5, marginTop: 10, alignItems: 'center' }}>
              <Text style={styles.profileName}>{dataProfile.name}</Text>
              <Text style={styles.profileEmail}>{dataProfile?.email}</Text>
            </View>
          </View>
      }
      <View style={{ backgroundColor: '#F5F5F5', height: 10, width: '100%', marginTop: 10 }} />
      <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 }}>
        <Text style={styles.subheading2}>Informasi Umum</Text>
        {
          loading ?
            <SkeletonProfileInformation />
            :
            <>
              <View style={{ marginTop: 20, flexDirection: 'row', gap: 10 }}>
                <ProfileInformation title={'Nomor Pegawai'} value={dataProfile?.nip} />
                {/* <ProfileInformation title={'Jumlah Cuti'} value={dataProfile?.annual_leave} /> */}
                <ProfileInformation title={'Jumlah Cuti'} value={'-'} />
              </View>
              <View style={{ marginTop: 10, flexDirection: 'row', gap: 10 }}>
                {/* <ProfileInformation title={'Tanggal Bergabung'} value={dataProfile?.joined_at && dataProfile?.joined_at!='0000-00-00' ? moment(dataProfile?.joined_at).format('DD MMMM YYYY') :'-'} />
                <ProfileInformation title={'Kontrak Berakhir'} value={dataProfile?.contract_until && dataProfile?.contract_until!='0000-00-00' ? moment(dataProfile?.contract_until).format('DD MMMM YYYY') : '-'} /> */}
                <ProfileInformation title={'Tanggal Bergabung'} value={'-'} />
                <ProfileInformation title={'Kontrak Berakhir'} value={'-'} />
              </View></>
        }
      </View>
      <View style={{ backgroundColor: '#F5F5F5', height: 10, width: '100%', marginTop: 10 }} />
      <View style={{ flexDirection: 'column', gap: 5, padding: 20 }}>
        <MenuSetting title={'Pengaturan'} image_name={menuImage[0]} onPress={clickSetting} />
        {/* <MenuSetting title={'Keamanan'} image_name={menuImage[1]} onPress={clickSecurity} /> */}
        <MenuSetting title={'FAQs'} image_name={menuImage[2]} onPress={clickFaqs} />
        <MenuSetting title={'Keluar'} image_name={menuImage[3]} onPress={clickLogout} />
      </View>
      <View style={{ backgroundColor: '#F5F5F5', height: 10, width: '100%', marginTop: 10 }} />
      <View style={{ padding: 20, flexDirection: 'column', gap: 20 }}>
        <Text style={styles.subheading2}>Butuh Bantuan?</Text>
        <Text style={styles.textDisplayProfile}>Kamu dapat menghubungi kontak dibawah ini dengan mengirim pesan email atau telepon.</Text>
        <Text style={styles.textDisplay2}>help@mitrasolusi.group</Text>
        <Text style={styles.textDisplay2}>+62-21-831-4522</Text>
      </View>
    </ScrollView>
  );
}

export default Profile;