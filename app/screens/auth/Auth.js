import React, { useState, useEffect } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    Image,
    View,
} from 'react-native';
import { getToken } from '../../config/Storage';
function Auth({ navigation }) {

    useEffect(() => {
        // 
        setTimeout(() => {
          getData()
        }, 4000);
    }, []);

    const getData = async () => {
        try {
          // removeToken()
          const value = getToken();
          if(value) {
            navigation.replace('Tab')
          } else {
            navigation.replace('Login')
          }
            
        } catch (e) {
          // error reading value
        }
      };

    return (
        <View style={{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'white'}}>
          <Image source={require('../../../assets/images/splash_screen.png')} style={{width:168,height:78}} />
        </View>
    );
}

export default Auth;