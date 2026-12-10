import {defineType, defineField} from 'sanity'
import {bilingual, bilingualString} from './shared.js'
export default defineType({name:'event',title:'Wydarzenia',type:'document',fields:[
 defineField({name:'title',title:'Nazwa wydarzenia',type:'string',validation:r=>r.required()}),
 defineField({name:'date',title:'Data i godzina',type:'datetime',validation:r=>r.required()}),
 defineField({name:'venue',title:'Miejsce',type:'string'}), defineField({name:'address',title:'Adres',type:'string'}),
 bilingual('description','Opis'), bilingualString('ctaLabel','Tekst przycisku'),
 defineField({name:'ticketUrl',title:'Link do biletów / wydarzenia',type:'url'}),
 defineField({name:'status',title:'Status',type:'string',options:{list:[{title:'Nadchodzące',value:'upcoming'},{title:'Zakończone',value:'past'}]},initialValue:'upcoming'}),
 defineField({name:'cover',title:'Zdjęcie wydarzenia',type:'image',options:{hotspot:true}})
]})
