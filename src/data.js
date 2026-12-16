export const nav = ['Home','Research','Publications','Insights','Projects','CV','Contact'];
export const email = 'bderessa@uwaterloo.ca';
export const profiles = {
  ORCID:'https://orcid.org/0000-0002-9612-8695',
  GitHub:'https://github.com/BiniyamDeressa',
  LinkedIn:'https://ca.linkedin.com/in/biniyamderessa'
};
const journal='IACR Communications in Cryptology';
const authors='Biniyam Deressa and M. Anwar Hasan';
export const papers = [
  {id:'zkExp', year:2026, type:'Journal', venue:journal, volume:3, number:1, authors,
   title:'zkExp: Zero-Knowledge Succinct Exponentiation Proofs',doi:'10.62056/ahsg893y6',
   note:'How can someone check an exponentiation without learning the private inputs? zkExp studies succinct zero-knowledge proofs for this operation.'},
  {id:'zkMaP', year:2025, type:'Journal', venue:journal, volume:2, number:3, authors,
   title:'zkMaP: Zero-Knowledge Succinct Non-Interactive Matrix Multiplication Proofs',doi:'10.62056/angy11fgx',
   note:'Matrix multiplication is a building block of machine learning. zkMaP lets a prover demonstrate that a matrix product is correct without an interactive exchange with the verifier.'},
  {id:'TrustBandit', year:2024, type:'Conference', venue:'IEEE INFOCOM 2024 – IEEE Conference on Computer Communications Workshops (INFOCOM WKSHPS)',authors,
   title:'TrustBandit: Optimizing Client Selection for Robust Federated Learning Against Poisoning Attacks',doi:'10.1109/INFOCOMWKSHPS61880.2024.10620802',pages:'1--8',
   note:'A server chooses clients for each training round with limited information about past contributions. TrustBandit treats that choice as a bandit problem, balancing exploration with evidence about client reliability.'},
  {id:'Thesis',year:2026,type:'Dissertation',venue:'University of Waterloo',authors:'Biniyam Deressa',url:'https://hdl.handle.net/10012/23667',
   title:'Towards Trustworthy Federated Learning: Security, Privacy, and Verifiability',
   note:'My dissertation examines three decisions in federated learning. Who should train the model? What can the server learn from updates? How can participants check the computation?'}
].map(p=>({...p,url:p.url||'https://doi.org/'+p.doi})).sort((a,b)=>b.year-a.year);
export function bib(p){
 const [kind,field]={Journal:['article','journal'],Conference:['inproceedings','booktitle'],Dissertation:['phdthesis','school']}[p.type];
 const fields={title:'{'+p.title+'}',author:p.authors,[field]:p.venue,year:p.year,volume:p.volume,number:p.number,pages:p.pages,doi:p.doi,url:p.url};
 return '@'+kind+'{Deressa'+p.year+p.id+',\n'+Object.entries(fields).filter(([,v])=>v).map(([k,v])=>'  '+k+' = {' +v+'}').join(',\n')+'\n}';
}
export const areas=[
 {title:'Trustworthy intelligence',brief:'Robust learning from distributed data, even when some participants act maliciously.',question:'Who should contribute to the next training round?',body:'In federated learning, a server combines updates from clients it cannot fully observe. I study how to select participants when a poisoned update can affect the model that everyone shares.',work:'TrustBandit'},
 {title:'Cryptographic security',brief:'Privacy for collaborative computation through encryption and zero-knowledge proofs.',question:'What can a server detect without seeing individual updates?',body:'Hiding client updates makes it harder to spot harmful contributions. My doctoral work investigates how a server can look for anomalies in encrypted groups of updates while protecting individual contributions.',work:'Thesis'},
 {title:'Verifiable computing',brief:'Succinct proofs that let others check a computation without repeating it.',question:'How much work should a verifier have to do?',body:'A matrix product may be expensive to recompute and its inputs may be confidential. I study proof systems that let a verifier check a claimed result while the prover keeps sensitive values private.',work:'zkMaP'}
];
export const ideas=[
 ['Federated learning','Can Federated Learning Truly Be Trusted?','How the choice of training participants shapes the reliability of a shared model.'],
 ['Applied cryptography','Designing Confidential Payments for the Post-Quantum Era','What a payment system needs to hide, and what a verifier still needs to check.'],
 ['Trustworthy AI','Beyond Privacy: Why AI Systems Need Verifiability','Why keeping inputs private leaves a separate question about whether a computation was performed correctly.']
];
