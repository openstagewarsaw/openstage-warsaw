import Site from '../components/Site'
import {getContent} from '../lib/sanity'
export const revalidate = 60
export default async function Home(){const content=await getContent();return <Site content={content}/>}
