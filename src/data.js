export const nav = ['Home','Research','Publications','Insights','Projects','CV','Contact'];
export const email = 'bderessa@uwaterloo.ca';
export const profiles = {
  ORCID:'https://orcid.org/0000-0002-9612-8695',
  GitHub:'https://github.com/BiniyamDeressa',
  LinkedIn:'https://ca.linkedin.com/in/biniyamderessa'
};
const journal='IACR Communications in Cryptology';
const authors='Biniyam Deressa and M. Anwar Hasan';
export const scholar='https://scholar.google.com/scholar?q=author%3A%22Biniyam+Deressa%22+Hasan';
export const fellowship='https://ibetphd.ca/stories/biniyam-deressa/';
export const waterloo='https://uwaterloo.ca/electrical-computer-engineering/events/phd-defence-notice-towards-trustworthy-federated-learning';
export const papers = [
  {
   id:'ADAPT', year:2026, type:'Preprint', authors,
   title:'ADAPT: Change-Point-Aware Client Selection for Byzantine Federated Learning under Non-Stationary Adversaries',
   venue:'arXiv preprint · 2612.34076 [cs.LG]', arxiv:'2612.34076', category:'cs.LG',
   url:'https://arxiv.org/abs/2612.34076', pdf:'https://arxiv.org/pdf/2612.34076',
   code:'https://github.com/BiniyamDeressa/ADAPT',
   tags:['Federated learning','Change-point detection','Byzantine robustness','Client selection'],
   contribution:'We show how rarely querying a client can delay detection of a change in its behavior. We then study two ways to adapt client selection when past reputations become unreliable.',
   note:'ADAPT-R uses feedback from selected clients and selectively resets reputations after an alarm. We evaluate it on image and handwriting classification tasks. ADAPT-M adds a fresh random monitoring sample each round. We analyze its detection delay and how often it selects Byzantine clients under explicit assumptions.'
  },
  {id:'zkExp', tags:['Zero-knowledge proofs','Exponentiation'], contribution:'zkExp encodes the steps of exponentiation as a computation trace so a verifier can check a succinct proof while the inputs remain private.', year:2026, type:'Journal', venue:journal, volume:3, number:1, authors,
   title:'zkExp: Zero-Knowledge Succinct Exponentiation Proofs',doi:'10.62056/ahsg893y6',
   note:'How can someone check an exponentiation without learning the private inputs? zkExp studies succinct zero-knowledge proofs for this operation.'},
  {id:'zkMaP',tags:['Matrix multiplication','Succinct arguments'], contribution:'zkMaP reduces the task of checking a matrix product to an inner-product relation and uses a polynomial identity to verify it in zero knowledge.', year:2025, type:'Journal', venue:journal, volume:2, number:3, authors,
   title:'zkMaP: Zero-Knowledge Succinct Non-Interactive Matrix Multiplication Proofs',doi:'10.62056/angy11fgx',
   note:'Matrix multiplication is a building block of machine learning. zkMaP lets a prover demonstrate that a matrix product is correct without an interactive exchange with the verifier.'},
  {id:'TrustBandit',tags:['Federated learning','Adversarial robustness','Online learning'],contribution:'TrustBandit uses a multi-armed bandit to learn which clients to select from partial feedback, limiting the influence of poisoned updates.', year:2024, type:'Conference', venue:'IEEE INFOCOM 2024 – IEEE Conference on Computer Communications Workshops (INFOCOM WKSHPS)',authors,
   title:'TrustBandit: Optimizing Client Selection for Robust Federated Learning Against Poisoning Attacks',doi:'10.1109/INFOCOMWKSHPS61880.2024.10620802',pages:'1--8',
   note:'A server chooses clients for each training round with limited information about past contributions. TrustBandit treats that choice as a bandit problem, balancing exploration with evidence about client reliability.'},
  {id:'Thesis',tags:['Federated learning','Encrypted aggregation','Verifiable ML'],contribution:'The dissertation connects client selection, anomaly detection over encrypted updates and proofs of computation in a modular framework for federated learning.',year:2026,type:'Dissertation',venue:'University of Waterloo',authors:'Biniyam Deressa',url:'https://hdl.handle.net/10012/23667',
   title:'Towards Trustworthy Federated Learning: Security, Privacy, and Verifiability',
   note:'My dissertation examines three decisions in federated learning. Who should train the model? What can the server learn from updates? How can participants check the computation?'}
].map(p=>({...p,url:p.url||'https://doi.org/'+p.doi})).sort((a,b)=>b.year-a.year);
export function bib(p){
 if(p.arxiv)return `@misc{Deressa${p.year}${p.id},
  title = {{${p.title}}},
  author = {${p.authors}},
  year = {${p.year}},
  eprint = {${p.arxiv}},
  archivePrefix = {arXiv},
  primaryClass = {${p.category}},
  url = {${p.url}}
}`;
 const [kind,field]={Journal:['article','journal'],Conference:['inproceedings','booktitle'],Dissertation:['phdthesis','school']}[p.type];
 const fields={title:'{'+p.title+'}',author:p.authors,[field]:p.venue,year:p.year,volume:p.volume,number:p.number,pages:p.pages,doi:p.doi,url:p.url};
 return '@'+kind+'{Deressa'+p.year+p.id+',\n'+Object.entries(fields).filter(([,v])=>v).map(([k,v])=>'  '+k+' = {' +v+'}').join(',\n')+'\n}';
}
export const areas=[
 {title:'Trustworthy Artificial Intelligence',brief:'How can a shared model keep learning when participants change their behavior?',tags:['Federated learning','Change-point detection','Byzantine robustness','Privacy-preserving ML'],question:'When should a server stop trusting a client’s past performance?',body:'In TrustBandit, we studied how a server can use limited feedback to choose participants for the next training round. ADAPT asks what happens when their behavior changes. If the server rarely selects a client, it may be relying on an old reputation precisely when it needs fresh evidence.',work:'ADAPT',related:'TrustBandit'},
 {title:'Applied & Post‑Quantum Cryptography',brief:'I study how to protect private data during computation and how to secure decentralized systems against quantum attacks.',tags:['Post-quantum cryptography','Blockchain security','Confidential transactions','Cryptanalysis'],question:'What should remain private, and for how long?',body:'My doctoral research examined how a server can detect anomalies in encrypted groups of updates. A related question guides my interest in blockchain security. How can participants validate a transaction without revealing its details, even as the cryptographic assumptions behind the system change?',work:'Thesis'},
 {title:'Verifiable Computing',brief:'I design succinct proofs that let others check a computation without repeating it or seeing sensitive inputs.',tags:['Zero-knowledge proofs','Succinct arguments','Verifiable ML','Cryptographic proof systems'],question:'How much work should a verifier have to do?',body:'A matrix product can be expensive to recompute. I study how to express that computation as a small set of checks and how to protect the private values used to produce the result.',work:'zkMaP'}
];
export const ideas=[
 ['Trustworthy AI','Why Privacy Alone Cannot Make AI Trustworthy','A model can keep training data private and still learn from manipulated updates. What else should we check?','Perspective'],
 ['Federated learning','The Fundamental Tension Between Privacy and Robustness in Federated Learning','What evidence can a server use to detect a poisoned update when individual contributions are hidden?','Technical analysis'],
 ['Cryptography','What Does It Really Mean for a Blockchain to Be Post-Quantum Secure?','How signatures, commitments and the lifetime of a public ledger affect the answer.','Perspective'],
 ['Zero-knowledge proofs','The Hidden Cost of Verifying a Computation','Where the work goes when checking a proof takes less time than repeating a calculation.','Technical article'],
 ['Applied cryptography','When Cryptographic Security Proofs Meet Real-World Systems','Which assumptions survive the move from a security model to working software?','Perspective'],
 ['AI and cryptography','Can AI Help Discover New Cryptographic Primitives?','How to distinguish a promising construction from one that can withstand scrutiny.','Open questions']
];
// Add only published, dated essays here. Paths must resolve to local article pages.
export const articles=[];
