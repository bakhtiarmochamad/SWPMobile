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
import RNBlobUtil from 'react-native-blob-util'

function LeaveDetail({ route, navigation }) {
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
        if (actionType === 'reject' && !note) {
            Alert.alert('Notes wajib diisi untuk reject');
            return;
        }
        try {
            setLoading(true);
            const token = await getToken();

            await axios.put(
                `${Endpoint.approveLeave}`,
                {
                    id: item?.id,
                    approve: actionType == 'approve' ? 1 : 0, // approve / reject
                    admin_notes: note,
                },
                {
                    headers: {
                        Authorization: `${token}`,
                    },
                }
            );
            Toast.show({
                type: 'success',
                text1: `${actionType == 'approve' ? "Aprrove" : "Reject"} Cuti Berhasil!`,
            });
            setShowModal(false);
            navigation.goBack(); // atau refresh list
        } catch (err) {
            console.log(err);
            Alert.alert('Gagal memproses cuti');
        } finally {
            setLoading(false);
            setNote('');
        }
    };

    const downloadFile = async (link,type) => {
  const fileName = link.split('/').pop();
  const url = "https://cdn.mig.id/" + link;
        let token = await getToken();
  RNBlobUtil.config({
    fileCache: true,
    addAndroidDownloads: {
      useDownloadManager: true,
      notification: true,
      mediaScannable: true,
      path: RNBlobUtil.fs.dirs.DownloadDir + '/' + fileName,
      description: `Downloading ${type=='approval' ? 'Approval' : 'Leave Form'} file`,
    },
  })
    .fetch('GET', url, {
      Authorization: `${token}`,
    })
    .then(() => {
      Alert.alert('Success', 'File downloaded');
    })
    .catch(err => {
      console.log('DOWNLOAD ERROR:', err);
      Alert.alert('Error', 'Download unsuccessful');
    });
};

    return (
        <View style={{ flex: 1, backgroundColor: 'white',paddingTop: Platform.OS === 'ios' ? 50 : 0  }}>
            <View style={{ marginHorizontal: 20 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <ArrowLeftIcon size={24} color={'black'} />
                    </TouchableOpacity>
                    <View style={{ flexDirection: 'column', gap: 2, alignItems: 'center' }}>
                        <Text style={styles.subheading1}>Leave Detail</Text>
                    </View>
                    <View />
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
                        Leave Date
                    </Text>

                    <Text
                        style={styles.isiDetail}
                    >
                        {moment(item?.start_date).format("DD MMMM YYYY") + " - " + moment(item?.end_date).format("DD MMMM YYYY")}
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
                        {item?.duration} Days
                    </Text>
                </View>
                <View style={{ flexDirection: "column", gap: 4, marginTop: 10 }}>
                    <Text
                        style={styles.labelDetail}
                    >
                        Leave Type
                    </Text>

                    <Text
                        style={styles.isiDetail}
                    >
                        {item?.type?.name}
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
                        Leave Form Approved by Manager
                    </Text>

                    {
                        item?.approval ?
                        <TouchableOpacity onPress={()=>downloadFile(item?.approval?.link,'approval')} >
                            <Text style={{ color: '#2563EB', fontWeight: '600' }}>
                                Download Approval Document
                            </Text>
                        </TouchableOpacity>
                        :
                         <Text
                        style={styles.isiDetail}
                    >
                        -
                    </Text>
                    }

                </View>
                <View style={{ flexDirection: "column", gap: 4, marginTop: 10 }}>
                    <Text
                        style={styles.labelDetail}
                    >
                        MIG Leave Form
                    </Text>

                    {
                        item?.document ?
                        <TouchableOpacity onPress={()=>downloadFile(item?.approval?.link,'form')}>
                            <Text style={{ color: '#2563EB', fontWeight: '600' }}>
                                Download Leave Form
                            </Text>
                        </TouchableOpacity>
                        :
                         <Text
                        style={styles.isiDetail}
                    >
                        -
                    </Text>
                    }
                </View>
                <View style={{ flexDirection: "column", gap: 4, marginTop: 10 }}>
                    <Text
                        style={styles.labelDetail}
                    >
                        Task Delegate
                    </Text>

                    <Text
                        style={styles.isiDetail}
                    >
                        {item?.delegate?.name ?? "-"}
                    </Text>
                </View>
                <View style={{ flexDirection: "column", gap: 4, marginTop: 10 }}>
                    <Text
                        style={styles.labelDetail}
                    >
                        Status
                    </Text>
                    {
                        console.log('item detail ', item)
                    }

                    {
                        renderStatus(item?.status)
                    }
                </View>
                <View style={{ flexDirection: "column", gap: 4, marginTop: 10 }}>
                    <Text
                        style={styles.labelDetail}
                    >
                        Admin Notes
                    </Text>

                    <Text
                        style={styles.isiDetail}
                    >
                        {item?.admin_notes ?? "-"}
                    </Text>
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
                            <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
                                {actionType === 'approve' ? 'Approve Leave' : 'Reject Leave'}
                            </Text>

                            <TextInput
                                value={note}
                                placeholderTextColor={colors.placeholder}
                                placeholder={'Input Notes'}
                                style={styles.textInputActivity}
                                multiline={true}
                                onChangeText={(e) => setNote(e)}
                                keyboardType={"default"}
                            />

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
                                    style={styles.submitButton}
                                    onPress={handleSubmitAction}
                                    disabled={loading || (actionType === 'reject' && !note)}
                                >
                                    <Text style={styles.submitText}>Submit</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>

            </ScrollView>

            {
                item?.status == 1 &&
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
                        <Text style={styles.cancelText}>Reject Leave</Text>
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
                        <Text style={styles.submitText}>Approve Leave</Text>
                    </TouchableOpacity>
                </View>
            }
        </View>
    );
}

export default LeaveDetail;