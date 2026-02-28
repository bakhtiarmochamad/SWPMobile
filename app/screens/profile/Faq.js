import React, { useState } from 'react';
import {
    Platform,
    ScrollView,
    Text,
    View,
} from 'react-native';
import styles from '../../../style/styles';
import Header from '../../components/Header';
import { MinusIconFaq, PlusIconFaq } from '../../components/CustomIcon';
import { TouchableOpacity } from 'react-native-gesture-handler';

function Faq({ navigation }) {
    const [listData, setListData] = useState(
        [
            {
                id: 1,
                question: 'Apakah Mighty bisa digunakan pada sistem OS Android & IOS ?',
                answer: 'Iya bisa berjalan di kedua sistem OS tersebut.',
                status_show: false
            },
            {
                id: 2,
                question: 'Minimum OS Android / IOS yang berjalan untuk menggunakan Mighty ?',
                answer: 'Untuk Android Minimum OS Android 10, sedangkan untuk IOS minimum IOS versi 13.',
                status_show: false
            },
            {
                id: 3,
                question: 'Saat Absen menggunakan Mighty, apakah harus menggunakan kamera depan?',
                answer: 'Untuk absensi secara otomatis akan menampilkan kamera bagian depan dan tidak bisa di ubah ke posisi kamera belakang.',
                status_show: false
            },
            {
                id: 4,
                question: 'Apakah bisa melihat pengumuman informasi pada aplikasi?',
                answer: 'Bisa, karena informasi yang diberikan nantinya akan bisa diakses dan dibuka untuk informasi yang telah dikirim pada akun Mighty.',
                status_show: false
            },
            {
                id: 5,
                question: 'Shift kerja absen apakah akan didapat saat akan clock in?',
                answer: 'Setelah login, maka sistem akan menampilkan shift kerja dari masing-masing akun untuk melakukan absensi.',
                status_show: false
            },
            // {
            //     id: 6,
            //     question: 'Apakah bisa melakukan Pergantian password?',
            //     answer: 'untuk mengganti password bisa melalui menu saat login, dengan menekan tombol "Lupa Password", ikuti saja alurnya dan akan dipandu oleh sistem dan nantinya ada OTP yang dikirim ke email pengguna, pastikan email yang terdaftar itu valid dan bisa digunakan.',
            //     status_show: false
            // }

        ]
    )
    const leftClick = () => {
        navigation.goBack()
    }

    const showHide = (index, status) => {
        let datatemp = listData;
        datatemp[index].status_show = status == 'show' ? true : false
        setListData([...datatemp])
    }

    const Item = ({ index, id, question, answer, status_show }) => (
        <View style={{ flexDirection: 'column', gap: 20, paddingVertical: 20, borderBottomWidth: index == listData.length - 1 ? 0 : 1, borderBottomColor: '#F2F2F7' }}>
            <View style={{ flexDirection: 'row' }}>
                <View style={{ width: '90%' }}>
                    <Text style={styles.textQuestion}>{question}</Text>
                </View>
                <View style={{ width: '10%' }}>
                    {
                        status_show ?
                            <TouchableOpacity onPress={() => showHide(index, 'hide')}>
                                <MinusIconFaq />
                            </TouchableOpacity>
                            :
                            <TouchableOpacity onPress={() => showHide(index, 'show')}>
                                <PlusIconFaq />
                            </TouchableOpacity>
                    }
                </View>
            </View>
            {
                status_show &&
                <View>
                    <Text style={styles.textAnswer}>{answer}</Text>
                </View>
            }
        </View>
    );


    return (
        <View style={{ flex: 1, backgroundColor: 'white',paddingTop: Platform.OS === 'ios' ? 50 : 0  }}>
            <Header leftClick={leftClick} title={'Pertanyaan yang Sering Diajukan'} />
            <ScrollView style={{ paddingHorizontal: 20 }}>
                {listData.map((item,index) => (
                   <Item key={item.id} index={index} id={item.id} question={item.question} answer={item.answer} status_show={item.status_show}/>
                ))}
            </ScrollView>
        </View>
    );
}

export default Faq;