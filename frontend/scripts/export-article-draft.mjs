import{writeFile,mkdir}from'node:fs/promises';import{pressStories,nativeArticleDraft}from'../src/editorial.mjs';
const dir=new URL('../../docs/editorial/',import.meta.url);await mkdir(dir,{recursive:true});
for(const story of pressStories){const draft=nativeArticleDraft(story);await writeFile(new URL(story.slug+'.native-draft.json',dir),JSON.stringify(draft,null,2)+'\n');await writeFile(new URL(story.slug+'.html',dir),draft.description+'\n');}console.log('Prepared inactive native article drafts; no backend write or publication.');
