(()=>{
const photos=[
 {src:'worship-and-praise.webp',caption:'Singing together',width:1536,height:1152},
 {src:'church-community.webp',caption:'Fellowship in the pews',width:1536,height:864},
 {src:'christmas-fellowship.webp',caption:'Christmas celebration',width:1152,height:1536},
 {src:'church-life.webp',caption:'Gathered for worship',width:1152,height:1536},
 {src:'celebrating-together.webp',caption:'Christmas smiles',width:1152,height:1536}
];
const leadership={src:'bishop-and-minister-mcintosh.webp',caption:'Bishop Justin McIntosh and Minister Brunetta McIntosh',width:1230,height:1536};
const album=document.querySelector('#album'),hero=document.querySelector('.hero-grid .bible');
function photoLink(photo){
 const a=document.createElement('a'),img=new Image();
 a.href=photo.src;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','View '+photo.caption+' in full size');
 img.alt=photo.caption;img.width=photo.width;img.height=photo.height;a.append(img);return {a,img};
}
if(album)for(const photo of photos){
 const figure=document.createElement('figure'),{a,img}=photoLink(photo),caption=document.createElement('figcaption');
 if(photo.width>photo.height)figure.className='wide';
 caption.textContent=photo.caption;figure.hidden=true;figure.append(a,caption);album.append(figure);
 img.onload=()=>{figure.hidden=false;document.querySelector('#noPhotos').hidden=true};
 img.onerror=()=>figure.remove();img.src=photo.src;
}
if(hero){
 const {a,img}=photoLink(leadership);a.className='hero-leadership';a.append(document.createTextNode(leadership.caption));
 img.onload=()=>hero.replaceWith(a);img.src=leadership.src;
}
})();

