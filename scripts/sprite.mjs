import {createCanvas} from "canvas";
export function draw(s,full=true){const w=full?s.maxWidth:s.width,h=full?s.maxHeight:s.height;const cv=createCanvas(Math.max(1,w),Math.max(1,h)),g=cv.getContext("2d");if(!s.width||!s.height)return cv;const d=g.createImageData(s.width,s.height);for(let i=0;i<s.width*s.height;i++){const p=s.pixelIdx[i]&255,c=s.palette[p]??0;d.data[i*4]=c>>16&255;d.data[i*4+1]=c>>8&255;d.data[i*4+2]=c&255;d.data[i*4+3]=p?255:0;}
 g.putImageData(d,full?s.offsetX:0,full?s.offsetY:0);return cv;}
