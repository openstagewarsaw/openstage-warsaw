import {defineType, defineField} from 'sanity'
import {bilingual, bilingualString} from './shared.js'
export default defineType({name:'news',title:'Aktualności',type:'document',fields:[
 bilingualString('title','Tytuł'), defineField({name:'slug',title:'Adres (slug)',type:'slug',options:{source:'title.pl'}}),
 defineField({name:'publishedAt',title:'Data publikacji',type:'datetime',initialValue:()=>new Date().toISOString()}),
 bilingual('excerpt','Zajawka'), bilingual('body','Treść'),
 defineField({name:'cover',title:'Zdjęcie',type:'image',options:{hotspot:true}}), defineField({name:'link',title:'Link zewnętrzny',type:'url'}),
 defineField({name:'published',title:'Opublikuj',type:'boolean',initialValue:false})
]})
