import React, { useRef, useState, useEffect } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import styles from "../../style/styles";
import fonts from "../../style/fonts";
import { Checkbox } from "react-native-paper";
import colors from "../../style/colors";

const CheckBoxGroup = ({ options, selectedValues, onChange }) => {
    const handleChange = (value, checked) => { 
        if (checked) {
            onChange([...selectedValues, value]);
        } else {
            onChange(selectedValues.filter((v) => v !== value));
        }
    };

    return (
        <>
            <View style={{ gap: 6 }}>

                {options.map((option) => (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                        <Checkbox onPress={()=>handleChange(option.value,selectedValues.includes(option.value) ? false : true)} status={selectedValues.includes(option.value) ? 'checked' : 'unchecked'} color='red' uncheckedColor='#CCCCCC' />
                        <Text style={{color:colors.black_primary}}>{option.label}</Text>
                    </View>
                ))}
            </View></>
    );
};

export default CheckBoxGroup;