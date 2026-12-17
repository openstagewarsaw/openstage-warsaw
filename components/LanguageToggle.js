'use client'
import {useState} from 'react'
export default function LanguageToggle(){const [lang,setLang]=useState('pl');return <button className="lang" onClick={()=>{const next=lang==='pl'?'en':'pl';setLang(next);document.documentElement.lang=next;document.querySelectorAll('[data-pl][data-en]').forEach(el=>{el.textContent=(el.dataset[next]||el.dataset.pl||'').replace(/<br\s*\/?\s*>/gi,'\n')})}}>{lang==='pl'?'EN / PL':'PL / EN'}</button>}
