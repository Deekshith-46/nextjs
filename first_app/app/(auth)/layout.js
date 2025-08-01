'use client'

import './style.css'
import { usePathname } from 'next/navigation'
import Link from "next/link"
import { useState } from 'react'
const navLinks = [
    {name:'Register', href:'/register'},
    {name:'Login', href:'/login'},
    {name:'Forget Password', href:'/forget-password'}
]

const AuthLayout = ({children})=>{
    const pathname = usePathname();
    const [input, setInput]= useState('');
    return (
        <>
        <input value={input} placeholder='Enter value' onChange={e=>setInput(e.target.value)}/>
         {navLinks.map((link)=>{
            const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href != '/');
            return (
                <Link className={isActive ? 'font-bold mr-4':'text-amber-400 mr-4'} key={link.name} href={link.href}>
                 {link.name}
                </Link>
            )
         })}
        {children}
        </>
    )
}
export default AuthLayout