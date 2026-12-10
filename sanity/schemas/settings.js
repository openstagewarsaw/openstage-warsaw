import {defineType, defineField} from 'sanity'
import {bilingual, bilingualString} from './shared.js'
export default defineType({name:'siteSettings',title:'Ustawienia strony',type:'document',fields:[
 bilingualString('announcement','Pasek komunikatu u góry strony'), bilingualString('heroEyebrow','Mały tekst w hero'),
 bilingualString('heroTitle','Nagłówek hero'), bilingual('heroDescription','Opis hero'),
 bilingualString('manifestTitle','Nagłówek manifestu'), bilingual('manifestText','Tekst manifestu'),
 defineField({name:'instagram',title:'Instagram URL',type:'url'}), defineField({name:'contactEmail',title:'E-mail kontaktowy',type:'string'}),
 defineField({name:'organizerName',title:'Organizator / informacja w stopce',type:'string'}),
 defineField({name:'organizerUrl',title:'Link organizatora',type:'url'})
]})
