import React, { useState, useEffect, useRef } from 'react';
import {
    Text,
    View,
    Platform,
    TouchableOpacity,
    TextInput,
    Image,
    ScrollView,
    Alert,
} from 'react-native';
import styles from '../../../style/styles';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { Dropdown } from 'react-native-element-dropdown';
import { ArrowDown } from '../../components/CustomIcon';
import colors from '../../../style/colors';
import { pick, types } from '@react-native-documents/picker';
import Feather from 'react-native-vector-icons/Feather';
import { getToken } from '../../config/Storage';
import Endpoint from '../../config/Endpoint';
import axios from 'axios';
import Toast from 'react-native-toast-message';
import { ActivityIndicator } from 'react-native-paper';
import RNFS from 'react-native-fs';
import RNBlobUtil from 'react-native-blob-util'
import moment from 'moment';

function ApplyOvertime({ navigation }) {
    const [notes, setNotes] = useState('');
    const [projectName, setProjectName] = useState('');
    const [managerName, setManagerName] = useState('');
    const [loading, setLoading] = useState(false)
    const [isStartVisible, setStartVisible] = useState(false);
    const [isEndVisible, setEndVisible] = useState(false);

    const [startOvertime, setStartOvertime] = useState(null);
    const [endOvertime, setEndOvertime] = useState(null);
    const isFormValid =
        startOvertime && endOvertime && projectName && managerName;

    const handleApplyOvertime = async () => {
        console.log('isinya aopi ', Endpoint.apply_overtime)
        if (!startOvertime || !endOvertime) {
            Alert.alert("Error", "Start & End overtime wajib diisi");
            return;
        }

        const isValidOvertime = moment(endOvertime).isAfter(startOvertime);

        if (!isValidOvertime) {
            Alert.alert(
                "Error",
                "End overtime harus lebih besar dari start overtime"
            );
            return;
        }
        setLoading(true);

        let formData = new FormData();
        formData.append("manager_name", managerName);
        formData.append("project_name", projectName);
        formData.append("start_at", moment(startOvertime).format("HH:mm"));
        formData.append("end_at", moment(endOvertime).format("HH:mm"));
        if (notes) {
            formData.append("notes", notes);
        }

        const payload = {
  manager_name: managerName,
  project_name: projectName,
  start_at: moment(startOvertime).format("HH:mm"),
  end_at: moment(endOvertime).format("HH:mm"),
  notes: notes ?? null,
};

        console.log('isinya formdata ', formData)
console.log('isinya payload ', payload)
        axios({
            method: 'post',
            url: Endpoint.apply_overtime,
            data: payload,
            headers: {
                "Authorization": getToken(),
            }
        }).then(res => {
            setLoading(false)
            Toast.show({
                type: 'success',
                text1: 'Ajukan Overtime berhasil',
            });
            navigation.goBack()

        }).catch(error => {
            console.log('Error Axios:', error); // <— penting
            Toast.show({
                type: 'error',
                text1: 'Ajukan Overtime gagal',
            });
            setLoading(false)
        });

    };



    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <ScrollView>
                <View style={{ marginHorizontal: 20, paddingBottom: 10, marginBottom: 20 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, paddingTop: 20 }}>
                        <Text style={styles.titleModal}>Apply Overtime</Text>
                        <TouchableOpacity onPress={() => navigation.goBack()}>
                            <Image source={require('../../../assets/icons/close-fill.png')} style={{ width: 24, height: 24 }} />
                        </TouchableOpacity>

                    </View>
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>
                            Overtime Range<Text style={{ color: 'red' }}> *</Text>
                        </Text>

                        <View style={{ flexDirection: 'row', gap: 8 }}>
                            {/* Start Date */}
                            <TouchableOpacity
                                style={[styles.dateInput, !startOvertime && styles.placeholderBorder]}
                                onPress={() => setStartVisible(true)}
                                activeOpacity={0.7}
                            >
                                <Text style={startOvertime ? styles.inputText : styles.placeholderText}>
                                    {startOvertime ? moment(startOvertime).format("HH:mm") : 'Start Overtime'}
                                </Text>
                            </TouchableOpacity>

                            {/* End Date */}
                            <TouchableOpacity
                                style={[
                                    styles.dateInput,
                                    !startOvertime && { backgroundColor: '#f2f2f2' },
                                ]}
                                onPress={() => setEndVisible(true)}
                                disabled={!startOvertime}
                                activeOpacity={0.7}
                            >
                                <Text style={endOvertime ? styles.inputText : styles.placeholderText}>
                                    {endOvertime ? moment(endOvertime).format("HH:mm") : 'Finish Overtime'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <DateTimePickerModal
                        isVisible={isStartVisible}
                        mode="time"
                        is24Hour={true}
                        onConfirm={(date) => {
                            setStartOvertime(date);
                            setStartVisible(false);
                        }}
                        onCancel={() => setStartVisible(false)}
                    />

                    <DateTimePickerModal
                        isVisible={isEndVisible}
                        mode="time"
                        is24Hour={true}
                        onConfirm={(date) => {
                            setEndOvertime(date);
                            setEndVisible(false);
                        }}
                        onCancel={() => setEndVisible(false)}
                    />
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>Project's Name<Text style={{ color: 'red' }}> *</Text></Text>
                        <View>
                            <TextInput
                                value={projectName}
                                placeholderTextColor={colors.placeholder}
                                placeholder={`Input Project's Name`}
                                style={styles.textinput}
                                // multiline={true}
                                onChangeText={(e) => setProjectName(e)}
                                keyboardType={"default"}
                            />
                        </View>
                    </View>
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>Manager's Name<Text style={{ color: 'red' }}> *</Text></Text>
                        <View>
                            <TextInput
                                value={managerName}
                                placeholderTextColor={colors.placeholder}
                                placeholder={`Input Manager's Name`}
                                style={styles.textinput}
                                // multiline={true}
                                onChangeText={(e) => setManagerName(e)}
                                keyboardType={"default"}
                            />
                        </View>
                    </View>
                    <View style={{ flexDirection: 'column', gap: 5, marginBottom: 20 }}>
                        <Text style={styles.subheading2}>Notes</Text>
                        <View>
                            <TextInput
                                value={notes}
                                placeholderTextColor={colors.placeholder}
                                placeholder={'Input Reason for taking overtime'}
                                style={styles.textInputActivity}
                                multiline={true}
                                onChangeText={(e) => setNotes(e)}
                                keyboardType={"default"}
                            />
                        </View>
                    </View>

                </View>
            </ScrollView>
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                >
                    <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    disabled={!isFormValid}
                    style={[
                        styles.submitButton,
                        !isFormValid && { backgroundColor: '#a5d6a7' },
                    ]}
                    onPress={() => handleApplyOvertime()}
                    activeOpacity={0.8}
                >
                    {
                        loading ? <ActivityIndicator size={'small'} color='white' style={{ marginRight: 8 }} /> :
                            <Feather name="check" size={18} color="#fff" style={{ marginRight: 8 }} />
                    }
                    <Text style={styles.submitText}>Add Request</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default ApplyOvertime;