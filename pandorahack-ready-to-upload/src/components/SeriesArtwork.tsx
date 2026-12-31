import Image from 'next/image';
import {series} from '@/lib/series';
import {Layers} from 'lucide-react';
export function Render({index,priority=false}:{index:number;priority?:boolean}){
 const p=series[index];
 return <Image className="render" width={1360} height={1000} src={'/'+p.slug+'.webp'} alt={p.alt+' — concept illustration'} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'}/>
}
export default function Viewer({index=0,cycle=false}:{index?:number;cycle?:boolean}){
 return <div className="viewer" data-index={index}>
 <div className="tools"><span>Concept render</span><button className="separate" aria-pressed="false"><Layers size={16}/><span>Exploded view</span></button></div>
 <div className="art"><Render index={index} priority/></div>
 <div className="rail">
 {cycle&&<button className="previous round" aria-label="Previous product">←</button>}
 <div className="caption" aria-live="polite"><strong>{series[index].name}</strong><small>{series[index].category}</small></div>
 {cycle&&<button className="next round" aria-label="Next product">→</button>}
 </div>
 </div>
}
