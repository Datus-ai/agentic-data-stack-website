'use client';
import config from '@/content/resource-delivery.json';
export default function ResourceRequestForm({zh}:{zh:boolean}) {
 const destination=(zh?'/zh':'')+'/resources/events/hangzhou/2026/request/success';
 return <form className="resource-request-form" data-resource-request onSubmit={e=>e.preventDefault()}>

 <div className="resource-form-fields">{[
 ['metadata__full_name',zh?'姓名':'Full name','text','name',true],['email',zh?'邮箱':'Email','email','email',true],['metadata__phone',zh?'手机':'Phone','tel','tel',true],['metadata__company',zh?'你在哪家公司工作？':'Which company do you work for?','text','organization',true],['metadata__job_title',zh?'你的职位是什么？':'What is your job title?','text','organization-title',false]
 ].map(([name,label,type,autocomplete,required])=><label key={String(name)}>{String(label)} {required?<span className="field-requirement">{zh?'（必填）':'(required)'}</span>:<span className="field-requirement">{zh?'（选填）':'(optional)'}</span>}<input name={String(name)} type={String(type)} autoComplete={String(autocomplete)} required={Boolean(required)} maxLength={200}/></label>)}</div>
 <input type="hidden" name="embed" value="1"/><input type="hidden" name="tag" value="hangzhou-2026-resources"/><input type="hidden" name="metadata__requested_resource" value={config.resourceId}/><input type="hidden" name="metadata__consent_version" value={config.consentVersion}/>
 <label className="resource-consent"><input type="checkbox" name="metadata__newsletter_consent" value="agreed" required/><span>{zh?'我同意订阅 Agentic Data Stack Newsletter，接收社区活动、技术文章和资源更新，可随时退订。':'I agree to subscribe to the Agentic Data Stack newsletter for community events, technical articles and resources. I can unsubscribe at any time.'}</span></label>
 <p>{zh?'姓名、手机、公司和职位用于了解资料领取者；邮箱用于资料交付和 Newsletter 订阅。同意后，你的订阅将由 Buttondown 处理。':'Your name, phone, company and role help us understand our readers. Your email is used for resource delivery and the newsletter. With your consent, Buttondown will process your newsletter subscription.'}</p>
 {!config.enabled&&<p className="resource-status">{zh?'当前为流程预览：填写后可以查看提交后的页面，不会保存信息或发送邮件。':'Flow preview: continue to view the confirmation page. No information is saved and no email is sent.'}</p>}
 <button className="button resource-preview-submit" type="button" data-destination={destination} onClick={e=>{const form=e.currentTarget.form;if(form?.reportValidity())window.location.assign(destination);}}>{zh?'发送资料到邮箱':'Email me the resources'}</button><p className="subscribe-credit"><a href={`https://buttondown.com/refer/${config.buttondownUsername}`}>Powered by Buttondown.</a></p>
 </form>;
}
