// Keep headings created by shared MDX components aligned with the article TOC.
export function headingAnchor(text:string):string {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g,'').replace(/\s+/g,'-');
}
