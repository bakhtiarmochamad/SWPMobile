/*
 Tempat EndPoint secara global
 Date Created       : 15 November 2024
 Create Files       : M. Bakhtiar Hanafi
*/

//api dev
// let http ="https://service.mig.id/";
//api live
// let http ="http://103.103.23.210:5001/";
// let http ="https://mig.id/api/";
let http = "https://swp.mig.id/api/"
// let http = "https://staging.mig.id/api/";

export default EndPoint = {
    http : http,
    auth_login : http + 'login',
    get_main_android : http + 'getMainAndroid',
    presence : http + 'setAttendanceToggleMobile',
    get_activities : http + 'getAndroidActivities',
    add_activity: http + 'addAttendanceActivity',
    update_activity : http + 'updateAttendanceActivity',
    delete_activity:http + 'deleteAttendanceActivity',
    detail_profile:http+'detailProfile',
    get_attendance_by_date:http+'getAttendanceUserByDate',
    request_otp:http+'sendOtp',
    validate_otp:http+'validateOtp',
    get_announcements:http+'getAnnouncements',
    get_announcement:http+'getAnnouncement',
    get_notifications:http+'getNotifications',
    update_profile:http+'updateProfile',
    reset_password_otp:http+'resetPasswordOtp',
    get_current_schedule:http+'getCurrentSchedule',
    get_employee_list:http+'getFilterEmployees',
    get_leave_types:http+'getLeaveTypes',
    add_leave_user:http+'addLeaveUser',
    get_leaves_user:http+'getLeavesUser',
    get_leaves:http+'getLeaves',
    get_overtimes_user:http+'getOvertimesUser',
    get_overtimes:http+'getOvertimes',
    apply_overtime:http+'addOvertimeUser',
    approveLeave:http+'approveLeave',
    approveOvertime:http+'approveOvertime',
    checkRadius:http+'checkRadius',
    get_companies:http+'getCompanyClientList',
    get_agent_dropdown:http+'getAgentListDropdown',
    get_attendance_by_date:http+'getAttendanceUserByUserAndDate',
    create_attendance_correction:http+'createAttendanceCorrection',
    cdn_url : 'https://cdn.mig.id/'
}