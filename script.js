const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')}));
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
const brandTrack=document.querySelector('.brand-track');
if(brandTrack){[...brandTrack.children].forEach(item=>{const copy=item.cloneNode(true);copy.setAttribute('aria-hidden','true');if(copy.tagName==='IMG')copy.alt='';brandTrack.appendChild(copy)})}

const stack=document.querySelector('.stack-stage');
stack?.addEventListener('click',event=>{const card=event.target.closest('.stack-card');if(!card)return;stack.appendChild(stack.firstElementChild);const cards=[...stack.children];cards.forEach((item,index)=>{item.style.zIndex=String(cards.length-index);item.setAttribute('aria-label',index===0?'Show next skincare image':'Skincare image '+(index+1))})});

// Load TikTok's official oEmbed player for each supplied video URL.
// If TikTok blocks the request or a post is unavailable, keep its direct link usable.
document.querySelectorAll('.tiktok-embed-slot[data-tiktok-url]').forEach(async slot=>{
  const videoUrl=slot.dataset.tiktokUrl;
  try{
    const response=await fetch('https://www.tiktok.com/oembed?url='+encodeURIComponent(videoUrl),{headers:{'Accept':'application/json'}});
    if(!response.ok)throw new Error('TikTok embed request failed');
    const data=await response.json();
    if(!data.html)throw new Error('TikTok returned no embed markup');
    const template=document.createElement('template');
    template.innerHTML=data.html.trim();
    const player=template.content.querySelector('iframe');
    if(player){
      player.title='TikTok video';
      player.loading='lazy';
      player.allowFullscreen=true;
      player.style.width='100%';
      player.style.height='100%';
      player.style.border='0';
      slot.replaceChildren(player);
    }else{
      const quote=template.content.querySelector('blockquote.tiktok-embed');
      if(!quote)throw new Error('TikTok embed markup was not recognized');
      slot.replaceChildren(quote);
      if(!document.querySelector('script[data-tiktok-embed-loader]')){
        const loader=document.createElement('script');
        loader.async=true;
        loader.src='https://www.tiktok.com/embed.js';
        loader.dataset.tiktokEmbedLoader='true';
        document.body.appendChild(loader);
      }
    }
  }catch(error){
    slot.classList.add('embed-fallback');
  }
});

const enquiryForm=document.querySelector('#project-enquiry-form');
if(enquiryForm){
  const status=enquiryForm.querySelector('#enquiry-status');
  const submitButton=enquiryForm.querySelector('button[type="submit"]');
  const emailField=enquiryForm.querySelector('#enquiry-email');
  const replyToField=enquiryForm.querySelector('#enquiry-replyto');
  enquiryForm.addEventListener('submit',async event=>{
    event.preventDefault();
    if(!enquiryForm.reportValidity())return;
    if(replyToField&&emailField)replyToField.value=emailField.value.trim();
    const originalLabel=submitButton.textContent;
    submitButton.disabled=true;
    submitButton.textContent='Sending…';
    if(status)status.textContent='Sending your enquiry…';
    try{
      const formData=Object.fromEntries(new FormData(enquiryForm).entries());
      const response=await fetch(enquiryForm.action,{
        method:'POST',
        headers:{
          'Accept':'application/json',
          'Content-Type':'application/json'
        },
        body:JSON.stringify(formData)
      });
      const result=await response.json();
      if(!response.ok||result.success===false||result.success==='false'||result.error){
        throw new Error(result.message||result.error||'The form service rejected the submission. Please try again.');
      }
      enquiryForm.reset();
      if(status)status.textContent='Thank you! Your enquiry has been submitted. Blessing will be in touch.';
    }catch(error){
      if(status)status.textContent=error.message||'Sorry, the enquiry could not be sent right now. Please try again or use WhatsApp.';
    }finally{
      submitButton.disabled=false;
      submitButton.textContent=originalLabel;
    }
  });
}
