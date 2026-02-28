import React, { useState, useEffect, useRef } from 'react';
import {
    ActivityIndicator,
    Text,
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
import Header from '../../components/Header';
import fonts from '../../../style/fonts';
import SkeletonNotification from '../../components/screens/notification/SkeletonNotification';

function Notification({ navigation }) {
    const [dataNotifications, setDataNotifications] = useState([])
    const [loading, setLoading] = useState(false)
    const [params, setParams] = useState({
        page: 1,
    })
    const [loadMore, setLoadMore] = useState(true)
    const [isFetchingNextPage, setIsFetchingNextPage] = useState(false)

    useEffect(() => {
        getNotifications()
    }, [params]);
    const goBack = () => {
        navigation.goBack()
    }

    const getNotifications = () => {
        if (params.page == 1) {
            setLoading(true)
        }
        axios.get(Endpoint.get_notifications + '?page=' + params.page, { headers: { Authorization: getToken() } })
            .then((res) => {
                if (res.data.status == 200) {
                    let dataget = res.data.data
                    if (dataget.data.length > 0) {
                        if (params.page == 1) {
                            setDataNotifications(dataget.data)
                        } else {
                            setDataNotifications([...dataNotifications, ...dataget.data])
                        }
                    }
                    else {
                        setLoadMore(false)
                    }
                }
                setIsFetchingNextPage(false)
                setLoading(false)
            }).catch((err) => {
                if (err.response.status == 401) {
                    // logout()
                }
                setIsFetchingNextPage(false)
                setLoading(false)
            });
    }

    const handleRefresh = () => {
        setLoadMore(true)
        setParams({
            ...params,
            page: 1
        })
    }

    const handleLoadMore = () => {
        if (loadMore) {
            setIsFetchingNextPage(true)
            setParams({
                ...params,
                page: params.page + 1
            })
        }
    }

    const Item = ({ date, title }) => (
        <TouchableOpacity style={styles.cardNotification} activeOpacity={0.6}>
            <Text style={{ fontSize: 12, fontFamily: fonts.regular, color: colors.text2 }}>
                {moment(date).format('dddd , DD MMMM YYYY')}
            </Text>
            <Text style={{ fontFamily: fonts.medium, fontSize: 14, color: colors.black_primary }}>
                {title}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={{ flex: 1, backgroundColor: 'white',paddingTop: Platform.OS === 'ios' ? 50 : 0  }}>
            <Header leftClick={goBack} title={'Notifikasi'} />
            <View style={{ paddingTop: 30, paddingHorizontal: 20 }}>
                {
                    loading ?
                        <SkeletonNotification />
                        :
                        <FlatList
                            refreshing={false}
                            onRefresh={() => handleRefresh()}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{
                                paddingTop: 12,
                                paddingBottom: 100,
                                gap: 12,
                            }}
                            data={dataNotifications}
                            onEndReachedThreshold={0.5}
                            ListFooterComponent={() =>
                                isFetchingNextPage ? (
                                    <View style={{
                                        padding: 8,
                                        justifyContent: "center",
                                        alignItems: "center",
                                    }}>
                                        <ActivityIndicator size="small" color={colors.dark_night} />
                                    </View>
                                ) : null
                            }
                            onEndReached={handleLoadMore}
                            renderItem={({ item }) => <Item date={item.created_at} title={item.description} />}
                            keyExtractor={item => item.id}
                        />
                }
            </View>
        </View>
    );
}

export default Notification;