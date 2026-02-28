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

function SkeletonHome({ }) {

    return (
        <SkeletonPlaceholder backgroundColor='#E1E9EE' highlightColor='#F2F8FC'>
            <View style={{ flexDirection:'column',gap:20,marginTop:20 }}>
            <View style={{ flexDirection:'row',gap:10,alignItems:'center' }}>
                <View style={{width:24,height:24,borderRadius:100}}/>
                <View style={{ width:'100%',height:20 }}></View>
            </View>
            <View style={{ width:'100%',height:150,borderRadius:10 }}/>
            <View style={{ flexDirection:'column',gap:10 }}>
                <View style={{borderRadius:10,height:30,width:'100%'}}/>
                <View style={{borderRadius:10,height:30,width:'100%'}}/>
                <View style={{borderRadius:10,height:30,width:'100%'}}/>
            </View>
            <View style={{height:74,width:'100%',borderRadius:10}}/>
            <View style={{borderRadius:5,height:119,width:'100%'}}/>
            </View>
            
        </SkeletonPlaceholder>
    );
}

export default SkeletonHome;
