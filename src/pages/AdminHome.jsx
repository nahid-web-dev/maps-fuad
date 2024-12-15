import React, { useEffect, useState } from 'react'
import { FaUser, FaEnvelope, FaKey, FaDesktop } from 'react-icons/fa';
import { MdAccessTime, MdAccessTimeFilled } from 'react-icons/md';
import { useOutletContext } from 'react-router-dom';
import { db } from '../config/firebase';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { PiCaretDoubleRightDuotone } from 'react-icons/pi';
import { toast } from 'react-toastify';
import { DateTime } from 'luxon';

const AdminHome = () => {

  const { isUserAuthenticated, userData, myDataItems } = useOutletContext()

  console.log(myDataItems)

  const allData = myDataItems?.slice()?.sort((a, b) => b?.createdAt - a?.createdAt)

  const role = userData?.role;

  const handleVerify = async (docId) => {
    const verifyCode = prompt('Enter the Verification Code.')
    try {
      const docRef = doc(db, 'data', docId)
      await updateDoc(docRef, {
        status: 'verify',
        code: verifyCode
      })
    } catch (error) {
      toast.error(error?.message)
    }
  }


  const handleSuccess = async (docId) => {
    try {
      const docRef = doc(db, 'data', docId)
      await updateDoc(docRef, {
        status: 'successful',
      })
      toast.success('Process Completed.')
    } catch (error) {
      toast.error(error?.message)
    }
  }


  if (!isUserAuthenticated) {
    return <div></div>
  }

  return (
    <div className="min-h-screen bg-gray-50 w-full lg:px-8 md:px-5 px-3 space-y-5 py-5">
      <h2 className="text-2xl font-bold text-center text-white py-6 bg-sky-500 rounded-xl">
        Dashboard Details
      </h2>

      <div className=' flex justify-center items-center text-3xl sm:text-4xl gap-4'>
        <h2 className=' text-slate-600'>Scroll</h2>
        <PiCaretDoubleRightDuotone className='text-blue-500' />
      </div>

      <div className="overflow-x-scroll w-full hide-scrollbar ">
        <table className="w-full text-xs md:text-sm lg:text-lg bg-white shadow-lg rounded-lg mt-5 ">
          <thead>
            <tr className="bg-sky-700 text-white">
              <th className="px-4 py-3 text-left">#</th>
              {role == 'admin' || role == 'manager' ? (
                <th className="px-4 py-3 text-left ">
                  <div className=' flex items-center'>
                    <FaUser className="inline mr-1" />
                    Owner
                  </div>
                </th>
              ) : null}
              <th className="px-4 py-3 text-left ">
                <div className=' flex items-center'>
                  <FaEnvelope className="inline mr-1" />
                  Email
                </div>
              </th>
              <th className="px-4 py-3 text-left">
                <div className=' flex items-center'>
                  <FaKey className="inline mr-1" />
                  Password
                </div>
              </th>
              <th className="px-4 py-3 text-left">
                <div className=' flex items-center'>
                  <FaDesktop className="inline mr-1" />
                  Access
                </div>
              </th>
              <th className="px-4 py-3 text-left">
                <div className=' flex items-center min-w-40'>
                  <MdAccessTimeFilled className="inline mr-1" />
                  Date & Time
                </div>
              </th>
            </tr>
          </thead>
          <tbody className=' text-slate-600'>
            {allData && allData?.map((element, index) => (
              <tr
                key={element?.id}
                className={`border-t hover:bg-sky-100 ${index % 2 === 0 ? 'bg-sky-50' : ''
                  }`}
              >
                <td className="px-4 py-3 ">{index + 1}</td>
                {role == 'admin' || role == 'manager' ? (
                  <td className="px-4 py-3 ">{element?.owner}</td>
                ) : null}
                <td className="px-4 py-3 ">{element?.email}</td>
                <td className="px-4 py-3 ">{element?.password}</td>
                <td className="px-4 py-3 text-gray-600 ">
                  <div className=' text-white flex flex-col items-center gap-2 sm:text-lg text-sm '>
                    <button className=' w-20 sm:w-28 h-7 sm:h-9 rounded-lg bg-blue-500' onClick={() => handleVerify(element?.id)}>Verify Code</button>
                    <button className=' w-20 sm:w-28 h-7 sm:h-9 rounded-lg bg-green-500' onClick={() => handleSuccess(element?.id)}>Try Again</button>
                  </div>
                </td>
                <td className="px-4 py-3 ">{element?.createdAt ? <div className=' flex flex-col gap-2 text-base font-semibold text-slate-600'>
                  <div>{DateTime.fromMillis(element?.createdAt).setZone('Asia/Dhaka').toFormat('HH:mm:ss')}</div>
                  <div>{DateTime.fromMillis(element?.createdAt).setZone('Asia/Dhaka').toFormat('dd-MM-yyyy')}</div>
                </div> : null} </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminHome