import React from 'react'

import QuickActions from './QuickActions'
import Appoitmnet from './Appoitmne'
import ScheduleAppointment from './ScheduleAppointment'

import ClinicalEmrHeader from './ClinicalEmrHeader'



const ClinicalDashbord = () => {
  const userType =localStorage.getItem("userType")
  return (
    <>
   
    <ClinicalEmrHeader/>
    {userType !== "patient" && <QuickActions />}
    <Appoitmnet></Appoitmnet>
    <ScheduleAppointment></ScheduleAppointment>
    
    
    </>
  )
}

export default ClinicalDashbord