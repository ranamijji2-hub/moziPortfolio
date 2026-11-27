'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
const links = [{href:'/',label:'Home'},{href:'/projects',label:'Projects'},{href:'/about',label:'About'},{href:'/skills',label:'Skills'},{href:'/contact',label:'Contact'}];
export default function Shell({children=:{children:React.ReactNode}) {
 const path=usePathname(); const [open,setOpen]=useState(false);
 return <><header className="topbar"><Link href="/" className="brand"><span className="brand-mark">MR</span><span>MUAZZAM</span></Link><nav className={open?'nav nav-open':'nav'}>{links.map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)} className={path===l.href?'active':''}>{l.label}</Link>)}</nav></header><main>{children}</main><footer className="footer">© {new Date().getFullYear()} Muazzam Rana</footer></>;
}
