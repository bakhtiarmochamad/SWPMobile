import moment from 'moment';
import React from 'react';
import {
    Text,
    View,
    TouchableOpacity
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
function OutAreaCard({ jarak, radius, clickRefresh,loading }) {
    function formatDistance(meter) {
        if (meter < 1000) {
            return `${meter} m`;
        } else {
            return `${(meter / 1000).toFixed(1)} km`;
        }
    }
    return (
        <View style={{
            flexDirection: 'column',
            gap: 5
        }}>
            <View style={{
                backgroundColor: "#F9E3E1",
                padding: 16,
                borderRadius: 16,
                width: "100%",
            }}>
                <View style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 4,
                }}>
                    <Ionicons name="close-circle" size={28} color="#E53935" style={{ marginRight: 8 }} />
                    <Text style={{
                        fontSize: 16,
                        fontWeight: "600",
                        color: "#B71C1C",
                    }}>Di luar area presensi</Text>
                </View>

                <Text style={{
                    fontSize: 14,
                    color: "#333",
                }}>Jarak: {formatDistance(jarak)} · Batas radius: {radius} m</Text>
                <Text style={{
                    fontSize: 13,
                    color: "#777",
                    marginTop: 2,
                }}>Terakhir dicek: {moment().format("HH:mm")}</Text>

            </View>
            <TouchableOpacity disabled={loading} style={{
                backgroundColor: loading ? "#DDD" : "#F2F2F2",
                paddingVertical: 12,
                paddingHorizontal: 16,
                borderRadius: 12,
                alignSelf: "flex-start",
            }} onPress={() => clickRefresh()}>
                <View style={{
                    flexDirection: "row",
                    alignItems: "center",
                }}>
                    <Ionicons name="refresh" size={18} color="#555" style={{ marginRight: 8 }} />
                    <Text style={{
                        fontSize: 16,
                        color: "#555",
                        fontWeight: "500",
                    }}>Refresh Lokasi</Text>
                </View>
            </TouchableOpacity>
        </View>
    )
}

export default OutAreaCard;