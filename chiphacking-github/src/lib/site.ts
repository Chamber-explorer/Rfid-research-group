import {getCollection, type CollectionKey, type CollectionEntry} from 'astro:content';
export const indexable = import.meta.env.PUBLIC_INDEXABLE === 'true' && import.meta.env.VERCEL_ENV !== 'preview';
export const partners = [
  {slug:'manufacturers', name:'Manufacturers & suppliers', intro:'Introduce your hardware', text:'Describe a product, its intended users and the documentation available for evaluation.', email:import.meta.env.PUBLIC_MANUFACTURER_EMAIL || '', fields:['Company and website','Product name and category','Intended users and use cases','Technical documentation link','Contact name and email']},
  {slug:'distributors', name:'Distributors & resellers', intro:'Find hardware for your market', text:'Outline the products you need, the regions you serve and your expected order volume.', email:import.meta.env.PUBLIC_DISTRIBUTOR_EMAIL || '', fields:['Company and website','Country and sales regions','Products of interest','Estimated order volume','Contact name and email']}
];
if (partners[0].email && partners[0].email.trim().toLowerCase()===partners[1].email.trim().toLowerCase()) throw Error('Use separate partner inboxes.');
for (const p of partners) if(p.email && !/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(p.email)) throw Error('Invalid partner email setting.');
export async function entries<T extends CollectionKey>(name:T):Promise<CollectionEntry<T>[]> {
  const all = await getCollection(name);
  return all.filter(e=>!indexable || e.data.status==='published').sort((a,b)=>a.data.order-b.data.order);
}
