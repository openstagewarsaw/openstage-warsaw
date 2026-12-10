import {defineType, defineField} from 'sanity'
export default defineType({name:'partner',title:'Partnerzy',type:'document',fields:[
 defineField({name:'name',title:'Nazwa partnera',type:'string',validation:r=>r.required()}),
 defineField({name:'logo',title:'Logo partnera',type:'image',options:{hotspot:true},validation:r=>r.required()}),
 defineField({name:'url',title:'Strona WWW',type:'url'}), defineField({name:'order',title:'Kolejność',type:'number',initialValue:10})
]})
