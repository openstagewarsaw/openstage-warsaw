import {defineField} from 'sanity'
export const bilingual = (name, title) => defineField({name, title, type: 'object', fields: [
  {name: 'pl', title: 'Polski', type: 'text', rows: 3},
  {name: 'en', title: 'English', type: 'text', rows: 3}
]})
export const bilingualString = (name, title) => defineField({name, title, type: 'object', fields: [
  {name: 'pl', title: 'Polski', type: 'string'},
  {name: 'en', title: 'English', type: 'string'}
]})
