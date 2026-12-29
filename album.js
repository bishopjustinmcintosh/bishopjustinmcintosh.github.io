(()=>{
const captions=['Praying together outdoors','A quiet moment of prayer','Christmas celebration','A Christmas embrace','Christmas smiles','Gathered for worship','Singing together','Fellowship in the pews','A reading during worship','Pentecostal Church of the Living God, Belleplaine, St. Andrew','Bishop Justin McIntosh and Minister Brunetta McIntosh'];
const originals=[]; // In caption order, relative paths to approved photos
const album=document.querySelector('#album'), church=document.querySelector('#churchPhoto'), hero=document.querySelector('.hero-grid .bible');
originals.forEach((src,i)=>{
 if(!src||!(album||church&&i===9||hero&&i===10))return;
 const img=new Image(),a=document.createElement('a');
 img.alt=captions[i];img.style.cssText='display:block;width:100%;height:auto;border-radius:14px;margin:1rem 0';
 a.href=src;a.hidden=true;a.append(img,document.createTextNode(captions[i]));
 if(album)album.append(a);
 img.onload=()=>{a.hidden=false;if(album)document.querySelector('#noPhotos').hidden=true;
 else if(church)church.append(a);else {a.style.color='inherit';hero.replaceWith(a)}};
 img.onerror=()=>a.remove();img.src=src;
});
})();