import React, { useState, useEffect, useRef } from 'react';
import {
    ActivityIndicator,
    Text,
    Image,
    View,
    TouchableOpacity,
    FlatList,
    Platform,
} from 'react-native';
import styles from '../../../style/styles';
import colors from '../../../style/colors';
import moment from 'moment';
import { getToken, removeToken } from '../../config/Storage';
import Endpoint from '../../config/Endpoint';
import axios from 'axios';
import SkeletonAnnouncementList from '../../components/screens/announcement/SkeletonAnnouncementList';
import Header from '../../components/Header';

function Announcement({ navigation }) {
    const [dataAnnouncement, setDataAnnouncement] = useState([])
    const [loadingAnnouncement, setLoadingAnnouncement] = useState(false)
    const [params, setParams] = useState({
        page: 1,
        rows: 10
    })
    const [loadMore, setLoadMore] = useState(true)
    const [isFetchingNextPage, setIsFetchingNextPage] = useState(false)
    useEffect(() => {
        getAnnouncements()
    }, [params]);

    const getAnnouncements = () => {
        if (params.page == 1) {
            setLoadingAnnouncement(true)
        }
        axios.get(Endpoint.get_announcements + '?page=' + params.page + '&rows=' + params.rows + '&order_by=publish_at&order_to=desc&keyword=&status=published', { headers: { Authorization: getToken() } })
            .then((res) => {
                if (res.data.status == 200) {
                    let dataget = res.data.data
                    if (dataget.data.length > 0) {
                        if (params.page == 1) {
                            setDataAnnouncement(dataget.data)
                        } else {
                            setDataAnnouncement([...dataAnnouncement, ...dataget.data])
                        }
                    }
                    else {
                        setLoadMore(false)
                    }
                }
                setIsFetchingNextPage(false)
                setLoadingAnnouncement(false)
            }).catch((err) => {
                if (err.response.status == 401) {
                    // logout()
                }
                setLoadingAnnouncement(false)
            });
    }

    const detailAnnouncement = (id) => {
        navigation.navigate('AnnouncementDetail', {
            id: id
        })
    }

    const Item = ({ id, image, title, date }) => (
        <TouchableOpacity onPress={() => detailAnnouncement(id)} activeOpacity={0.6} style={{ flexDirection: 'column', gap: 20 }}>
            <Text style={styles.textSubheadingHistory}>{moment(date).format('YYYY-MM-DDD') == moment().format('YYYY-MM-DD') ? 'Hari Ini' : moment(date).format('dddd, DD MMMM YYYY')}</Text>
            <View style={{ padding: 12, borderWidth: 1, borderColor: '#D1D1D6', borderRadius: 10, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Image
                    source={{ uri: `${Endpoint.cdn_url}${image}` }}
                    style={{
                        width: 80,
                        height: 80,
                        borderRadius: 8,
                    }}
                />
                <Text style={[styles.titleAnnouncementCard, { flex: 1 }]}>{title}</Text>
            </View>
        </TouchableOpacity>
    );

    const handleRefresh = () => {
        setLoadMore(true)
        setParams({
            ...params,
            page: 1
        })
    }

    const handleLoadMore = () => {
        setIsFetchingNextPage(true)
        setParams({
            ...params,
            page: params.page + 1
        })
    }

    const goBack = () => {
        navigation.goBack()
    }

    return (
        <View style={{ flex: 1, backgroundColor: 'white', paddingTop: Platform.OS === 'ios' ? 50 : 0 }}>
            <Header leftClick={goBack} title={'Pengumuman'} />
            <View style={{ paddingHorizontal: 20 }}>
                {
                    loadingAnnouncement ?
                        <SkeletonAnnouncementList />
                        :
                        <FlatList
                            refreshing={false}
                            onRefresh={() => handleRefresh()}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{
                                paddingTop: 12,
                                paddingBottom: 100,
                                gap: 12,
                                flexGrow: 1
                            }}
                            data={dataAnnouncement}
                            onEndReachedThreshold={0.5}
                            ListEmptyComponent={() => (
                                !loadingAnnouncement && (
                                    <View style={{
                                        flex: 1,
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        marginTop: 50
                                    }}>
                                        <Text style={{
                                            fontSize: 16,
                                            color: '#999'
                                        }}>
                                            Tidak Ada Data
                                        </Text>
                                    </View>
                                )
                            )}
                            ListFooterComponent={() =>
                                isFetchingNextPage ? (
                                    <View style={{
                                        padding: 8,
                                        justifyContent: "center",
                                        alignItems: "center",
                                    }}>
                                        <ActivityIndicator size="small" color={colors.dark_night} />
                                    </View>
                                ) : loadMore && dataAnnouncement.length > 0 ? (
                                    <View style={{ paddingVertical: 12, justifyContent: 'center', alignItems: 'center' }}>
                                        <TouchableOpacity onPress={() => handleLoadMore()}>
                                            <Text style={styles.textButtonNoBorder}>Tampilkan lebih banyak</Text>
                                        </TouchableOpacity>
                                    </View>
                                ) : null
                            }
                            renderItem={({ item }) => (
                                <Item
                                    id={item.id}
                                    image={item.thumbnail_image.link}
                                    date={item.publish_at}
                                    title={item.title}
                                />
                            )}
                            keyExtractor={item => item.id.toString()}
                        />
                }
            </View>

        </View>
    );
}

export default Announcement;