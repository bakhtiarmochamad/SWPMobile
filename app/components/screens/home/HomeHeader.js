import React from 'react';
import {
  Text,
  Image,
  View,
  TouchableOpacity,
} from 'react-native';
import styles from '../../../../style/styles';

function HomeHeader({ name,clickNotification }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 }}>
        <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
          <Image source={require('../../../../assets/icons/user-circle.png')} style={{ width: 24, height: 24 }} />
          <Text style={styles.textTitle1}>{name}</Text>
        </View>
        <TouchableOpacity onPress={()=>clickNotification()}>
          <Image source={require('../../../../assets/icons/notification-icon.png')} style={{ width: 24, height: 24 }} />
        </TouchableOpacity>
    </View>
  );
}

export default HomeHeader;