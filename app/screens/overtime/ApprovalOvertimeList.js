import React, { useState, useEffect, useRef } from 'react';
import {
    Text,
    View,
    FlatList,
    TouchableOpacity,
    Image,
} from 'react-native';
import styles from '../../../style/styles';
import moment from 'moment';
import { ArrowLeftIcon, CalendarIcon } from '../../components/CustomIcon';
import Endpoint from '../../config/Endpoint';
import { getToken } from '../../config/Storage';
import axios from 'axios';
import Feather from 'react-native-vector-icons/Feather';
import { useFocusEffect } from '@react-navigation/native';

function ApprovalOvertimeList({ navigation }) {
    const [leaveData, setLeaveData] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    // useEffect(() => {
    //     getLeaveList({ pageNumber: 1 });
    // }, []);
    useFocusEffect(
        React.useCallback(() => {
            handleRefresh();
        }, [])
    );

    const getLeaveList = async ({
        pageNumber = 1,
        isRefresh = false
    } = {}) => {
        if (loading && !isRefresh) return;
        if (!hasMore && !isRefresh) return;

        isRefresh ? setRefreshing(true) : setLoading(true);

        try {
            const res = await axios.get(
                `${Endpoint.get_overtimes}?page=${pageNumber}&rows=10`,
                { headers: { Authorization: getToken() } }
            );

            if (res.data.status === 200) {
                const rawData = res.data.data.data;
                const newData = Array.isArray(rawData)
                    ? rawData
                    : rawData.data || [];

                // kalau refresh
                if (isRefresh) {
                    setLeaveData(newData);
                    setPage(1);
                    setHasMore(true);
                }
                // load more / first load
                else {
                    if (newData.length === 0) {
                        setHasMore(false);
                    } else {
                        setLeaveData(prev => [...prev, ...newData]);
                        setPage(pageNumber);
                    }
                }
            }
        } catch (err) {
            // console.log('GET LEAVE ERR', err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };


    const handleLoadMore = () => {
        if (!loading && hasMore) {
            getLeaveList({ pageNumber: page + 1 });
        }
    };

    const handleRefresh = () => {
        setHasMore(true);
        setPage(1);
        getLeaveList({ pageNumber: 1, isRefresh: true });
    };

    const clickDetail = (data) => {
        console.log('isi data ',data)
        navigation.navigate("OvertimeDetail",{
            item:data
        })
    }


    const renderStatus = (status) => {
            return (
                <View
                    style={{
                        paddingHorizontal: 10,
                        paddingVertical: 4,
                        borderRadius: 12,
                        backgroundColor: status == 1 ? '#FEF3C7' : status == 2 ? '#DCFCE7' : '#FEE2E2',
                    }}
                >
                    <Text style={{ fontSize: 12, fontWeight: 'bold', color: status == 1 ? "#92400E" : status == 2 ? "#166534" : "#991B1B" }}>
                        {status == 1 ? "Pending" : status == 2 ? "Accepted" : "Rejected"}
                    </Text>
                </View>
            )
        }

   const LeaveCard = ({ item }) => {
   
           return (
               <TouchableOpacity
                    onPress={()=>clickDetail(item)}
                   style={{
                       marginHorizontal: 20,
                       marginTop: 12,
                       backgroundColor: '#FFFFFF',
                       borderRadius: 10,
                       padding: 14,
                       borderWidth: 1,
                       borderColor: '#E5E7EB',
                   }}
               >
                   {/* Header */}
                   <View
                       style={{
                           flexDirection: 'row',
                           justifyContent: 'space-between',
                           alignItems: 'center',
                           marginBottom: 8,
                       }}
                   >
                       <Text style={{ fontSize: 16, fontWeight: '600' }}>
                           {item?.project_name}
                       </Text>
   
                       {
                           renderStatus(parseInt(item?.status_id))
                       }
                   </View>
   
                   {/* Description */}
                   {item.notes ? (
                       <View
                           style={{
                               backgroundColor: '#F9FAFB',
                               borderRadius: 6,
                               padding: 8,
                               marginBottom: 10,
                           }}
                       >
                           <Text
                               style={{
                                   fontSize: 13,
                                   color: '#374151',
                                   lineHeight: 18,
                               }}
                               numberOfLines={2}
                           >
                               {item.notes}
                           </Text>
                       </View>
                   ) : null}
   
                   {/* Content */}
                   <View style={{ gap: 8 }}>
                       <View style={{ flexDirection: 'row', gap: 5 }}>
                           <Feather name="calendar" color="#000000" size={20} />
                           <Text style={{ fontSize: 16, color: '#000000' }}>{moment(item.issued_date).format("DD MMMM YYYY")}</Text>
                       </View>
                       <View style={{ flexDirection: 'row', gap: 5 }}>
                           <Feather name="clock" color="#000000" size={20} />
                           <Text style={{ fontSize: 16, color: '#000000' }}>{moment(item?.start_at, "HH:mm:ss").format("HH:mm")} - {moment(item?.end_at, "HH:mm:ss").format("HH:mm")}</Text>
                       </View>
                       <View style={{ flexDirection: 'row', gap: 5 }}>
                           <Feather name="user" color="#000000" size={20} />
                           <Text style={{ fontSize: 16, color: '#000000' }}>{item?.manager_name}</Text>
                       </View>
                   </View>
               </TouchableOpacity>
           );
       };


    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <View style={{ marginHorizontal: 20 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <ArrowLeftIcon size={24} color={'black'} />
                    </TouchableOpacity>
                    <View style={{ flexDirection: 'column', gap: 2, alignItems: 'center' }}>
                        <Text style={styles.subheading1}>Approval Overtime List</Text>
                    </View>
                    <View style={{ width: 24 }} />
                </View>
            </View>
            <FlatList
                data={leaveData}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <LeaveCard item={item} />}
                contentContainerStyle={{ paddingBottom: 20 }}
                showsVerticalScrollIndicator={false}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.3}
                refreshing={refreshing}
                onRefresh={handleRefresh}
                ListFooterComponent={
                    loading && !refreshing ? (
                        <Text style={{ textAlign: 'center', padding: 10 }}>
                            Loading...
                        </Text>
                    ) : null
                }
            />
        </View>
    );
}

export default ApprovalOvertimeList;