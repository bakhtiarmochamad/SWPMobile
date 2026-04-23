import React from 'react';
import {
    Text,
    View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
function InAreaCard({ jarak }) {
    function formatDistance(meter) {
        if (meter < 1000) {
             return `${Math.round(meter)} m`;
        } else {
            return `${(meter / 1000).toFixed(1)} km`;
        }
    }
    return (
        <View style={{
            backgroundColor: "#E6F4EA",
            padding: 16,
            borderRadius: 16,
            width: "100%",
        }}>
            <View style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 4,
            }}>
                <Ionicons name="checkmark-circle" size={28} color="#34A853" style={{ marginRight: 8 }} />
                <Text style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: "#2E7D32",
                }}>Di dalam area presensi</Text>
            </View>

            <Text style={{
                fontSize: 14,
                color: "#444",
            }}>Jarak dari lokasi: {formatDistance(jarak)}</Text>

        </View>
    )
}

export default InAreaCard;