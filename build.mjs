import {snapshot} from './lib/snapshot.mjs';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
const data=await snapshot();const html=await readFile('index.html','utf8');await mkdir('dist',{recursive:true});await writeFile('dist/index.html',html.replace('<!-- SNAPSHOT -->',()=>'<script type="application/json" id="initialSnapshot">'+JSON.stringify(data).replace(/</g,'\\u003c')+'</script>'));console.log('Embedded '+data.rows.length+' events');
