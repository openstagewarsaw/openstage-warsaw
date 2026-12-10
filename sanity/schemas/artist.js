import {defineType, defineField} from 'sanity'
import {bilingualString} from './shared.js'
export default defineType({name:'artist', title:'Artyści', type:'document', fields:[
 defineField({name:'name',title:'Nazwa artysty / zespołu',type:'string',validation:r=>r.required()}),
 defineField({name:'slug',title:'Adres (slug)',type:'slug',options:{source:'name',maxLength:80}}),
 defineField({name:'portrait',title:'Gotowy polaroid (PNG/JPG)',type:'image',options:{hotspot:true},validation:r=>r.required()}),
 bilingualString('genre','Gatunek'), defineField({name:'instagram',title:'Instagram URL',type:'url'}),
 defineField({name:'spotify',title:'Spotify URL',type:'url'}), defineField({name:'website',title:'Strona WWW',type:'url'}),
 defineField({name:'order',title:'Kolejność',type:'number',initialValue:10}),
 defineField({name:'featured',title:'Wyróżniony',type:'boolean',initialValue:true})
], orderings:[{title:'Kolejność',name:'orderAsc',by:[{field:'order',direction:'asc'}]}]})
