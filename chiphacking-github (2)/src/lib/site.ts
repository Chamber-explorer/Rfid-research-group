import {getCollection, type CollectionKey, type CollectionEntry} from 'astro:content';
export const indexable = import.meta.env.PUBLIC_INDEXABLE === 'true' && import.meta.env.VERCEL_ENV !== 'preview';

export const contactEmail = 'michelle@rfidresearchgroup.com';
export const inquiryLink = (subject = 'ChipHacking | Partnership inquiry') =>
  'mailto:' + contactEmail + '?subject=' + encodeURIComponent(subject);

export const partners = [
  {
    slug: 'manufacturers', name: 'Manufacturers & suppliers',
    subject: 'ChipHacking | Manufacturer or supplier inquiry',
    intro: 'Introduce your hardware',
    text: 'Tell us what your product does, who uses it and where we can find the technical documentation.',
    fields: ['Product name and category', 'Intended users and use cases', 'Documentation URL (optional)']
  },
  {
    slug: 'distributors', name: 'Distributors & resellers',
    subject: 'ChipHacking | Distribution inquiry',
    intro: 'Find hardware for your market',
    text: 'Tell us which products you need, the regions you serve and your expected order volume.',
    fields: ['Products of interest', 'Country and sales regions', 'Estimated order volume (optional)']
  }
];
export async function entries<T extends CollectionKey>(name:T):Promise<CollectionEntry<T>[]> {
  const all = await getCollection(name);
  return all.filter(e=>!indexable || e.data.status==='published').sort((a,b)=>a.data.order-b.data.order);
}
