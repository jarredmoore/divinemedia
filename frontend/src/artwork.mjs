const albumIds=new Set([10,11,12,13,14,15,16]);
export function artworkFallback(item){return Number(item?.avideoId||item?.id)===115?'/press/murphy-lee/official-live-v2.jpg':albumIds.has(Number(item?.avideoId||item?.id))?'/2ndTimeAround.jpg':'/placeholder.svg'}
export function recoverArtwork(event,item){const img=event.currentTarget,next=artworkFallback(item);if(img.dataset.dmFallback===next&&img.getAttribute('src')===next)return;img.dataset.dmFallback=next;img.src=next}
