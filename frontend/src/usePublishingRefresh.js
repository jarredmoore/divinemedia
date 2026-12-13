import {useEffect,useRef} from 'react';
// Re-read published native records without interrupting an active media board.
export default function usePublishingRefresh(refresh){
 const latest=useRef(refresh);latest.current=refresh;
 useEffect(()=>{let pending=false,last=0;const update=async()=>{if(pending||document.hidden||document.body.classList.contains('dm-board-open')||Date.now()-last<1000)return;pending=true;last=Date.now();try{await latest.current()}finally{pending=false}};const visibility=()=>{if(!document.hidden)update()};const timer=setInterval(update,60000);addEventListener('focus',update);document.addEventListener('visibilitychange',visibility);return()=>{clearInterval(timer);removeEventListener('focus',update);document.removeEventListener('visibilitychange',visibility)}},[]);
}
