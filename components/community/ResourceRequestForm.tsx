import config from '@/content/resource-delivery.json';
import {siteUrl} from '@/lib/community';
export default function ResourceRequestForm({zh}:{zh:boolean}) {
 return <form className="resource-request-form" data-resource-request action={`https://buttondown.com/api/emails/embed-subscribe/${config.buttondownUsername}`} method="post">

 <div className="resource-form-fields">{[
 ['metadata__name',zh?'姓名':'Full name','text','name',true],['email',zh?'邮箱':'Email','email','email',true],['metadata__company',zh?'你在哪家公司工作？':'Which company do you work for?','text','organization',true],['metadata__role',zh?'你的职位是什么？':'What is your job title?','text','organization-title',false]
 ].map(([name,label,type,autocomplete,required])=><label key={String(name)}>{String(label)} {required?<span className="field-requirement">{zh?'（必填）':'(required)'}</span>:<span className="field-requirement">{zh?'（选填）':'(optional)'}</span>}<input name={String(name)} type={String(type)} autoComplete={String(autocomplete)} required={Boolean(required)} maxLength={200}/></label>)}</div>
 <input type="hidden" name="metadata__lang" value={zh?'chinese':'english'}/>
 <input type="hidden" name="metadata__resource_url" value={`${siteUrl}${config.downloadPath}`}/><input type="hidden" name="embed" value="1"/><input type="hidden" name="tag" value={config.tag}/><input type="hidden" name="metadata__requested_resource" value={config.resourceId}/><input type="hidden" name="metadata__consent_version" value={config.consentVersion}/>
 <label className="resource-consent"><input type="checkbox" name="metadata__newsletter_consent" value="agreed"/><span>{zh?'（选填）我愿意订阅 Agentic Data Stack Newsletter，接收社区活动、技术文章和资源更新，可随时退订。':'(Optional) I would like to receive the Agentic Data Stack newsletter with community events, technical articles and resources. I can unsubscribe at any time.'}</span></label>
 <p>{zh?'姓名、公司和职位用于了解资料领取者，邮箱用于发送资料。Newsletter 为选填项，不影响提交资料申请。':'Your name, company and role help us understand our readers. Your email is used for resource delivery. Newsletter signup is optional and is not required to request the slides.'}</p>
 <p className="resource-submit-note">{zh?'提交将由 Buttondown 处理。如果收到邮箱确认邮件，请按邮件提示确认，再查收活动资料邮件。':'Buttondown will handle your submission. If you receive an email confirmation request, follow the instructions, then look for the event resource email.'}</p>
 <button className="button" type="submit">{zh?'获取活动资料':'Get event resources'}</button><p className="subscribe-credit"><a href={`https://buttondown.com/refer/${config.buttondownUsername}`}>Powered by Buttondown.</a></p>
 </form>;
}
