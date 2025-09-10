import React from 'react'
import ClinicalEmrHeader from './adminClinicalEMrHeader'
import QuickActions from './adminquickAction'
import Appoitmnet from './adminAppointmnetHistory'
import ScheduleAppointment from './adminScheduleappointmnet'


const AdminClinicalDashbord = () => {
    const userType = localStorage.getItem("userType")
    return (
        <>
            <ClinicalEmrHeader />
            <QuickActions />
            <Appoitmnet></Appoitmnet>
            <ScheduleAppointment></ScheduleAppointment>


        </>
    )
}

export default AdminClinicalDashbord