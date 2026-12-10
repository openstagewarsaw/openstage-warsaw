import {defineType, defineField} from 'sanity'
import {bilingual, bilingualString} from './shared.js'
export default defineType({name:'edition',title:'Poprzednie edycje',type:'document',fields:[
 defineField({name:'title',title:'Nazwa edycji',type:'string',validation:r=>r.required()}),
 defineField({name:'year',title:'Rok',type:'number',validation:r=>r.required()}),
 bilingual('description','Opis edycji'), defineField({name:'cover',title:'Zdjęcie okładkowe',type:'image',options:{hotspot:true}}),
 defineField({name:'gallery',title:'Galeria zdjęć',type:'array',of:[{type:'image',options:{hotspot:true}}]}),
 defineField({name:'videoUrl',title:'Link do aftermovie / wideo',type:'url'}),
 defineField({name:'externalUrl',title:'Link do relacji / wydarzenia',type:'url'}),
 defineField({name:'order',title:'Kolejność',type:'number',initialValue:10})
]})
