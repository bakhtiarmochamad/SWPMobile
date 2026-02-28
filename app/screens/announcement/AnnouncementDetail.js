import React, { useState, useEffect, useRef } from 'react';
import {
    ScrollView,
    Text,
    Image,
    View,
    Platform,
} from 'react-native';
import styles from '../../../style/styles';
import moment from 'moment';
import { getToken, removeToken } from '../../config/Storage';
import Endpoint from '../../config/Endpoint';
import axios from 'axios';
import Header from '../../components/Header';
import SkeletonAnnouncementDetail from '../../components/screens/announcement/SkeletonAnnouncementDetail';
import RenderHtml from '../../components/RenderHtml';

function AnnouncementDetail({ route, navigation }) {
    const { id } = route.params
    const [loadingAnnouncement, setLoadingAnnouncement] = useState(false)
    const [data, setData] = useState(null)
    const goBack = () => {
        navigation.goBack()
    }

    useEffect(() => {
        getAnnouncementDetail()
    }, []);
    const getAnnouncementDetail = () => {
        setLoadingAnnouncement(true)
        axios.get(Endpoint.get_announcement + '?id=' + id, { headers: { Authorization: getToken() } })
            .then((res) => {
                if (res.data.status == 200) {
                    let dataget = res.data.data
                    setData(dataget)
                }
                setLoadingAnnouncement(false)
            }).catch((err) => {
                if (err.response.status == 401) {
                    // logout()
                }
                setLoadingAnnouncement(false)
            });
    }
    return (
        <View style={{ flex: 1, backgroundColor: 'white',paddingTop: Platform.OS === 'ios' ? 50 : 0 }}>
            <Header leftClick={goBack} title={'Detail Pengumuman'} />
            {
                loadingAnnouncement ?
                    <SkeletonAnnouncementDetail />
                    :
                    <ScrollView contentContainerStyle={{ paddingHorizontal: 20,
                        paddingTop: 12,
                        paddingBottom: 20,
                        gap: 16, }}>
                        <Image
                            source={{ uri: `${Endpoint.cdn_url}${data?.thumbnail_image.link}` }}
                            style={{
                                width: "100%",
                                aspectRatio: 1 / 1,
                                borderRadius: 10,
                                resizeMode: "contain",
                            }}
                        />
                        <View style={{ marginTop:20,flexDirection:'column',gap:20 }}>
                            <Text style={styles.heading5}>{data?.title}</Text>
                            <View style={{ flexDirection:'row',justifyContent:'space-between' }}>
                                <Text style={styles.textSubheadingHistory}>{data?.user?.name}</Text>
                                <Text style={styles.textSubheadingHistory}>{moment(data?.publish_at).format('DD MMMM YYYY')}</Text>
                            </View>
                            <RenderHtml value={data?.text || ""}/>
                        </View>
                    </ScrollView>
            }
        </View>
    );
}

export default AnnouncementDetail;