import React from 'react';
import {
  Text,
  Image,
  View,
  FlatList,
  TouchableOpacity
} from 'react-native';
import styles from '../../../../style/styles';
import colors from '../../../../style/colors';
import Endpoint from '../../../config/Endpoint';
import { useNavigation } from '@react-navigation/native';

function Announcement({ dataAnnouncement }) {
  const navigation = useNavigation();

  const Item = ({ id, title, image_link }) => (
    <TouchableOpacity onPress={()=>navigation.navigate('AnnouncementDetail',{id:id})} style={{ flexDirection: 'column', gap: 10, padding:10, width: 200,borderRadius:5, }}>
      <View style={{}}>
      <Image source={{ uri: `${Endpoint.cdn_url}${image_link}` }} style={{
          width: '100%',
          height: "auto",
          aspectRatio: 1/1,
          borderRadius: 8,
        }} />
      </View>
      <Text style={styles.textTitle1}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View>
      {
        dataAnnouncement &&
        <FlatList
          horizontal={true}
          ItemSeparatorComponent={() => <View style={{ width: 24 }} />}
          data={dataAnnouncement}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => <Item id={item.id} title={item.title} image_link={item.thumbnail_image.link} />}
          keyExtractor={item => item.id}
        />
      }
    </View>
  );
}

export default Announcement;