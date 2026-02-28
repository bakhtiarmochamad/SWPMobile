import React from 'react';
import {
    Text,
    Image,
    View,
    FlatList,
} from 'react-native';
import styles from '../../../../style/styles';
import colors from '../../../../style/colors';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

function SkeletonNotification({ }) {

    return (
        <SkeletonPlaceholder>
            <View style={{ flexDirection:'column',gap:10,width:'100%',marginTop:20 }}>
                <View style={{width:'100%',height:20,borderRadius:8}}/>
                <View style={{width:'100%',height:20,borderRadius:8}}/>
                <View style={{width:'100%',height:20,borderRadius:8}}/>
                <View style={{width:'100%',height:20,borderRadius:8}}/>
                <View style={{width:'100%',height:20,borderRadius:8}}/>
            </View>
            
        </SkeletonPlaceholder>
    );
}

export default SkeletonNotification;
