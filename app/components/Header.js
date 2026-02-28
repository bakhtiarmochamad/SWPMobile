import React from 'react';
import {
    Text,
    View,
    TouchableOpacity,
} from 'react-native';
import { ArrowLeftIcon } from './CustomIcon';
import styles from '../../style/styles';
function Header({ leftClick, title }) {
    return (
        <View style={{ padding: 20, flexDirection: 'row', justifyContent: 'space-between', borderBottomColor: '#F2F2F7', borderBottomWidth: 2 }}>
            <TouchableOpacity style={{width:'33.3%'}} onPress={() => leftClick()}>
                <ArrowLeftIcon size={24} color={'#1D1D1D'} />
            </TouchableOpacity>
            <View style={{width:'33.3%',alignItems:'center'}}>
            <Text style={styles.textTitle1}>{title}</Text>
            </View>
            <View style={{width:'33.3%'}} />
        </View>
    );
}

export default Header;
