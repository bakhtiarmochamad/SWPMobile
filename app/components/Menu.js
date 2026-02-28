import React from 'react';
import {
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
function Menu({ title,image_name,onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.6} onPress={onPress} style={{backgroundColor:'white',elevation:5,shadowColor:'black',shadowOpacity:0.15,borderRadius:10,width:78,height:74,alignItems:'center',paddingVertical:10,flexDirection:'column',gap:8}}>
        <Image source={image_name} style={{ width: 32, height: 32 }} />
            <Text style={{fontSize:12,lineHeight:14,fontWeight:'500',color:'black'}}>{title}</Text>
    </TouchableOpacity>
  );
}

export default Menu;