import { StyleSheet, Dimensions, Platform, StatusBar } from 'react-native';
import Colors from './colors';
import colors from './colors';
import fonts from './fonts';

export default styles = StyleSheet.create({
    heading3: {
        fontSize: 36,
        lineHeight: 42,
        color: colors.textGrey,
        fontFamily: fonts.semibold
    },
    heading4: {
        fontSize: 24,
        fontWeight: fonts.semibold,
        lineHeight: 28,
        color: '#313131'
    },
    textinput: {
        height: 48,
        paddingHorizontal: 12,
        paddingVertical: 14,
        borderWidth: 1,
        borderRadius: 4,
        borderColor: colors.border,
        color: colors.dark_night
    },
    textinputFocus: {
        height: 48,
        paddingHorizontal: 12,
        paddingVertical: 14,
        borderWidth: 1,
        borderRadius: 4,
        borderColor: Colors.dark_night,
        color: colors.dark_night
    },
    subheading: {
        fontSize: 16,
        fontFamily: fonts.semibold,
        lineHeight: 24,
        color: Colors.black_primary
    },
    textButton2: {
        fontSize: 14,
        fontStyle: 'normal',
        fontFamily: fonts.bold,
        lineHeight: 24,
        color: Colors.white_milk
    },
    textButtonNoBorder: {
        fontSize: 14,
        fontStyle: 'normal',
        fontFamily: fonts.bold,
        lineHeight: 24,
        color: Colors.dark_night
    },
    textTitle1: {
        fontSize: 16,
        lineHeight: 24,
        fontWeight: fonts.medium,
        color: Colors.black_primary
    },
    textTitle2: {
        fontSize: 14,
        lineHeight: 24,
        fontWeight: fonts.medium,
        color: '#999999'
    },
    heading4black: {
        fontSize: 24,
        fontFamily: fonts.semibold,
        lineHeight: 28,
        color: Colors.black_primary
    },
    textDisplay3: {
        fontSize: 12,
        fontWeight: fonts.regular,
        lineHeight: 20,
        color: Colors.black_primary
    },
    textButton: {
        fontSize: 14,
        lineHeight: 24,
        fontWeight: '700',
        color: 'black'
    },
    subheading1: {
        fontSize: 18,
        fontWeight: '600',
        lineHeight: 24,
        color: Colors.black_primary
    },
    textCard: {
        fontSize: 18,
        lineHeight: 20,
        fontWeight: fonts.semibold,
        color: '#3E3E3E'
    },
    textButtonAktivitas: {
        fontSize: 12,
        lineHeight: 20,
        color: colors.text3,
        fontWeight: fonts.medium
    },
    textDisplay2: {
        fontSize: 14,
        lineHeight: 20,
        color: Colors.black_primary,
        fontWeight: '400'
    },
    textTimeActivity: {
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 20,
        color: '#414141'
    },
    profileName: {
        color: '#313131',
        fontSize: 20,
        lineHeight: 24,
        fontWeight: '600'
    },
    profileEmail: {
        color: '#4D4D4D',
        fontSize: 14,
        fontWeight: '600',
        lineHeight: 24
    },
    subheading2: {
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 24,
        color: '#313131'
    },
    informationTitle: {
        fontSize: 14,
        lineHeight: 24,
        fontWeight: '500',
        color: '#8A8A8A'
    },
    informationValue: {
        fontSize: 16,
        lineHeight: 19,
        fontWeight: '500',
        color: Colors.black_primary
    },
    textDisplayProfile: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: '400',
        color: '#767676'
    },
    textinputArea: {
        height: 129,
        paddingHorizontal: 12,
        paddingVertical: 14,
        borderWidth: 1,
        borderRadius: 4,
        borderColor: colors.border,
        color: '#878A99'
    },
    textinputAreaFocus: {
        height: 129,
        paddingHorizontal: 12,
        paddingVertical: 14,
        borderWidth: 1,
        borderRadius: 4,
        borderColor: Colors.dark_night,
        color: '#878A99'
    },
    heading5: {
        fontSize: 20,
        lineHeight: 24,
        fontWeight: fonts.semibold,
        color: Colors.black_primary
    },
    titleClockIn: {
        fontSize: 14,
        lineHeight: 24,
        fontWeight: fonts.medium,
        color: colors.text3
    },
    subTitleClockIn: {
        fontSize: 16,
        lineHeight: 19,
        fontWeight: '500',
        color: '#4D4D4D'
    },
    subSubTitleClockIn: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: '400',
        color: '#8F8E94'
    },
    textDisplayModeKerja: {
        fontSize: 16,
        lineHeight: 19,
        fontWeight: '500',
        color: '#4D4D4D'
    },
    headingClockOut: {
        fontSize: 24,
        lineHeight: 28,
        fontWeight: '600',
        color: '#1D1D1D'
    },
    textButtonAddActivity: {
        fontSize: 14,
        fontStyle: 'normal',
        fontWeight: '700',
        lineHeight: 24,
        color: Colors.black_primary
    },
    buttonNormal: {
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: 48,
        paddingVertical: 12
    },
    statusPresenceCard: {
        borderTopLeftRadius: 10,
        borderBottomRightRadius: 10,
        backgroundColor: colors.background_status_presence,
        paddingVertical: 3,
        paddingHorizontal: 8,
        alignSelf: 'flex-start',
        fontFamily: fonts.medium,
        fontSize: 10,
        lineHeight: 12,
        color: 'white'
    },
    bottomPresenceCard: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderBottomRightRadius: 10,
        borderBottomLeftRadius: 10
    },
    buttonAddActivity: {
        flexDirection: 'row',
        gap: 4,
        alignItems: 'center',
        borderRadius: 100,
        backgroundColor: colors.background_button_activity,
        paddingVertical: 6,
        paddingLeft: 12,
        paddingRight: 16
    },
    containerModalActivity: {
        backgroundColor: 'white',
        padding: 20,
        width: '90%',
        alignSelf: 'center'
    },
    buttonModalActivity: {
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 100
    },
    titleModal: {
        fontSize: 18,
        lineHeight: 24,
        fontFamily: fonts.semibold,
        color: colors.text
    },
    labelModal: {
        fontSize: 16,
        color: Colors.black_primary,
        fontFamily: fonts.semibold,
        lineHeight: 24
    },
    textInputActivity: {
        height: 129,
        borderColor: colors.border,
        borderWidth: 1,
        paddingVertical: 14,
        paddingHorizontal: 12,
        borderRadius: 4,
        width: '100%',
        textAlignVertical: "top",
        color: colors.dark_night
    },
    textSubheadingHistory: {
        fontSize: 12,
        lineHeight: 24,
        color: Colors.text4,
        fontFamily: fonts.medium
    },
    textDateCalendar: {
        fontSize: 10,
        lineHeight: 12,
        fontFamily: fonts.semibold
    },
    textTitle3: {
        fontSize: 12,
        lineHeight: 24,
        fontWeight: fonts.medium,
        color: '#8A8A8A'
    },
    textSubheadingOtp: {
        fontSize: 14,
        lineHeight: 20,
        fontFamily: fonts.regular
    },
    splitBoxes: {
        borderColor: '#F2F2F7',
        borderWidth: 1,
        borderRadius: 5,
        padding: 10,
        width: 70,
        height: 70,
        alignItems: 'center'
    },
    splitBoxesFocused: {
        borderWidth: 2,
        borderRadius: 5,
        padding: 10,
        width: 70,
        height: 70,
        borderColor: '#F2F2F7',
        alignItems: 'center'
        // backgroundColor:'grey'
    },
    titleAnnouncementCard: {
        fontSize: 14,
        fontFamily: fonts.medium,
        lineHeight: 24,
        color: Colors.black_primary
    },
    cardNotification: {
        borderRadius: 8,
        gap: 4,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: colors.border,
    },
    profilePicture: {
        width: 80, height: 80, borderRadius: 80 / 2
    },
    textToast: {
        fontSize: 14,
        fontFamily: fonts.regular,
        lineHeight: 20,
        color: colors.black_primary
    },
    textQuestion: {
        fontSize: 14,
        fontFamily: fonts.semibold,
        color: colors.dark_night
    },
    textAnswer: {
        fontSize: 14,
        fontFamily: fonts.medium,
        color: colors.dark_night
    },
    dateInput: {
        flex: 1,
        height: 48,
        borderWidth: 1,
        borderColor: '#d9d9d9',
        borderRadius: 8,
        paddingHorizontal: 12,
        justifyContent: 'center',
        backgroundColor: '#fff',
    },

    inputText: {
        fontSize: 14,
        color: '#000',
    },

    placeholderText: {
        fontSize: 14,
        color: '#999',
    },
    uploadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        borderWidth: 1,
        borderColor: '#2E7D32',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: '#fff',
    },

    uploadButtonText: {
        color: '#2E7D32',
        fontSize: 14,
        fontWeight: '500',
    },

    uploadHint: {
        marginTop: 8,
        fontSize: 12,
        color: '#999',
        fontStyle: 'italic',
    },

    uploadFileName: {
        marginTop: 6,
        fontSize: 12,
        color: '#333',
    },
    footer: {
        flexDirection: 'row',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#eee',
        backgroundColor: '#fff',
    },

    cancelButton: {
        flex: 1,
        height: 48,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        justifyContent: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 12,
    },

    cancelText: {
        color: '#777',
        fontSize: 14,
        fontWeight: '500',
    },

    submitButton: {
        flex: 1,
        height: 48,
        backgroundColor: '#2E7D32',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },

    submitText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    labelDetail: {
        fontSize: 13,
        color: "#6B7280",
    },
    isiDetail: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
    }

})