{
/* Bibliography for archive.html. To add a paper: add an entry to the right list.
   file: path within the site (gives a PDF/PS button); doi / arxiv / url: external links. */
const BIB={
 meno:[
  {a:"F. M. Meno",y:1991,t:"A Planck-length atomistic kinetic model of physical reality",v:"Physics Essays 4, 94 (1991)",file:"archive/meno/1996_meno_planck-length-atomistic-kinetic-model.pdf",n:"Archive copy: the author's typeset manuscript, 1996."},
  {a:"F. M. Meno",y:1994,t:"Electromagnetics as fluid mechanics",v:"Physics Essays 7 (4), 450–452 (1994)",url:"https://physicsessays.org/browse-journal-2/product/650-10-f-m-meno-electromagnetics-as-fluid-mechanics.html"},
  {a:"F. M. Meno",y:1995,t:"Article in Physics Essays (title to be confirmed)",v:"Physics Essays 8, 245 (1995)"},
  {a:"F. M. Meno",y:1996,t:"Aether, gyrons and the photon",v:"Unpublished manuscript (December 1996)",file:"archive/meno/1996_meno_aether-gyrons-and-the-photon.ps",n:"PostScript file; a PDF copy is to come."},
  {a:"F. M. Meno",y:1997,t:"The photon as an aether wave and its quantized parameters",v:"Physics Essays (June 1997)"},
  {a:"F. M. Meno",y:1998,t:"A smaller bang?",v:"Physics Essays (June 1998)"},
  {a:"F. M. Meno",y:1998,t:"The photon and its dynamic structure",v:"Physics Essays (September 1998)"},
  {a:"F. M. Meno and K. Awada",y:1998,t:"Galaxy size limit",v:"Physics Essays (December 1998)"},
  {a:"F. M. Meno and K. Awada",y:1999,t:"Galaxy evolution",v:"Physics Essays (March 1999)"},
  {a:"F. M. Meno",y:2000,t:"Cats, Atoms, Gyrons, Aether, and the Universe: Something for Everyone",v:"Book, AEtherpress, Pittsburgh (2000)"},
  {a:"F. M. Meno",y:2003,t:"Physics and the Universe",v:"Web page, gyrons.net (archived July 2003)",file:"archive/meno/gyrons-net-2003/physics.html",kind:"Web page"}
 ],
 saul:[
  {a:"L. A. Saul",y:2003,t:"Spin waves as metric in a kinetic space-time",v:"Physics Letters A 314, 472–478 (2003)",doi:"10.1016/S0375-9601(03)00947-2",arxiv:"gr-qc/0304063",file:"archive/papers/2003_saul_spin-waves-as-metric-in-a-kinetic-space-time.pdf"},
  {a:"L. A. Saul",y:2004,t:"The dynamic space of general relativity in second atomization",v:"arXiv preprint (2004; revised 2005)",arxiv:"gr-qc/0405132",file:"archive/papers/2004_saul_dynamic-space-of-general-relativity-in-second-atomization.pdf"},
  {a:"L. A. Saul",y:2015,t:"Statistical models of light with an example in relativistic dynamics",v:"Electronic Journal of Theoretical Physics 12 (IYL15-34), 205–210 (2015)",file:"archive/papers/2015_saul_statistical-models-of-light_EJTP.pdf"},
  {a:"L. Saul",y:2026,t:"Electrogravitics IV: general relativity from kinetic subspace",v:"Preprint (October 2026)",file:"archive/papers/2026-10_saul_electrogravitics-IV_general-relativity-from-kinetic-subspace.pdf"},
  {a:"L. Saul",y:2026,t:"Helical breathing solitons on the Madelung surface of a quaternionic spin fluid",v:"Preprint (October 2026)",file:"archive/papers/2026-10_saul_helical-breathing-solitons-quaternionic-spin-fluid.pdf"},
  {a:"L. Saul",y:2026,t:"An analog model of electromagnetism and gravity from a quaternionic spin fluid",v:"Preprint (November 2026)",file:"archive/papers/2026-11_saul_analog-model-em-and-gravity-quaternionic-spin-fluid.pdf"}
 ],
 kyriazi:[
  {a:"H. Kyriazi",y:2019,t:"A mechanical paradigm for the universe I. Atomistic explanation vs. spiritualistic description",v:"Self-published (2019), via ResearchGate and Academia.edu",url:"https://www.researchgate.net/profile/Harold-Kyriazi/research"},
  {a:"H. Kyriazi",y:2023,t:"A mechanical paradigm for the universe III. Nucleon and nuclear structure, strong force, electromagnetism, inertia, and quantum phenomena",v:"Self-published (June 2023)",file:"archive/kyriazi/2023_kyriazi_mechanical-paradigm-III_nucleon-structure.pdf"},
  {a:"H. Kyriazi",y:2023,t:"A mechanical paradigm for the universe IV. Quantum gravity: a viable form of Fatio/Le Sage-style push gravity",v:"Self-published (October 2023)",file:"archive/kyriazi/2023_kyriazi_mechanical-paradigm-IV_quantum-gravity.pdf"},
  {a:"H. Kyriazi",y:2024,t:"A mechanical paradigm for the universe V. Cosmology under gyron aether theory: out with the Big Bang, in with the Big Crystallization",v:"Self-published (March 2024)",file:"archive/kyriazi/2024_kyriazi_mechanical-paradigm-V_cosmology.pdf"},
  {a:"H. Kyriazi",y:2024,t:"A grand unified field theory: gyron aether theory in a nutshell, or… life is a gas!",v:"Self-published summary (September 2024)",file:"archive/kyriazi/2024_kyriazi_gyron-aether-theory-in-a-nutshell.pdf"},
  {a:"H. Kyriazi",y:2025,t:"A mechanical paradigm for the universe II. Toroidal vortex structure of the vacuum and matter, or, order from chaos",v:"Self-published (revised May 2025)",url:"https://www.researchgate.net/publication/320131207",file:"archive/kyriazi/2025_kyriazi_mechanical-paradigm-II_vacuum-and-matter.pdf"},
  {a:"H. T. Kyriazi",y:2026,t:"A Planck-length atomistic grand unified aetheric field theory",v:"Physics Essays 39 (3), 374 (2026)",doi:"10.4006/0836-1398-39.3.374",file:"archive/kyriazi/2026_kyriazi_physics-essays_planck-length-atomistic-aetheric-field-theory.pdf"}
 ]
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kind=e=>e.kind||(e.file?(e.file.endsWith('.ps')?'PS':e.file.endsWith('.html')?'Web page':'PDF'):'');
for(const ol of document.querySelectorAll('[data-bib]')){
 const list=(BIB[ol.dataset.bib]||[]).slice().sort((p,q)=>p.y-q.y);
 ol.innerHTML=list.map(e=>{
  const links=[];
  if(e.file)links.push(`<a class="get" href="${esc(e.file)}">${esc(kind(e))}</a>`);
  if(e.doi)links.push(`<a href="https://doi.org/${esc(e.doi)}">doi:${esc(e.doi)}</a>`);
  if(e.arxiv)links.push(`<a href="https://arxiv.org/abs/${esc(e.arxiv)}">arXiv:${esc(e.arxiv)}</a>`);
  if(e.url)links.push(`<a href="${esc(e.url)}">Link</a>`);
  return `<li class="bib${e.file?'':' nofile'}"><span class="by">${esc(e.a)} (${e.y}).</span> <span class="ti">${esc(e.t)}.</span> <i class="ve">${esc(e.v)}.</i>${e.n?` <span class="bn">${esc(e.n)}</span>`:''}${links.length?`<span class="bl">${links.join('')}</span>`:''}</li>`}).join('');
}
}
