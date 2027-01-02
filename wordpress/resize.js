// fitWidget is included from src/widget.js in the distribution.
for(const frame of document.querySelectorAll('iframe.sujiao-mold-frame')){
 const origin=new URL(frame.src).origin
 fitWidget(frame,origin)
 frame.contentWindow?.postMessage('sujiao:measure',origin)
}
