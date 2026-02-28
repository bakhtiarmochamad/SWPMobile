import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import moment from 'moment'
import colors from '../../style/colors'
import styles1 from '../../style/styles';
const Date = ({ date, onSelectDate, selected }) => {
  /**
   * use moment to compare the date to today
   * if today, show 'Today'
   * if not today, show day of the week e.g 'Mon', 'Tue', 'Wed'
   */
  const day = moment(date).format('ddd').substring(0,1)
  // get the day number e.g 1, 2, 3, 4, 5, 6, 7
  const dayNumber = moment(date).format('D')

  // get the full date e.g 2021-01-01 - we'll use this to compare the date to the selected date
  const fullDate = moment(date).format('YYYY-MM-DD')
  return (
    <TouchableOpacity
      onPress={() => onSelectDate(fullDate)}
      style={{flexDirection:'column',alignItems:'center'}}
    >
      {
        selected===fullDate ?
        <View style={{width:34,height:34,backgroundColor:colors.black_primary,borderRadius:100,justifyContent:'center',alignItems:'center'}}>
          <Text style={styles.selectedText}>{day}</Text>
        </View>
        :
        <View style={{width:34,height:34,justifyContent:'center',alignItems:'center'}}><Text style={styles.nonSelectedText}>{day}</Text></View>
      }
      <View style={{ height: 8 }} />
      <Text style={[styles1.textDateCalendar,{color:selected===fullDate ? '#1D1D1D' : '#6B6B6B'}]} >
        {dayNumber}
      </Text>
    </TouchableOpacity>
  )
}

export default Date

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#eee',
    borderRadius: 10,
    borderColor: '#ddd',
    padding: 10,
    marginVertical: 10,
    alignItems: 'center',
    height: 90,
    width: 80,
    marginHorizontal: 5,
  },
  big: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  medium: {
    fontSize: 16,
  },
  nonSelectedText : {
    fontSize:18,
    lineHeight:24,
    fontWeight:'600',
    color:'#6B6B6B'
  },
  selectedText : {
    fontSize:18,
    lineHeight:24,
    fontWeight:'600',
    color:'white',
    backgroundColor:'#1D1D1D',
  }
})