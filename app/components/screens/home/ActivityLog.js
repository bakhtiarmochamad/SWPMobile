import React from 'react';
import {
    Text,
    Image,
    View,
    TouchableOpacity,
} from 'react-native';
import styles from '../../../../style/styles';
import { FlatList } from 'react-native-gesture-handler';
import moment from 'moment';
import colors from '../../../../style/colors';

function ActivityLog({ attendanceFormDetail, activity, addActivity, editActivity }) {
    const Item = ({ id, time, name, data }) => (

        <TouchableOpacity key={id} onPress={() => editActivity(data)} style={{ padding: 12, borderWidth: 1, borderColor: '#D1D1D6', borderRadius: 10, gap: 12 }}>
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
                    <Text style={{ color:colors.black_primary }} key={detail.key} adjustsFontSizeToFit={false}>
                        {name}: <Text style={styles.textDisplay2}>{value}</Text>
                    </Text>
                );
            })}

            <Text style={[styles.textTimeActivity, { textAlign: 'right' }]}>Terakhir diperbarui {moment(time).format('HH:mm')}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={{ marginTop: 20, flexDirection: 'column', gap: 10 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.subheading1}>Log Aktivitas</Text>
                {
                    activity.length>0 &&
                    <TouchableOpacity onPress={() => addActivity()} style={styles.buttonAddActivity}>
                    <Image source={require('../../../../assets/icons/add-fill.png')} style={{ width: 16, height: 16 }} />
                    <Text style={{ fontSize: 14, lineHeight: 24, fontWeight: '700', color: 'white' }}>Aktivitas</Text>
                </TouchableOpacity>
                }
            </View>

            {
                activity.length>0 ?
                    <FlatList
                        style={{}}
                        data={activity}
                        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
                        renderItem={({ item }) => <Item id={item.id} data={item} name={item.details[0].value} time={item.updated_at} />}
                        keyExtractor={item => item.id}
                    />
                    :
                    <View style={{ borderColor: '#F3F3F3', borderRadius: 10, borderWidth: 2, paddingVertical: 16, paddingHorizontal: 12 }}>
                        <Text style={styles.textCard}>Kamu belum memasukan aktivitas</Text>
                        <TouchableOpacity activeOpacity={0.6} onPress={() => addActivity()} style={{ marginTop: 5, gap: 5, flexDirection: 'row', alignItems: 'center' }}>
                            <Text style={styles.textButtonAktivitas}>Masukkan Aktivitasmu</Text>
                            <Image source={require('../../../../assets/icons/arrow-right-fill.png')} style={{ width: 16, height: 16 }} />
                        </TouchableOpacity>
                    </View>
            }
        </View>
    );
}

export default ActivityLog;