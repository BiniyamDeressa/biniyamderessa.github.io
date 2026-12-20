import {execFileSync} from 'node:child_process';
import {existsSync,writeFileSync,mkdtempSync,unlinkSync,rmdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';

const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
const remote='https://BiniyamDeressa@github.com/BiniyamDeressa/biniyamderessa.github.io.git';
const dry=process.argv[2]==='--dry-run';
assert(process.argv.length===2||dry,'Only --dry-run is supported');
assert.equal(git('branch','--show-current'),'main');
assert.equal(git('status','--porcelain'),'','Commit your changes first');
const head=git('rev-parse','HEAD');
const refs=git('ls-remote',remote,'refs/heads/main','refs/heads/gh-pages');
assert(refs.includes(head+'\trefs/heads/main'),'Push main before publishing');
const previous=refs.split('\n').find(line=>line.endsWith('\trefs/heads/gh-pages'))?.split('\t')[0];
assert(previous,'Expected an existing gh-pages branch');
git('fetch','--no-tags',remote,'gh-pages');
assert(existsSync('dist/index.html') && existsSync('dist/404.html'),'Build the site first');
const dir=mkdtempSync(join(tmpdir(),'academic-pages-'));
const index=join(dir,'index');
const repo=git('rev-parse','--absolute-git-dir');
try{
 process.env.GIT_INDEX_FILE=index;
 writeFileSync('dist/.nojekyll','');
 git('-C','dist','--git-dir='+repo,'--work-tree=.','-c','core.autocrlf=false','add','-f','--all','.');
 const tree=git('write-tree');
 if(tree===git('rev-parse',previous+'^{tree}')) console.log('Already published.');
 else {
   console.log(git('diff','--stat',previous,tree));
   if(!dry){
     const id=git('-c','user.name=Website Builder','-c','user.email=builder@localhost','commit-tree',tree,'-p',previous,'-m','Publish '+head.slice(0,10));
     git('push',remote,id+':refs/heads/gh-pages');
     console.log('Submitted to GitHub Pages.');
   }
 }
}finally{
 if(existsSync(index))unlinkSync(index);
 rmdirSync(dir);
}
