import {createClient} from 'next-sanity'
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
export const sanityConfigured = Boolean(projectId && projectId !== 'your_project_id')
export const client = sanityConfigured ? createClient({
  projectId, dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-01', useCdn: true
}) : null
export async function getContent() {
 if (!client) return {artists:[],events:[],editions:[],news:[],partners:[],settings:null}
 const query = `{
  "artists": *[_type == "artist" && featured == true] | order(order asc){_id,name,"image":portrait.asset->url,genre,instagram,spotify,website},
  "events": *[_type == "event" && status == "upcoming" && date >= now()] | order(date asc)[0...3]{_id,title,date,venue,address,description,ticketUrl,"image":cover.asset->url},
  "editions": *[_type == "edition"] | order(year desc){_id,title,year,description,"image":cover.asset->url,videoUrl,externalUrl},
  "news": *[_type == "news" && published == true] | order(publishedAt desc)[0...4]{_id,title,publishedAt,excerpt,link},
  "partners": *[_type == "partner"] | order(order asc){_id,name,"logo":logo.asset->url,url},
  "settings": *[_type == "siteSettings"][0]
 }`
 return await client.fetch(query)
}
