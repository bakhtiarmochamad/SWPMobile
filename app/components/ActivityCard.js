import React from 'react';
import {
  Text,
  View,
} from 'react-native';
import moment from 'moment';
import { TouchableOpacity } from 'react-native-gesture-handler';
import styles from '../../style/styles';
function ActivityCard({ id, data, name, time, attendanceFormDetail }) {
  return (
    <View style={{ padding: 12, borderWidth: 1, borderColor: '#D1D1D6', borderRadius: 10, gap: 12 }}>
      {data.details?.map((detail) => {
        const formDetail = attendanceFormDetail?.find(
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
          <Text style={styles.textDisplay2} key={detail.key}  adjustsFontSizeToFit={false}>
            {name}: <Text style={styles.textDisplay2}>{value}</Text>
          </Text>
        );
      })}

      <Text style={[styles.textTimeActivity, { textAlign: 'right' }]}>Terakhir diperbarui {moment(time).format('HH:mm')}</Text>
    </View>
  )
}

export default ActivityCard;