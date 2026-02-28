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

function SkeletonProfileInformation({ }) {

    return (
        <SkeletonPlaceholder>
            <View style={{ marginTop:30,flexDirection:'row',gap:10 }}>
                <View style={{width:'50%',height:50,borderRadius:5}}/>
                <View style={{width:'50%',height:50,borderRadius:5}}/>
            </View>
            <View style={{ marginTop:10,flexDirection:'row',gap:10 }}>
                <View style={{width:'50%',height:50,borderRadius:5}}/>
                <View style={{width:'50%',height:50,borderRadius:5}}/>
            </View>
        </SkeletonPlaceholder>
    );
}

export default SkeletonProfileInformation;
