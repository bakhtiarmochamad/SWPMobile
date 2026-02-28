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

function SkeletonAnnouncementList({ }) {

    return (
        <SkeletonPlaceholder>
            <View style={{ flexDirection:'column',gap:10,width:'100%',marginTop:20 }}>
                <View style={{width:'30%',height:20}}/>
                <View style={{width:'100%',height:80,borderRadius:10}}/>
            </View>
            <View style={{ flexDirection:'column',gap:10,width:'100%',marginTop:20 }}>
                <View style={{width:'30%',height:20}}/>
                <View style={{width:'100%',height:80,borderRadius:10}}/>
            </View>
            <View style={{ flexDirection:'column',gap:10,width:'100%',marginTop:20 }}>
                <View style={{width:'30%',height:20}}/>
                <View style={{width:'100%',height:80,borderRadius:10}}/>
            </View>
        </SkeletonPlaceholder>
    );
}

export default SkeletonAnnouncementList;
