import React from 'react';
import {
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
function MenuSetting({ title,image_name,onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={{flexDirection:'row',gap:10, alignItems:'center',paddingVertical:14}}>
        <Image source={image_name} style={{ width: 24, height: 24 }} />
            <Text style={{fontSize:16,lineHeight:24,fontWeight:'500',color:'#4D4D4D'}}>{title}</Text>
    </TouchableOpacity>
  );
}

export default MenuSetting;