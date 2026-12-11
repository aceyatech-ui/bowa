const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')}));
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
const brandTrack=document.querySelector('.brand-track');
if(brandTrack){[...brandTrack.children].forEach(item=>{const copy=item.cloneNode(true);copy.setAttribute('aria-hidden','true');if(copy.tagName==='IMG')copy.alt='';brandTrack.appendChild(copy)})}

const stack=document.querySelector('.stack-stage');
stack?.addEventListener('click',event=>{const card=event.target.closest('.stack-card');if(!card)return;stack.appendChild(stack.firstElementChild);const cards=[...stack.children];cards.forEach((item,index)=>{item.style.zIndex=String(cards.length-index);item.setAttribute('aria-label',index===0?'Show next skincare image':'Skincare image '+(index+1))})});

const enquiryForm=document.querySelector('#enquiry-form');
enquiryForm?.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(enquiryForm);const subject=encodeURIComponent('UGC collaboration enquiry: '+data.get('brand'));const body=encodeURIComponent('Hello Blessing,\n\nI would like to discuss a project with you.\n\nName: '+data.get('name')+'\nBrand: '+data.get('brand')+'\nEmail: '+data.get('email')+'\nProject: '+data.get('project')+'\n\nProject details:\n'+(data.get('details')||'Not provided')+'\n\nThank you.');window.location.href='mailto:blessingowa.ugc@gmail.com?subject='+subject+'&body='+body;});
