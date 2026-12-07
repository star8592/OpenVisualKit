import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
fs.mkdirSync('evidence/demo/video',{recursive:true});
const run=spawnSync(process.execPath,['test/studio-smoke.mjs'],{stdio:'inherit'});
if(run.status!==0)process.exit(run.status??1);
const ff=spawnSync('ffmpeg',['-y','-i','evidence/demo/video/choose-tune-play.webm','-vf','scale=1600:900:force_original_aspect_ratio=decrease,pad=1600:900:(ow-iw)/2:(oh-ih)/2,format=yuv420p','-c:v','libx264','-preset','medium','-crf','22','-movflags','+faststart','evidence/demo/openvisualkit-demo.mp4'],{stdio:'inherit'});
if(ff.status!==0)process.exit(ff.status??1);
const stat=fs.statSync('evidence/demo/openvisualkit-demo.mp4');console.log(JSON.stringify({video:'evidence/demo/openvisualkit-demo.mp4',bytes:stat.size}));
