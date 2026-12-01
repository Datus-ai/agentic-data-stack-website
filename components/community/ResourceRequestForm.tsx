import config from '@/content/resource-delivery.json';
import {siteUrl} from '@/lib/community';
export default function ResourceRequestForm({zh}:{zh:boolean}) {
 return <form className="resource-request-form" data-resource-request action={`https://buttondown.com/api/emails/embed-subscribe/${config.buttondownUsername}`} method="post" target="_blank" rel="noopener noreferrer">

 <div className="resource-form-fields">{[
 ['metadata__full_name',zh?'姓名':'Full name','text','name',true],['email',zh?'邮箱':'Email','email','email',true],['metadata__phone',zh?'手机':'Phone','tel','tel',true],['metadata__company',zh?'你在哪家公司工作？':'Which company do you work for?','text','organization',true],['metadata__job_title',zh?'你的职位是什么？':'What is your job title?','text','organization-title',false]
 ].map(([name,label,type,autocomplete,required])=><label key={String(name)}>{String(label)} {required?<span className="field-requirement">{zh?'（必填）':'(required)'}</span>:<span className="field-requirement">{zh?'（选填）':'(optional)'}</span>}<input name={String(name)} type={String(type)} autoComplete={String(autocomplete)} required={Boolean(required)} maxLength={200}/></label>)}</div>
 <input type="hidden" name="metadata__resource_url" value={`${siteUrl}${config.downloadPath}`}/><input type="hidden" name="metadata__preferred_language" value={zh?'zh':'en'}/><input type="hidden" name="embed" value="1"/><input type="hidden" name="tag" value={config.tag}/><input type="hidden" name="metadata__requested_resource" value={config.resourceId}/><input type="hidden" name="metadata__consent_version" value={config.consentVersion}/>
 <label className="resource-consent"><input type="checkbox" name="metadata__newsletter_consent" value="agreed" required/><span>{zh?'我同意订阅 Agentic Data Stack Newsletter，接收社区活动、技术文章和资源更新，可随时退订。':'I agree to subscribe to the Agentic Data Stack newsletter for community events, technical articles and resources. I can unsubscribe at any time.'}</span></label>
 <p>{zh?'姓名、手机、公司和职位用于了解资料领取者；邮箱用于资料交付和 Newsletter 订阅。同意后，你的订阅将由 Buttondown 处理。':'Your name, phone, company and role help us understand our readers. Your email is used for resource delivery and the newsletter. With your consent, Buttondown will process your newsletter subscription.'}</p>
 <p className="resource-submit-note">{zh?'点击后将在新窗口由 Buttondown 处理提交。如果收到确认邮件，请点击邮件中的链接完成订阅，再查收活动资料邮件。':'Buttondown will handle your submission in a new tab. If you receive a confirmation email, follow its link to confirm your subscription, then look for the event resource email.'}</p>
 <button className="button" type="submit">{zh?'订阅并领取资料':'Subscribe & request resources'}</button><p className="subscribe-credit"><a href={`https://buttondown.com/refer/${config.buttondownUsername}`}>Powered by Buttondown.</a></p>
 </form>;
}
