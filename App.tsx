/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import Auth from './app/screens/auth/Auth';
import Login from './app/screens/auth/Login';
import ForgotPassword from './app/screens/auth/ForgotPassword';
import { Text, TouchableOpacity, View } from 'react-native';
import Home from './app/screens/home/Home';
import TabNavigator from './app/navigation/TabNavigator';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import ActivityHistory from './app/screens/presence/ActivityHistory';
import LeaveList from './app/screens/leave/LeaveList';
import OvertimeList from './app/screens/overtime/OvertimeList';
import ApplyLeave from './app/screens/leave/ApplyLeave';
import ApprovalLeaveList from './app/screens/leave/ApprovalLeaveList';
import ApprovalOvertimeList from './app/screens/overtime/ApprovalOvertimeList';
import LeaveDetail from './app/screens/leave/LeaveDetail';
import ApplyOvertime from './app/screens/overtime/ApplyOvertime';
import OvertimeDetail from './app/screens/overtime/OvertimeDetail';
import OtpScreen from './app/screens/auth/OtpScreen';
import ChangePassword from './app/screens/auth/ChangePassword';
import Announcement from './app/screens/announcement/Announcement';
import AnnouncementDetail from './app/screens/announcement/AnnouncementDetail';
import Notification from './app/screens/notification/Notification';
import Setting from './app/screens/profile/Setting';
import AttendanceCorrection from './app/screens/attendance/AttendanceCorrection';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';
import { ErrorToastIcon, SuccessToastIcon } from './app/components/CustomIcon';
import styles from './style/styles';
import Faq from './app/screens/profile/Faq';


const toastConfig = {
  /*
    Overwrite 'success' type,
    by modifying the existing `BaseToast` component
  */
  success: (props: any) => (
    <View style={{ height: 64, borderWidth: 0.8, borderColor: '#0C0C0D0D', borderRadius: 8, justifyContent: 'center', paddingHorizontal: 16, backgroundColor: 'white' }}>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <SuccessToastIcon />
        <Text style={styles.textToast}>{props?.text1}</Text>
      </View>
    </View>
  ),
  /*
    Overwrite 'error' type,
    by modifying the existing `ErrorToast` component
  */
  error: (props: any) => (
    <View style={{ height: 64, borderWidth: 0.8, borderColor: '#0C0C0D0D', borderRadius: 8, justifyContent: 'center', paddingHorizontal: 16, backgroundColor: 'white' }}>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <ErrorToastIcon />
        <Text style={styles.textToast}>{props?.text1}</Text>
      </View>
    </View>
  ),
  /*
    Or create a completely new type - `tomatoToast`,
    building the layout from scratch.

    I can consume any custom `props` I want.
    They will be passed when calling the `show` method (see below)
  */
};

function App(): React.JSX.Element {

  const Stack = createNativeStackNavigator();

  return (
    <GestureHandlerRootView>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name='Auth' component={Auth} />
          <Stack.Screen name='Login' component={Login} />
          <Stack.Screen name='ForgotPassword' component={ForgotPassword} />
          <Stack.Screen name='Otp' component={OtpScreen} />
          <Stack.Screen name='ChangePassword' component={ChangePassword} />
          <Stack.Screen name='Announcement' component={Announcement} />
          <Stack.Screen name='AnnouncementDetail' component={AnnouncementDetail} />
          <Stack.Screen name='Notification' component={Notification} />
          <Stack.Screen name='Setting' component={Setting} />
          <Stack.Screen name='Faq' component={Faq} />
          <Stack.Screen name='Tab' component={TabNavigator} />
          <Stack.Screen name='ActivityHistory' component={ActivityHistory} />
          <Stack.Screen name='LeaveList' component={LeaveList} />
          <Stack.Screen name='ApplyLeave' component={ApplyLeave} />
          <Stack.Screen name='OvertimeList' component={OvertimeList} />
          <Stack.Screen name='ApplyOvertime' component={ApplyOvertime} />
          <Stack.Screen name='ApprovalLeaveList' component={ApprovalLeaveList} />
          <Stack.Screen name='OvertimeApprovalList' component={ApprovalOvertimeList} />
          <Stack.Screen name='OvertimeDetail' component={OvertimeDetail} />
          <Stack.Screen name='LeaveDetail' component={LeaveDetail} />
          <Stack.Screen name='AttendanceCorrection' component={AttendanceCorrection} />
        </Stack.Navigator>
        <Toast config={toastConfig} />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}


export default App;
