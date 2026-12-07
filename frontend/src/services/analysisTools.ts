import { API_BASE_URL } from './config';
import { generateHistogram, verifyHistogramPixels, type HistogramOperation } from './histogramApi';
import { processColorModel, type ColorModelOperation } from './colorModelsApi';
import { processQuantization } from './quantizationApi';

type Card = { title: string; url?: string; text?: string[] };
async function load(url: string): Promise<HTMLImageElement> {
  const img = new Image(); img.src = url; await img.decode(); return img;
}
async function sheet(image: Blob, columns: number, build: (original: string, add: (title: string, result: Promise<string>) => Promise<void>, cards: Card[]) => Promise<void>): Promise<string> {
  const original = URL.createObjectURL(image); const urls = [original]; const cards: Card[] = [{title:'Original Image',url:original}];
  try {
    await build(original, async (title,result)=>{const url=await result; urls.push(url); cards.push({title,url});}, cards);
    const canvas=document.createElement('canvas'); const w=760,h=490; canvas.width=w*columns; canvas.height=h*Math.ceil(cards.length/columns);
    const ctx=canvas.getContext('2d'); if(!ctx) throw new Error('Canvas unavailable.');
    ctx.fillStyle='#F4F7FB';ctx.fillRect(0,0,canvas.width,canvas.height);
    for (let i=0;i<cards.length;i++) {const card=cards[i];const x=(i%columns)*w,y=Math.floor(i/columns)*h;ctx.fillStyle='#fff';ctx.fillRect(x+8,y+8,w-16,h-16);ctx.fillStyle='#141B27';ctx.font='bold 24px Arial';ctx.fillText(card.title,x+24,y+40);if(card.url){const img=await load(card.url);const scale=Math.min((w-40)/img.width,(h-75)/img.height);const iw=img.width*scale,ih=img.height*scale;ctx.drawImage(img,x+(w-iw)/2,y+55+(h-75-ih)/2,iw,ih);}else{ctx.font='24px Arial';card.text?.forEach((line,j)=>ctx.fillText(line,x+24,y+100+j*40));}}
    const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('PNG export failed.')),'image/png'));return URL.createObjectURL(blob);
  } finally {urls.forEach(url=>URL.revokeObjectURL(url));}
}
export function completeHistogram(image: Blob) {return sheet(image,3,async (_original,add,cards)=>{const methods: [HistogramOperation,string][]=[['matplotlib','Matplotlib'],['manual','Manual Counting'],['grayscale','OpenCV Grayscale'],['color','Color Histogram'],['masked','Fixed Mask'],['16bins','16 Bins'],['top_half','Top Half']];for(const [op,title] of methods) await add(title,generateHistogram(image,op));const v=await verifyHistogramPixels(image);cards.push({title:'Pixel Count Verification',text:[`Histogram: ${v.histogram_pixels}`,`Image: ${v.image_pixels}`,v.match?'MATCH':'NOT MATCHED']});});}
export function completeColor(image: Blob) {return sheet(image,2,async (_original,add)=>{const methods:[ColorModelOperation,string][]=[['cmy','CMY Color Model'],['cmy_split','CMY Split Channels'],['cmy_merge','CMY Merge Channels'],['cmyk','CMYK Ink Separations'],['reconstruct','Reconstructed RGB']];for(const [op,title] of methods) await add(title,processColorModel(image,op));});}
export function completeQuantization(image: Blob) {return sheet(image,3,async (_original,add)=>{for(const bits of [5,4,3,2,1]) await add(`${bits}-bit / ${2**bits} nominal levels`,processQuantization(image,bits));});}
async function info(image:Blob,path:string){const body=new FormData();body.append('file',image,'image.png');const response=await fetch(`${API_BASE_URL}/api/${path}`,{method:'POST',body});if(!response.ok)throw new Error('Analysis failed.');return response.json();}
export async function quantizationInfo(image:Blob):Promise<string>{const data=await info(image,'quantization/info/levels');return [`Image maximum: ${data.maximum}`,...[5,4,3,2,1].map(b=>`${b}-bit (${2**b} nominal levels): ${data.levels[b].join(', ')}`),'PNG output remains 8-bit per channel. Levels are integer output values; not all need occur.'].join('\n');}
export async function reconstructionAccuracy(image:Blob):Promise<string>{const d=await info(image,'color-models/info/accuracy');return `Mean absolute channel error: ${d.mae.toFixed(6)}\nMaximum channel error: ${d.max_error}\nExactly matching pixels: ${d.exact_pixels} / ${d.pixels}`;}


