import React, { useRef, useState, useEffect } from "react";
import { Pressable, Text, TextInput,View } from "react-native";
import styles from "../../style/styles";
import fonts from "../../style/fonts";

const OTPInput = ({ code, setCode, maximumLength, setIsPinReady }) => {
    const boxArray = new Array(maximumLength).fill(0);
    const inputRef = useRef();

    const [isInputBoxFocused, setIsInputBoxFocused] = useState(false);

    const handleOnPress = () => {
        setIsInputBoxFocused(true);
        inputRef.current.focus();
    };

    const handleOnBlur = () => {
        setIsInputBoxFocused(false);
    };

    useEffect(() => {
        // update pin ready status
        setIsPinReady(code.length === maximumLength);
        // clean up function
        return () => {
            setIsPinReady(false);
        };
    }, [code]);
    const boxDigit = (_, index) => {
        const emptyInput = "";
        const digit = code[index] || emptyInput;

        const isCurrentValue = index === code.length;
        const isLastValue = index === maximumLength - 1;
        const isCodeComplete = code.length === maximumLength;

        const isValueFocused = isCurrentValue || (isLastValue && isCodeComplete);

        return (
            <View style={isInputBoxFocused && isValueFocused ? styles.splitBoxesFocused : styles.splitBoxes} key={index}>
                <Text style={{fontSize:36,alignItems:'center',
                lineHeight:42,textAlign:'center',color:'#1D1D1D',fontFamily:fonts.semibold,}}>{digit}</Text>
            </View>
        );
    };

    return (
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <Pressable style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }} onPress={handleOnPress}>
                {boxArray.map(boxDigit)}
            </Pressable>
            <TextInput keyboardType="numeric" style={{
                borderColor: '#F2F2F7',
                borderWidth: 1,
                borderRadius: 5,
                padding: 10,
                marginTop: 50,
                position: 'absolute',
                opacity: 0
            }} value={code} onChangeText={setCode} maxLength={maximumLength} ref={inputRef} onBlur={handleOnBlur} />
        </View>
    );
};

export default OTPInput;