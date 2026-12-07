import {digestCategoryTitle} from '@/lib/update-records';
import {headingAnchor} from '@/lib/headings';
import {localPath,type Locale} from '@/lib/community';

export default function DigestCategory({slug,locale}:{slug:string;locale:Locale}) {
  const title=digestCategoryTitle(slug,locale);
  return <h2 id={headingAnchor(title)}><a href={localPath(`/resources/${slug}`,locale)}>{title}</a></h2>;
}
