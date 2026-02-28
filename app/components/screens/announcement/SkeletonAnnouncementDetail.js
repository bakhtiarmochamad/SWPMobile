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

function SkeletonAnnouncementDetail({ }) {

    return (
        <SkeletonPlaceholder>
            <View style={{ flexDirection: 'column', gap: 20, width: '100%', marginTop: 20 }}>
                <View style={{ width: '100%', height: 353, borderRadius: 10 }} />
                <View style={{ width: '100%', height: 40, borderRadius: 10 }} />
                <View style={{ width: '100%', height: 20, borderRadius: 10 }} />
                <View style={{ flexDirection: 'column', gap: 10 }}>
                    <View style={{ width: '100%', height: 20, borderRadius: 10 }} />
                    <View style={{ width: '100%', height: 20, borderRadius: 10 }} />
                    <View style={{ width: '100%', height: 20, borderRadius: 10 }} />
                </View>
                <View style={{ flexDirection: 'column', gap: 10 }}>
                    <View style={{ width: '100%', height: 20, borderRadius: 10 }} />
                    <View style={{ width: '100%', height: 20, borderRadius: 10 }} />
                    <View style={{ width: '100%', height: 20, borderRadius: 10 }} />
                </View>
            </View>
        </SkeletonPlaceholder>
    );
}

export default SkeletonAnnouncementDetail;
