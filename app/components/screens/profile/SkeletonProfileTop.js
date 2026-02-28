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

function SkeletonProfileTop({ }) {

    return (
        <SkeletonPlaceholder>
            <View style={{ justifyContent:'center' }}>
                <View style={{width:80,height:80,borderRadius:40}}/>
                <View style={{ flexDirection:'column',gap:5,alignItems:'center' }}>
                    <View style={{ height:20,width:'70%' }}/>
                    <View style={{ height:20,width:'50%' }}/>
                </View>
            </View>
            
        </SkeletonPlaceholder>
    );
}

export default SkeletonProfileTop;
