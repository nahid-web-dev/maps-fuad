import React, { useEffect } from 'react'
import { Link, useOutletContext, useParams } from 'react-router-dom'
import LogoImage from '../assets/img.png'
import { addClick } from '../config/firebase'

const Home = () => {

  const { username } = useParams()

  const { setLinkOwner } = useOutletContext()

  console.log(username)

  useEffect(
    () => {
      setLinkOwner(`${username}@gmail.com`)
      addClick(`${username}@gmail.com`)
    }, []
  )

  return (
    <div className=' relative h-screen w-full flex justify-center items-center'>
      <div className=" absolute top-0 left-0 h-screen w-full blur-[2px]" >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.5693930527423!2d144.95855721544715!3d-37.818435979751494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577f5d1f11f1c1b!2sFederation%20Square!5e0!3m2!1sen!2sau!4v1601360233956!5m2!1sen!2sau"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="Google Map"
        ></iframe>
      </div>

      <Link to='/signin' className=' text-black text-xl px-4 rounded-3xl bg-blue-400/60 backdrop-blur-sm z-10 flex justify-center items-center gap-1'><img className=' h-14 w-14' src={LogoImage} alt="logo" />Continue with Google</Link>

    </div>
  )
}

export default Home