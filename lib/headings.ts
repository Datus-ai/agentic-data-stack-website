// Keep headings created by shared MDX components aligned with the article TOC.
export function headingAnchor(text:string):string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu,'').replace(/\s+/g,'-');
}
