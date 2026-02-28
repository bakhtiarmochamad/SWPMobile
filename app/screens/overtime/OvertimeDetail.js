import React, { useState, useEffect, useRef } from 'react';
import {
    Text,
    View,
    FlatList,
    TouchableOpacity,
    Modal,
    TextInput,
    Alert,
    Platform,
} from 'react-native';
import styles from '../../../style/styles';
import moment from 'moment';
import { ArrowLeftIcon, CalendarIcon } from '../../components/CustomIcon';
import Endpoint from '../../config/Endpoint';
import { getToken } from '../../config/Storage';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import Feather from 'react-native-vector-icons/Feather';
import { ActivityIndicator } from 'react-native-paper';
import Toast from 'react-native-toast-message';

function OvertimeDetail({ route, navigation }) {
    const { item } = route.params;
    const [loading, setLoading] = useState(false)
    const [actionType, setActionType] = useState(null); // 'approve' | 'reject'
    const [note, setNote] = useState('');
    const [showModal, setShowModal] = useState(false);

    const renderStatus = (status) => {
        return (
            <View
                style={{
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 12,
                    alignSelf: 'flex-start', // ⬅️ INI KUNCI
                    backgroundColor:
                        status == 1 ? '#FEF3C7' :
                            status == 2 ? '#DCFCE7' :
                                '#FEE2E2',
                }}
            >
                <Text
                    style={{
                        fontSize: 12,
                        fontWeight: 'bold',
                        color:
                            status == 1 ? "#92400E" :
                                status == 2 ? "#166534" :
                                    "#991B1B",
                    }}
                >
                    {status == 1 ? "Pending" : status == 2 ? "Accepted" : "Rejected"}
                </Text>
            </View>
        );
    };

    const handleSubmitAction = async () => {
        try {
            setLoading(true);
            const token = await getToken();

            await axios.put(
                `${Endpoint.approveOvertime}`,
                {
                    id: item?.id,
                    approve: actionType == 'approve' ? 1 : 0, // approve / reject
                },
                {
                    headers: {
                        Authorization: `${token}`,
                    },
                }
            );
            Toast.show({
                type: 'success',
                text1: `${actionType == 'approve' ? "Aprrove" : "Reject"} Overtime Berhasil!`,
            });
            setShowModal(false);
            navigation.goBack(); // atau refresh list
        } catch (err) {
            console.log(err);
            Alert.alert('Gagal memproses overtime');
        } finally {
            setLoading(false);
            setNote('');
        }
    };


    return (
        <View style={{ flex: 1, backgroundColor: 'white',paddingTop: Platform.OS === 'ios' ? 50 : 0  }}>
            <View style={{ marginHorizontal: 20 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <ArrowLeftIcon size={24} color={'black'} />
                    </TouchableOpacity>
                    <View style={{ flexDirection: 'column', gap: 2, alignItems: 'center' }}>
                        <Text style={styles.subheading1}>Overtime Detail</Text>
                    </View>
                    <View style={{ width: 24 }} />
                </View>
            </View>
            <ScrollView style={{ marginTop: 20, paddingHorizontal: 20, flexDirection: 'column', gap: 10 }}>

                <View style={{ flexDirection: "column", gap: 4 }}>
                    <Text
                        style={styles.labelDetail}
                    >
                        Requested by
                    </Text>

                    <Text
                        style={styles.isiDetail}
                    >
                        {item?.employee?.name} {item?.employee?.nip ? "(" + item?.employee?.nip + ")" : ""}
                    </Text>
                </View>
                <View style={{ flexDirection: "column", gap: 4, marginTop: 10 }}>
                    <Text
                        style={styles.labelDetail}
                    >
                        Issued Date
                    </Text>

                    <Text
                        style={styles.isiDetail}
                    >
                        {moment(item?.issued_date).format("DD MMMM YYYY")}
                    </Text>
                </View>
                <View style={{ flexDirection: "column", gap: 4, marginTop: 10 }}>
                    <Text
                        style={styles.labelDetail}
                    >
                       Overtime
                    </Text>

                    <Text
                        style={styles.isiDetail}
                    >
                        {moment(item?.start_at,"HH:mm:ss").format("HH:mm") + " - " + moment(item?.end_at,"HH:mm:ss").format("HH:mm") }
                    </Text>
                </View>
                <View style={{ flexDirection: "column", gap: 4, marginTop: 10 }}>
                    <Text
                        style={styles.labelDetail}
                    >
                        Duration
                    </Text>

                    <Text
                        style={styles.isiDetail}
                    >
                        {item?.duration} Hours
                    </Text>
                </View>
                <View style={{ flexDirection: "column", gap: 4, marginTop: 10 }}>
                    <Text
                        style={styles.labelDetail}
                    >
                        Project's Name
                    </Text>

                    <Text
                        style={styles.isiDetail}
                    >
                        {item?.project_name}
                    </Text>
                </View>
                 <View style={{ flexDirection: "column", gap: 4, marginTop: 10 }}>
                    <Text
                        style={styles.labelDetail}
                    >
                        Manajer's Name
                    </Text>

                    <Text
                        style={styles.isiDetail}
                    >
                        {item?.manager_name}
                    </Text>
                </View>
                <View style={{ flexDirection: "column", gap: 4, marginTop: 10 }}>
                    <Text
                        style={styles.labelDetail}
                    >
                        Notes
                    </Text>

                    <Text
                        style={styles.isiDetail}
                    >
                        {item?.notes ?? "-"}
                    </Text>
                </View>
                <View style={{ flexDirection: "column", gap: 4, marginTop: 10 }}>
                    <Text
                        style={styles.labelDetail}
                    >
                        Status
                    </Text>
                    {
                        console.log('item overtime detail ', item)
                    }
                    {
                        renderStatus(parseInt(item?.status_id))
                    }
                </View>
                <Modal
                    visible={showModal}
                    transparent
                    animationType="fade"
                >
                    <View
                        style={{
                            flex: 1,
                            backgroundColor: 'rgba(0,0,0,0.4)',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        <View
                            style={{
                                width: '85%',
                                backgroundColor: 'white',
                                borderRadius: 12,
                                padding: 16,
                                flexDirection: 'column',
                                gap: 20
                            }}
                        >
                            <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#BF4A40' }}>
                                {actionType === 'approve' ? 'Approve Overtime Request' : 'Reject Overtime Request'}
                            </Text>
                            <Text style={{ fontSize: 16, color: '#374151' }}>
                                Are you sure you want to{' '}
                                <Text style={{ fontWeight: '700' }}>
                                    {actionType === 'reject' ? 'reject' : 'approve'}
                                </Text>{' '}
                                <Text style={{ fontWeight: '700', fontSize: 16.5 }}>
                                    {item?.employee?.name}
                                </Text>{' '}
                                overtime request on{' '}
                                <Text style={{ fontWeight: '700', fontSize: 16.5 }}>
                                    {moment(item?.issued_date).format('DD MMMM YYYY')}{' '}
                                    {moment(item?.start_at, 'HH:mm:ss').format('HH:mm')} -{' '}
                                    {moment(item?.end_at, 'HH:mm:ss').format('HH:mm')}
                                </Text>
                                ?
                            </Text>



                            <View style={{ flexDirection: 'row', gap: 10 }}>
                                <TouchableOpacity
                                    style={styles.cancelButton}
                                    onPress={() => {
                                        setShowModal(false);
                                        setNote('');
                                    }}
                                >
                                    <Text>Cancel</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={[styles.submitButton, actionType == 'reject' && { backgroundColor: '#BF4A40' }]}
                                    onPress={handleSubmitAction}
                                    disabled={loading}
                                >
                                    <Text style={styles.submitText}>{actionType == 'approve' ? "Approve" : "Reject"}</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>

            </ScrollView>

            {
                item?.status_id == 1 &&
                <View style={styles.footer}>
                    <TouchableOpacity
                        style={styles.cancelButton}
                        onPress={() => {
                            setActionType('reject');
                            setShowModal(true);
                        }}
                        activeOpacity={0.7}
                    >
                        {
                            loading ? <ActivityIndicator color='white' style={{ marginRight: 8 }} /> :
                                <Feather name="x" size={18} color="#777" style={{ marginRight: 8 }} />
                        }
                        <Text style={styles.cancelText}>Reject Overtime</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        // disabled={!isFormValid}
                        style={[
                            styles.submitButton
                        ]}
                        onPress={() => {
                            setActionType('approve');
                            setShowModal(true);
                        }}
                        activeOpacity={0.8}
                    >
                        {
                            loading ? <ActivityIndicator color='white' style={{ marginRight: 8 }} /> :
                                <Feather name="check" size={18} color="#fff" style={{ marginRight: 8 }} />
                        }
                        <Text style={styles.submitText}>Approve Overtime</Text>
                    </TouchableOpacity>
                </View>
            }
        </View>
    );
}

export default OvertimeDetail;