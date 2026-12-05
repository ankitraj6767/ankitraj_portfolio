import { ImageResponse } from "next/og";
export const alt = "Ankit Raj, Software Engineer";
export const size = { width:1200, height:630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{display:"flex",width:"100%",height:"100%",background:"#0a101b",color:"#f8faff",padding:"75px",flexDirection:"column",justifyContent:"space-between",fontFamily:"sans-serif",border:"16px solid #192940"}}><div style={{display:"flex",color:"#89d8ff",fontSize:22,letterSpacing:"5px"}}>AR / SOFTWARE ENGINEER</div><div style={{display:"flex",flexDirection:"column",fontSize:84,lineHeight:1.02,letterSpacing:"-5px",fontWeight:700}}><span>Engineering systems.</span><span style={{color:"#89d8ff"}}>Building products.</span></div><div style={{display:"flex",fontSize:27,color:"#aab9cf"}}>Ankit Raj · Blue Yonder · NIT Silchar</div></div>,size);
}
