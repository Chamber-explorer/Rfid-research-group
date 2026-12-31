import Script from 'next/script'
import {Hero} from '@/components/Hero'
import {Product} from '@/components/Product'
import {Shop} from '@/components/Shop'
export default function Home(){
 return <><Hero/><main><Product/><Shop/></main><Script src="/viewer.js" strategy="afterInteractive"/></>;
}
