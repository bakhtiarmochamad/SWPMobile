import React from 'react';
import {
  Text,
  View,
} from 'react-native';
import styles from '../../style/styles';
function ProfileInformation({ title,value}) {
  return (
    <View style={{ width:'50%',flexDirection:'column',gap:4,padding:10 }}>
        <Text style={styles.informationTitle}>{title}</Text>
        <Text style={styles.informationValue}>{value}</Text>
    </View>
  );
}

export default ProfileInformation;