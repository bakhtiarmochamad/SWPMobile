import React, { useState, useEffect } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  View,
  TextInput,
  TouchableOpacity,
  Platform,
  ToastAndroid,
  Alert,
} from 'react-native';
import styles from '../../../style/styles';
import colors from '../../../style/colors';
import { setProfile, setToken } from '../../config/Storage';
import axios from 'axios';
import api from "../../config/api";
import Endpoint from '../../config/Endpoint';
function Login({ navigation }) {
  const [hidePassword, setHidePassword] = useState(true)
  const [loadingLogin, setLoadingLogin] = useState(false)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [buttonActive, setButtonActive] = useState(false)
  const [focus, setFocus] = useState({
    email: false,
    password: false
  })
  const loginAction = () => {
    if (email != '' && password != '') {
      loginProcess()
    } else {
      if (Platform.OS == 'android') {
        ToastAndroid.showWithGravity(
          'Email dan Password tidak boleh Kosong',
          ToastAndroid.SHORT,
          ToastAndroid.CENTER,
        );
      } else {
        Alert.alert('Email dan Password tidak boleh Kosong')
      }
    }
  }
  const loginProcess = async () => {
    setLoadingLogin(true);

    try {
      const dataSend = new FormData();
      dataSend.append("email", email);
      dataSend.append("password", password);

      const res = await api.post(
        Endpoint.auth_login,
        dataSend,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const token = res.data.data.token;
      setToken(token);

      const profileRes = await api.get(Endpoint.detail_profile);
      console.log('isi profile res ', profileRes.data.data)
      setProfile(profileRes.data.data);
      if (Platform.OS == 'android') {
        ToastAndroid.showWithGravity(
          'Login Sukses',
          ToastAndroid.SHORT,
          ToastAndroid.CENTER,
        );
      } else {
        Alert.alert('Login Sukses!')
      }
      navigation.replace("Tab");

    } catch (error) {
      console.log(error);
    } finally {
      setLoadingLogin(false);
    }
  };
  const storeData = async (value) => {
    try {
      setToken(value);
      navigation.replace('Tab')
    } catch (e) {
      // saving error
    }
  };

  useEffect(() => {
    if (email && password && validateEmail(email)) {
      setButtonActive(true)
    } else {
      setButtonActive(false)
    }
  }, [email, password]);

  const forgotPassword = () => {
    navigation.navigate('ForgotPassword')
  }

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  return (
    <View style={{ flex: 1, backgroundColor: 'white', paddingTop: 70, paddingHorizontal: 20 }}>
      <View style={{ marginBottom: 30 }}>
        <Text style={styles.heading3}>Masuk</Text>
      </View>
      <View style={{ flexDirection: 'column', gap: 10 }}>
        <Text style={styles.subheading}>Email</Text>
        <TextInput
          style={focus.email ? styles.textinputFocus : styles.textinput}
          onBlur={() => setFocus({
            ...focus,
            email: false
          })}
          onFocus={() => setFocus({
            ...focus,
            email: true
          })}
          onChangeText={(e) => setEmail(e)}
          placeholder="your@mail.com"
          placeholderTextColor={colors.placeholder}
        />
      </View>
      <View style={{ flexDirection: 'column', gap: 10, marginTop: 20 }}>
        <Text style={styles.subheading}>Kata Sandi</Text>
        <View style={{ flexDirection: 'row', height: 48, marginTop: 5, borderWidth: 1, borderRadius: 4, borderColor: focus.password ? colors.dark_night : '#E3E3E3' }}>
          <TextInput
            onBlur={() => setFocus({
              ...focus,
              password: false
            })}
            onFocus={() => setFocus({
              ...focus,
              password: true
            })}
            onChangeText={(e) => setPassword(e)}
            style={{ width: '90%', height: 48, paddingHorizontal: 12, paddingVertical: 4, color: colors.dark_night }}

            placeholder="Masukan Password"
            secureTextEntry={hidePassword}
            placeholderTextColor={colors.placeholder}
          />
          <View style={{ alignSelf: 'center', paddingRight: 12 }}>
            <TouchableOpacity onPress={() => setHidePassword(!hidePassword)}>
              {
                hidePassword ?
                  <Image source={require('../../../assets/icons/eye-off-fill.png')} style={{ width: 20, height: 20 }} />
                  :
                  <Text>Hide</Text>
              }
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={{ marginTop: 40 }}>
        <TouchableOpacity disabled={!buttonActive} activeOpacity={0.6} onPress={() => loginProcess()} style={[styles.buttonNormal, { backgroundColor: buttonActive ? colors.dark_night : '#8F8E94' }]}>
          {
            loadingLogin ?
              <ActivityIndicator />
              :
              <Text style={styles.textButton2}>
                Masuk
              </Text>
          }
        </TouchableOpacity>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20 }}>
        <TouchableOpacity onPress={() => forgotPassword()}>
          <Text style={styles.textButtonNoBorder}>Lupa Kata Sandi?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default Login;