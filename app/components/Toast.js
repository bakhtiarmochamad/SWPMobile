import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

const Toast = ({ setToast }) => {
    const bottom = React.useRef(new Animated.Value(-80)).current;
    const opacity = React.useRef(new Animated.Value(1)).current;

    function animate() {
        Animated.timing(bottom, {
            toValue: 20,
            duration: 1000,
            useNativeDriver: false
        }).start(() => {
            Animated.timing(opacity, {
                toValue: 0,
                duration: 700,
                useNativeDriver: false
            }).start(() => {
                setToast(false)
            })
        });
    }

    React.useEffect(() => {
        animate()
    }, [])


    return(
        <Animated.View style={[styles.container, { bottom, opacity }]}>
            <Text style={{ fontSize: 25, color: 'white' }}>✅</Text>
            <View style={{ marginLeft: 12 }}>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>SUCCESS!</Text>
                <Text style={{ color: 'white', fontSize: 15 }}>Toast launched successfully</Text>
            </View>
        </Animated.View>
    )
}


const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: '#555555',
        position: 'absolute', 
        
    }
})

export default Toast;
