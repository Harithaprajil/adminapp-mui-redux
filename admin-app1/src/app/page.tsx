'use client'
import Image from 'next/image'
import styles from './page.module.css'
import SignIn from './components/sign-in/SignIn'
import Header from './components/Header'


export default function SignInPage() {
  return <>
  <Header/>
    <SignIn />;
  </>

}
