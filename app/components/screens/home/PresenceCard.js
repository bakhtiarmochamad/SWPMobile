import React from 'react';
import {
  Text,
  View,
} from 'react-native';
import styles from '../../../../style/styles';
import moment from 'moment';
import { TouchableOpacity } from 'react-native-gesture-handler';
function PresenceCard({ dataPresenceCard, hasClockedIn,checkClick }) {
  return (
    <>
    <View style={{ marginTop: 20, borderTopRightRadius: 10, borderTopLeftRadius: 10, borderWidth: 1, borderColor: '#0C0C0D0D', shadowColor: '#0C0C0D0D', shadowOpacity: 0.5, width: '100%', backgroundColor: 'white', paddingRight: 14, paddingBottom: 16 }}>
        {
          hasClockedIn &&
          <Text style={styles.statusPresenceCard}>Sedang Bekerja</Text>
        }
        <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center', marginTop: hasClockedIn  ? 10 : 15, paddingHorizontal: 14 }}>
          <Text style={styles.heading4black}>{moment().format('dddd')}</Text>
          <Text style={styles.textTitle2}>{moment().format('DD MMMM YYYY')}</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center', marginTop: 5, paddingHorizontal: 14 }}>
          <Text style={styles.textDisplay3}>{dataPresenceCard?.shift} {dataPresenceCard?.jam_masuk}</Text>
          <View style={{ backgroundColor: '#CCCCCC', borderRadius: 100, height: 4, width: 4 }} />
          <Text style={styles.textDisplay3}>{dataPresenceCard?.placement}</Text>
        </View>

      </View>
      <View style={[styles.bottomPresenceCard,{ backgroundColor: hasClockedIn ? '#FF6961' : '#3ABD60' }]}>
        <TouchableOpacity activeOpacity={0.6} onPress={() => checkClick()} style={{ alignSelf: 'flex-end', borderRadius: 100, height: 36, paddingHorizontal: 16, paddingVertical: 6, backgroundColor: 'white', opacity: 0.5 }}>
          <Text style={styles.textButton}>Clock { hasClockedIn ? 'Out' : 'In'}</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

export default PresenceCard;