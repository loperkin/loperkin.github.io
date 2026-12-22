const el=id=>document.getElementById(id);
function update(){
 const w=Number(el('watts').value),cost=Math.round((25+w*26.28*.16)*100),diff=cost-12682;
 el('power').textContent=w+' W';el('pc').textContent='$'+(cost/100).toFixed(2);
 el('fill').style.width=cost/373+'%';
 el('delta').textContent=(diff>0?'The hub':'Reusing the PC')+' saves $'+(Math.abs(diff)/100).toFixed(2)+' over three years.';
}
el('watts').oninput=update;update()

// Only forward known campaign combinations. Never copy free-form URL data.
const checkout=document.querySelector('.cta');
if(checkout){
 const tags=new URLSearchParams(location.search);
 const source=tags.get('utm_source'),content=tags.get('utm_content');
 const slots=['youtube/description','youtube/pinned_comment','facebook/post','instagram/bio','tiktok/bio','x/post','pipbuilds/guide'];
 const medium=source==='youtube'?'video':source==='pipbuilds'?'referral':'social';
 if(tags.get('utm_campaign')==='first_room' && tags.get('utm_medium')===medium && slots.includes(source+'/'+content)){
  const target=new URL(checkout.href);
  target.search=new URLSearchParams({utm_source:source,utm_medium:medium,utm_campaign:'first_room',utm_content:content});
  checkout.href=target.href;
 }
}
