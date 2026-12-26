import d from"node:fs";var B={bright:"Brightness",contrast:"Contrast",sat:"Saturation",brill:"Brilliance",sharp:"Sharpen",high:"Highlights",shad:"Shadows",white:"Whites",black:"Blacks",warm:"Temp",hue:"Hue",fade:"Fade",vig:"Vignette",grain:"Grain",skin:"Smooth skin"},O=new Set(["sharp","fade","vig","grain","skin"]);var ee=`Fresh Lime|hot life|e:.12,c:.08,s:.18,g:-.35,fo:.5,H:f2ffb0*.2
VHS|life retro|c:-.1,s:-.15,f:.35,g:.15,gr:.35,S:3a2a6b*.25,H:ffd9c0*.15
Casual|life movies hot|e:.08,c:-.06,s:-.08,t:.08,f:.15
Natural|life hot|e:.05,c:.05,s:.05,d:.1
Snapshot|booth|e:.18,c:.22,s:.08,h:.1
Booth Mono|booth mono|bw:1,e:.18,c:.35,vg:.25
Booth Warm|booth|e:.15,c:.15,s:.05,t:.25,f:.15,vg:.2
Candy Booth|booth art|e:.15,s:.2,g:.35,H:ffc0e0*.3
Clear|land hot|e:.08,c:.15,s:.12,h:-.15,d:.12
Nature|land|c:.1,s:.12,fo:.6,d:.15
Brighten|land light|e:.28,d:.2,h:-.1
Lush Green|land|c:.12,s:.15,g:-.18,fo:1
Swiss|land|e:.1,c:.18,s:.15,t:-.18,h:-.2,fo:.4
Amber|land tone|t:.42,c:.08,s:.08,H:ffb347*.25
Garden|land|e:.12,s:.2,fo:.7,H:fff0c8*.2
December|land|e:.1,s:-.25,t:-.3,H:dcecff*.25,f:.1
Green Lake|land|c:.1,g:-.3,t:-.12,fo:.5,S:0c5a52*.35
Hiking|land|c:.18,s:.08,t:.12,d:.15,fo:.3
Dusk|land night|e:-.12,c:.1,S:3b2a78*.4,H:ff9a6b*.35
Violet Dusk|movies hot|c:.12,s:.12,S:2b2c8c*.45,H:ff9fce*.35
Street Race|movies|c:.3,s:.12,S:0d4a55*.45,H:ffa63d*.35,vg:.25
Green Orange|movies|c:.15,S:0f5a3a*.45,H:ff9a4a*.4
Doll Pink|movies art|e:.12,s:.22,g:.4,H:ff9fd0*.45
Flipped|movies|e:.08,c:-.1,t:.2,f:.25,s:-.08,H:ffe2a8*.25
Renoir|movies art|c:-.08,s:.12,t:.15,bl:.25,H:ffd7b0*.3,S:3f5a7a*.25
Cold Shore|movies|s:-.35,c:.15,t:-.25,S:23404f*.35,f:.08
Maple|movies|t:.3,s:.15,c:.1,H:ff8a4a*.28
Oasis|movies|e:.06,c:.1,S:0a6a70*.4,H:ffd08a*.35
One Day|movies|e:.1,c:-.12,s:-.12,f:.25,H:fff0d8*.2
Late Spring|movies|e:.14,s:-.05,g:-.15,f:.2,H:f4ffd8*.25
Vice Coast|movies|c:.2,s:.25,S:3a1f7a*.4,H:ff9a7a*.4
Fling|movies|c:.05,t:.12,g:.2,f:.15,H:ffc2b0*.3
Hope|movies light|e:.2,c:-.05,t:.18,gw:.35,H:fff0c0*.25
Carmel|retro|t:.38,s:-.1,f:.2,c:.05,H:e8b070*.3
Miami|retro|e:.08,s:.22,S:1f6f8f*.3,H:ff9fb8*.4
Retro|retro hot|t:.22,s:-.15,f:.35,c:.05,S:4a3a5a*.2,vg:.2
Umber|retro|t:.32,s:-.25,c:.12,e:-.05,S:4a2a14*.4
Sepia|retro|bw:1,c:.05,f:.08,S:7a4a1c*1.1,H:e8a860*.85
Mono|mono|bw:1,c:.12
SilverTone|mono|bw:1,c:.2,e:.08,S:2a3440*.3,H:e6eef8*.25
Noir|mono|bw:1,c:.65,e:-.12,vg:.45
Anime B&W|mono art|bw:1,c:.95,e:.2
Portrait|skin hot|e:.1,c:.04,s:.04,t:.08,d:.12,gw:.12
Glow|skin light|e:.08,gw:.6,t:.06
Soft Focus|skin light|bl:.35,gw:.35,e:.05
Enhance|skin hot|c:.16,s:.14,d:.15,h:-.1
Delicacy|skin|e:.16,c:-.08,s:-.06,g:.12,gw:.2,H:ffe6e6*.2
Nighty Night|night|e:-.1,c:.12,t:-.2,S:1a2462*.45,vg:.3
Cold Blue|night tone|t:-.45,c:.15,s:-.1,S:123a7a*.35
Warm Natural|night|t:.2,d:.25,c:.05,h:-.1
Orange Blue|night movies|c:.2,S:12386e*.5,H:ff9540*.45
Greenish Grey|night|s:-.45,g:-.2,c:.1,S:2c4038*.35
Coconut|food|e:.2,c:-.03,s:.03,t:.08,H:fff8ea*.2
Miso|food|t:.24,s:.08,c:.08,H:ffd59a*.25
Chocolate Filling|food|t:.24,c:.2,e:-.04,s:.06,S:4a2614*.4
Cuisine|food|e:.1,c:.14,s:.2,t:.14,H:ffd9a8*.28
Snack|food|e:.12,c:.12,s:.32,t:.08
French|food|c:-.05,s:-.05,t:.14,f:.15,e:.06
Latte|food|t:.28,s:-.18,e:.1,f:.15,H:ffe2c0*.25
Veggie|food|e:.14,s:.2,fo:.9,c:.08,g:-.14
HDR Lens|hot art|c:.12,s:.2,h:-.45,d:.6
Overcast Rescue|land light|e:.08,c:.3,s:.25,t:.12,h:-.2
Vivid|hot tone|c:.18,s:.42
Cold|tone|t:-.38,e:.05
Blur|art|bl:.7
Blur 2|art|bl:1,gw:.3
Fog|light|bl:.15,f:.6,c:-.3,s:-.25,e:.12,H:e8eef2*.2
Nebula|art night|s:.3,c:.2,S:4a1a8c*.6,H:6fd0ff*.35
Reindeer|life retro|t:.22,s:-.05,c:.12,S:1f4a34*.35,H:ff9a80*.25
Warm|tone|t:.35
Golden Hour|light tone hot|t:.45,e:.06,gw:.25,H:ffc060*.35
Golden Glow|light|t:.35,gw:.55,H:ffd070*.3
Sunset Warmth|light tone|t:.3,s:.15,S:6a2a5a*.35,H:ff8a50*.4
Amber Warmth|tone|t:.5,s:-.05,S:5a3410*.3
Soft Warm|tone|t:.22,c:-.14,f:.15,gw:.15
Honey|tone food|t:.42,s:.1,H:ffc44a*.35,e:.05
Summer Warm|tone light|t:.25,e:.15,s:.2
Cool|tone|t:-.28
Cool Blue|tone|t:-.4,S:1f4f9a*.3
Arctic|tone|t:-.4,e:.2,s:-.25,H:e0f4ff*.3
Winter Blue|tone|t:-.35,s:-.2,f:.12,S:2a4a80*.3
Teal|tone|S:0a7a7a*.5,H:b8f0e8*.25,t:-.12
Cyan|tone art|t:-.25,S:0090a8*.45,H:a0f4ff*.35
Steel Blue|tone|s:-.45,t:-.42,c:.3,S:1f4a78*.5
Blue Hour|light night|e:-.1,t:-.35,S:1c2c7a*.5,H:ffb890*.2
Teal and Orange|movies hot|c:.18,s:.08,S:0a5a66*.6,H:ff9a50*.5
Desaturated Cinema|movies|s:-.55,c:.22,e:-.1,f:.15,S:26343c*.25
Filmic Contrast|movies|c:.4,s:-.05,f:.08
Muted Shadows|movies|d:.35,f:.3,s:-.15,S:3a4650*.25
Bleach Bypass|movies|s:-.6,c:.55,e:.06
Moody Cinema|movies night|e:-.2,c:.2,s:-.2,S:12363a*.45,vg:.4
Faded Cinema|movies|f:.45,c:-.05,s:-.18,H:ffe0b8*.2
High Contrast Cinema|movies|c:.65,s:.04,vg:.2
Vibrant|tone|s:.32,c:.08
High Saturation|tone|s:.65
Clean Bright|light tone|e:.22,c:.08,d:.12
Fresh|life|e:.14,s:.12,t:-.1,fo:.3
Pop Colour|art hot|s:.5,c:.3
High Key|light|e:.45,c:-.05,d:.3,s:-.08
Clean Crisp|tone|c:.24,s:.05,h:-.05
Soft|life skin|c:-.18,bl:.12,e:.06
Soft Matte|retro life|f:.35,c:-.05,s:-.08
Faded|retro|f:.5,s:-.12
Pastel|art life|e:.22,c:-.25,s:-.08,f:.2,H:ffe4f2*.3,S:8fb4e8*.25
Dreamy|light art|gw:.55,bl:.2,e:.08,g:.12,H:ffd8f0*.25
Hazy|light|f:.4,gw:.3,c:-.15,t:.1
Low Contrast|tone|c:-.4
Cream|skin life|e:.14,t:.18,c:-.12,H:fff0d0*.3
Classic B&W|mono|bw:1,c:.3,d:.2,S:2e2620*.2,H:fff4e2*.3
High Contrast B&W|mono|bw:1,c:.75
Soft Monochrome|mono|bw:1,c:-.15,gw:.2,f:.12
Silver|mono|bw:1,e:.14,c:.1,h:.15
Grainy B&W|mono retro|bw:1,c:.3,gr:.7
Faded Film|retro|f:.42,t:.1,s:-.18,gr:.15,S:2f4a4a*.2
35mm Film|retro movies|c:.12,t:.1,gr:.25,f:.1,S:1f3f3a*.25,H:ffd8a8*.2
8mm Film|retro|t:.35,s:-.1,f:.3,gr:.6,vg:.5,H:ffc080*.25
Polaroid|retro booth|e:.12,f:.28,t:.1,g:.1,S:2a4a6a*.25,H:fff0c8*.25
Analog|retro|c:.06,g:-.1,f:.22,gr:.2,S:2a5046*.25,H:ffd0b0*.2
Film Wash|retro|e:.15,f:.4,s:-.3,H:fff2dc*.2
Retro Fade|retro|f:.5,t:.2,g:.12,s:-.1,S:5a3a6a*.2
Natural Skin|skin|e:.06,d:.12,t:.04,s:-.04
Warm Portrait|skin|t:.22,e:.08,gw:.12,c:-.03
Soft Portrait|skin|gw:.3,c:-.12,e:.08,bl:.08
Bright Portrait|skin|e:.26,d:.18,s:.03
Neutral Skin|skin|s:-.12,c:.04,d:.08
Golden Skin Tone|skin light|t:.32,s:.06,gw:.15,H:ffc878*.25
Night Cool|night|t:-.28,d:.15,c:.1,S:16306a*.35
Night Warm|night|t:.26,d:.18,S:4a2410*.25,H:ffb468*.25
Neon Night|night art|c:.22,s:.4,S:3a0f7a*.5,H:40e0ff*.35
City Night|night|c:.2,S:0f3f5a*.45,H:ffb050*.35
Low-Light Lift|night light|e:.38,d:.55,c:-.02,s:.06
Deep Night|night|e:-.35,c:.2,t:-.2,S:0c1440*.5,vg:.35
Food Warmth|food|t:.2,s:.12,e:.06
Fresh Food|food|e:.14,s:.18,c:.1,fo:.4
Natural Food|food|e:.12,c:.02,s:.1,t:.12,d:.15
Rich Colour|food tone|s:.3,c:.22,e:-.03
Clean Product|food light|e:.18,c:.12,s:-.04,h:-.05
Bright Product|food light|e:.3,c:.1,s:.1`,te={hot:"Trending",life:"Life",booth:"Photo booth",land:"Landscape",movies:"Cinema",mono:"Black and white",skin:"Portrait",retro:"Vintage",night:"Night",food:"Food and product",art:"Artistic",tone:"Warm and cool",light:"Light"},oe=["e","c","s","t","g","f","h","d","bw","bl","gw","gr","vg","fo"],I=e=>{let[o,t]=e.split("*"),a=parseInt(o,16);return[(a>>16)/255,(a>>8&255)/255,(a&255)/255,+t]},q=ee.split(`
`).map(e=>{let[o,t,a]=e.split("|"),r=Object.fromEntries(a.split(",").map(n=>n.split(":")));return{id:"f-"+o.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-"),name:o,groups:t.split(" ").map(n=>te[n]),css:"",v:oe.map(n=>+r[n]||0),S:I(r.S||"000000*0"),H:I(r.H||"000000*0")}});var ae=Math.PI*2;var p=e=>{let o=Math.floor(e),t=e-o,a=t*t*(3-2*t),r=n=>{let f=Math.sin(n*127.1+3.7)*43758.5453;return(f-Math.floor(f))*2-1};return r(o)*(1-a)+r(o+1)*a},ie=(e,o=.5)=>Math.exp(-(e%o/o)*5),D=e=>1-(1-Math.min(1,e))**3,s=(e=1,o=0,t=0,a=0,r=1,n=1,f=0)=>[e,o,t,a,r,n,f],w=(e,o,t,a)=>(r,n,f)=>s(1+a*f,p(r*e+50)*t*f,p(r*e)*o*f,p(r*e+20)*o*f),he={zoom3d:(e,o,t)=>{let a=e%1.6/1.6,r=D(a*1.6);return s(1+.32*t*r,0,0,0,1,1,.55*t*Math.sin(a*ae)*(1-a*.5))},zoom3p:(e,o,t)=>{let a=e%1/1,r=D(a*2);return s(1.12+.5*t*(1-r),.14*t*(1-r),0,0,1,1,.8*t*(1-r)*(Math.floor(e)%2?1:-1))},shake:w(9,.045,.02,.1),camshake:w(5,.04,.035,.1),hand:w(1.1,.025,.018,.08),drift:w(.35,.05,.02,.14),jitter:w(24,.02,.008,.05),autoshake:(e,o,t)=>{let a=ie(e);return s(1+.12*t*a+.04*t,p(e*22)*.05*t*a,p(e*25)*.06*t*a,p(e*25+9)*.06*t*a)},digishake:(e,o,t)=>{let a=Math.floor(e*9);return s(1.08,0,p(a*3.3)*.06*t,p(a*5.7)*.03*t)},zin:(e,o,t)=>s(1+.6*t*o),zout:(e,o,t)=>s(1+.6*t*(1-o)),slow:(e,o,t)=>s(1+.28*t*o),camzoom:(e,o,t)=>s(1+.45*t*(.5-.5*Math.cos(Math.min(1,e%2/.45)*Math.PI))*(e%2<1.5?1:1-(e%2-1.5)*2)),swing:(e,o,t)=>s(1+.16*t,Math.sin(e*3.4)*.16*t),pend:(e,o,t)=>s(1+.22*t,Math.sin(e*2.2)*.13*t,Math.sin(e*2.2)*.1*t,0),bounce:(e,o,t)=>s(1.06,0,0,-Math.abs(Math.sin(e*5))*.1*t+.03*t),bouncy:(e,o,t)=>{let a=Math.sin(e*9)*Math.exp(-(e%1)*3);return s(1.08+.12*t*a,0,0,0,1+.09*t*a,1-.09*t*a)},spin:(e,o,t)=>s(1+.4*t,e*3.2*t),rotate:(e,o,t)=>s(1.25,(e*.6-.3)*t),wobble:(e,o,t)=>s(1.07,Math.sin(e*7)*.03*t,Math.sin(e*5.3)*.02*t,0,1+.05*t*Math.sin(e*8),1-.05*t*Math.sin(e*8)),elastic:(e,o,t)=>{let a=e%1.4,r=Math.exp(-a*3.4)*Math.cos(a*15);return s(1.05+.32*t*r)},stretch:(e,o,t)=>s(1,0,0,0,1+.6*t*(.5-.5*Math.cos(e*3)),1),squash:(e,o,t)=>{let a=Math.abs(Math.sin(e*4));return s(1.05,0,0,0,1+.28*t*a,1-.3*t*a)},bigshake:w(13,.09,.05,.2)},_={hot:"Popular",cam:"Cinematic",gli:"Glitch",lit:"Light",mov:"Motion",dis:"Distort",nat:"Nature",skn:"Portrait",ret:"Retro",art:"Artistic"},re=`3D Zoom|hot|move:zoom3d;3D Zoom Pro|hot|move:zoom3p|3,.5,0,0;Shake|hot mov|move:shake;Camera Shake|hot|move:camshake;Auto Shake|hot|move:autoshake|||.8;Flash|hot|flash|2,3,0,0|1,1,1,0|.8;Strobe|hot|flash|7,0,0,0|0,0,0,1|.6;Flicker|hot|flash|11,.6,.35,0|0,0,0,.8|.6;Blur|hot|blur|0,1,0,0||.5;Motion Blur|hot|trail|.78,0,0,0||.7;Radial Blur|hot|blur|2,1,0,0||.6;Zoom Blur|hot|blur|3,1,0,0||.6
Glitch|hot|glitch|14,.5,1,0|.55,0,0,0|.7;RGB Glitch|hot|rgb|1.4,0,1,.4||.7;Chromatic Aberration|hot|chroma|||.8;VHS|hot ret|tape|.6,.45,.7,1|0,1,0,0|.7;Retro|hot|film|.35,0,0,.2|.35,0,.7,.5|.8;Dreamy|hot|glow|.06,.2,.7,.45|1,.86,.95,.6|.8;Soft Focus|hot|glow|.03,0,.25,.8|1,1,1,0|.7;Bouncy|hot|move:bouncy
Cinematic|cam|look|0,.34,.46,.5|1,.62,.3,1.05|.85;Camera Lens|cam|lensring|||.9;Film Grain|cam ret|film|1,0,0,0||.6;Vintage Film|cam|film|.6,.6,.5,.5|.55,0,.4,.6|.8;Camera Flash|cam|flash|.8,7,0,0|1,1,1,0|1;Handheld Camera|cam|move:hand|||.8;Dolly Zoom|cam|dolly|||.9;Lens Distortion|cam|lens|0,.5,0,0||.7;Fish Eye|cam dis|lens|0,1.5,1,0||.85;Wide Angle|cam|lens|0,-.6,0,0||.7;Camera Zoom|cam|move:camzoom;Camera Movement|cam|move:drift|||.9
Focus Pull|cam|blur|5,1.1,0,0||.8;Anamorphic Lens|cam|anam|||.8;Light Leak|cam lit|leak|1,.95,0,0|1,.3,.12,0|.8;Film Burn|cam|leak|1.1,1.1,.75,0|1,.22,.05,0|.85;Film Scratch|cam|film|.3,1,.2,.2||.8;Film Flicker|cam|film|.2,0,0,1|0,0,.1,.2|.9;Super 8|cam|film|.8,.6,.8,.7|.3,0,.6,.9|.8;Motion Trail|cam mov|trail|.93,1,0,0||.8
Digital Glitch|gli|glitch|26,.7,.8,18|.6,0,0,0|.7;RGB Split|gli|rgb|1,0,0,0||.6;Pixel Glitch|gli|glitch|8,.2,.5,12|.75,0,0,0|.85;Data Corruption|gli|glitch|34,1,.6,9|.8,0,.8,0|.8;Signal Error|gli|glitch|48,.9,.3,0|.75,0,1,0|.8;Scan Lines|gli|tape|0,1.4,0,0||.8;Digital Noise|gli|tape|1.5,0,0,0||.7;Cyberpunk|gli|look|.55,0,.75,.55|.1,.9,1,1.4|.9;Neon Glitch|gli|glitch|18,.6,1.2,0|.6,.8,0,0|.8;VHS Distortion|gli|tape|.8,.4,2.2,1.8|0,1.8,0,0|.85;Wave Distortion|gli dis|wave|22,4,1,.3||.7;Color Separation|gli|rgb|1.6,0,0,1.2||.7;Pixel Sorting|gli|sort|.5,0,0,0||.8;Digital Shake|gli|move:digishake|||.8;Screen Tear|gli|tear|||.8
Glow|lit|glow|.05,.4,.9,0|1,1,1,0|.8;Neon Glow|lit|neon|.85,0,0,0||.65;Soft Glow|lit|glow|.045,.25,.5,.15|1,.97,.92,.6|.7;Dream Glow|lit|glow|.09,.1,.75,.35|.86,.8,1,1|.8;Lens Flare|lit|flare|||.8;Light Rays|lit|rays|-.3,9,.7,0|1,.95,.8,0|.8;God Rays|lit|rays|0,14,1,0|1,.88,.6,0|.9;Flash Light|lit|flash|1.4,2.2,.3,0|1,.96,.85,0|.8;Sparkle|lit|bits|1,.45,3.4,.15|1,.95,.75,.3|.8;Glitter|lit|bits|1,.34,7,.05|1,.85,.5,.1|.8;Starburst|lit|bits|1,.75,2.2,0|1,1,1,0|.9;Rainbow Light|lit|bands|||.7;Prism|lit|prism|||.8;Golden Light|lit|look|.45,.22,0,.15|1,.72,.3,1.1|.65;Bokeh|lit|bits|4,.21,2,.12|1,.8,.5,.6|.85;Firefly|lit|bits|0,.17,4.5,-.18|.85,1,.35,2|.95;Aurora|lit|aurora|||.8;Laser|lit|laser|||.8;Light Streak|lit|streak|||.8
Zoom In|mov|move:zin|||.6;Zoom Out|mov|move:zout|||.6;Slow Zoom|mov|move:slow|||.7;Swing|mov|move:swing|||.7;Bounce|mov|move:bounce|||.8;Spin|mov|move:spin|||.6;Rotate|mov|move:rotate|||.6;Pendulum|mov|move:pend|||.8;Jitter|mov|move:jitter|||.8;Wobble|mov|move:wobble|||.9;Warp|mov dis|flow|2,.25,.5,0||.6;Elastic|mov|move:elastic|||.8;Wave|mov|wave|9,3.2,1,.5||.8;Ripple|mov dis|ripple|48,8,1,0||.8;Twist|mov dis|swirl|2.6,7,1.6,0||.7;Stretch|mov dis|move:stretch|||.6;Squash|mov|move:squash|||.7;Speed Lines|mov|speed|||.85;Freeze Frame|mov|do:freeze
Liquify|dis|flow|1.4,.12,.9,0||.6;Melt|dis|melt|||.8;Morph|dis|flow|.9,.45,1,0||.6;Swirl|dis|swirl|4,5,0,0||.7;Water Reflection|dis|mirrorwater|||.9;Mirror|dis|mirror|0,0,0,0||1;Kaleidoscope|dis art|kaleido|6,.12,0,0||1;Displacement|dis|displace|||.8;Pinch|dis|lens|1,-1.1,0,0||.6;Bulge|dis|lens|1,.65,0,0||.8;Liquid Flow|dis|flow|3,.3,.45,2.6||.7;Fractal|dis|fractal|||.85;Tunnel|dis|tunnel|||1;Reverse Distortion|dis|lens|0,-1.4,0,0||.8
Rain|nat|rain|1,.12,.35,0||.8;Heavy Rain|nat|rain|1.5,.28,.85,0||1;Snow|nat|bits|0,.13,7,.5|1,1,1,.5|.85;Falling Snow|nat|bits|0,.2,4,.9|1,1,1,1.2|.95;Fog|nat|mist|1.4,.12,0,0|.86,.88,.9,.62|.75;Smoke|nat|mist|2.2,.03,.28,.85|.55,.55,.57,.62|.85;Fire|nat|fire|5,.75,0,0||.9;Flame|nat|fire|9,.4,0,0||.9;Lightning|nat|bolt|1,.6,0,0||.9;Thunder|nat|bolt+bigshake|1.6,1.2,0,0||.8;Wind|nat|wind|||.8;Dust|nat|bits|0,.11,7,-.05|1,.9,.72,1|.8;Falling Leaves|nat|bits|5,.26,3,.75|.93,.5,.1,1|.9;Petals|nat|bits|3,.2,3.6,.55|1,.72,.8,1.2|.9;Bubbles|nat|bits|2,.26,3.2,-.7|.8,.93,1,.6|.9;Water Drops|nat|drops|||.8;Water Splash|nat|splash|||.9;Underwater|nat|under|||.8;Clouds|nat|mist|1.7,.07,0,-.45|1,1,1,.66|.9;Sun Rays|nat|rays|.35,7,.9,0|1,.82,.45,0|.9
Beauty|skn|skin|.8,.3,.4,.35||.8;Smooth Skin|skn|skin|1,0,0,0||.8;Face Retouch|skn|skin|.9,.12,.25,.2||.8;Skin Glow|skn|skin|.45,.75,.35,.2||.8;Soft Skin|skn|skin|.7,.4,0,0||.8;Face Lighting|skn|skin|.2,0,0,1||.8;Skin Tone|skn|skin|.35,0,1,.1||.9;Face Relighting|skn|skin|.2,.1,.2,1|-.35,0,0,0|.9;Portrait Blur|skn|blur|4,1.2,0,0||.7;Background Blur|skn|do:backblur
90s Film|ret|film|.55,.1,.15,.2|.1,0,.65,.35|.8;80s Retro|ret|look|.35,.05,.6,.35|1,.5,.7,1.25|.8;Old TV|ret|tape|.7,.9,.6,.5|1,.6,0,0|.85;Black and White Film|ret|film|.6,.35,.3,.35|0,1,0,.5|1;Sepia|ret|film|0,0,0,0|1,0,0,.2|.9;Vintage Camera|ret|film|.4,.1,.2,.15|.45,0,.55,1|.8;Film Dust|ret|film|.2,0,1,0||.9;Film Scratches|ret|film|.45,1,.6,.35|.2,0,.2,.3|.95;Retro Fade|ret|film|.1,0,0,0|.12,0,1,.1|.8;Analog Noise|ret|tape|1.2,.2,.8,.8||.75;Polaroid|ret|polaroid|||1;Old Movie|ret|film|.8,.9,.9,1|.5,1,.2,.9|.95;Retro Glitch|ret|tape|.8,.6,1.4,2.6|0,2.2,0,0|.85
Cartoon|art|poster|6,1,0,0||.9;Comic|art|comic|70,0,0,0||.9;Sketch|art|sketch|1,1,0,0||.95;Oil Painting|art|oil|4,0,0,0||.9;Watercolor|art|oil|5,1,0,0||.9;Pencil Drawing|art|sketch|1.5,.45,.6,0||.95;Neon Outline|art|neon|.08,0,0,0||.95;Edge Detection|art|edges|||1;Posterize|art|poster|4,0,0,0||.9;Mosaic|art|mosaic|26,0,1,0||.9;Pixel Art|art|mosaic|54,5,0,0||.9;Emboss|art|emboss|||.95;Silhouette|art|silh|||1;Invert|art|invert|0,0,0,0||1;Negative|art|invert|1,0,0,0||1;Duotone|art|duo|.12,.05,.4,0|1,.62,.35,0|.95;Color Splash|art|splash1|||1;Mirror World|art|mirror|2,0,0,0||1;Double Exposure|art|double|||.9
Vignette|cam|vig|||.7;Fade|cam|fade|||1`,j=e=>{let o=(e||"").split(",").map(Number);return[0,1,2,3].map(t=>o[t]||0)},E=re.split(/[;\n]/).map(e=>{let[o,t,a,r,n,f]=e.split("|"),[v,y]=a.split(":");return{id:o.toLowerCase().replace(/ /g,"-"),name:o,groups:t.split(" ").map(S=>_[S]),sh:v.split("+")[0],also:v.split("+")[1],move:v==="move"?y:null,act:v==="do"?y:null,k:j(r),m:j(n),amt:+f||.7}}),se=Object.fromEntries(E.map(e=>[e.id,e]));se["side-blur"]={sh:"blur",k:[1,1.6,0,0],m:[0,0,0,0]};var ue=Object.values(_);var N=(e,o,t)=>Math.min(t,Math.max(o,e)),G={"9:16":[9,16],"1:1":[1,1],"4:5":[4,5],"16:9":[16,9],"3:4":[3,4],"4:3":[4,3],"21:9":[21,9]};var U=["Barlow","Anton","Playfair Display","Pacifico","Permanent Marker","Space Mono"],A={none:{name:"None",css:""},crisp:{name:"Crisp",css:"contrast(1.14) saturate(1.18)"},golden:{name:"Golden",css:"saturate(1.12) brightness(1.04)",tint:["#ff9d2e",.38]},harbor:{name:"Harbor",css:"contrast(1.06) saturate(.9)",tint:["#1f8fd6",.36]},matte:{name:"Matte",css:"contrast(.84) saturate(.8) brightness(1.08)"},mono:{name:"Mono",css:"grayscale(1) contrast(1.15)"},attic:{name:"Attic",css:"sepia(.6) contrast(.94)"},orchid:{name:"Orchid",css:"saturate(1.1)",tint:["#d13cc4",.32]},night:{name:"Night",css:"brightness(.8) contrast(1.22) saturate(.8)",tint:["#2646b8",.36]},punch:{name:"Punch",css:"contrast(1.32) saturate(1.5)"}};for(let e of q)A[e.id]=e;var V={none:"None",fade:"Dissolve",black:"Fade",slide:"Slide",wipe:"Swipe",push:"Push",pullin:"Pull in",pullout:"Pull out",zoom:"Zoom",spin:"Spin",rotate:"Rotate",shake:"Camera shake",flash:"Flash",glitch:"Glitch",rgb:"RGB split",blur:"Blur",whip:"Whip pan",warp:"Warp",stretch:"Stretch",split:"Split screen",circle:"Circle reveal",mask:"Star mask"};var $={none:"None",zoomin:"Zoom in",zoomout:"Zoom out",left:"Drift left",right:"Drift right",pulse:"Pulse",shake:"Shake",fadein:"Fade in",fadeout:"Fade out"},X={plain:"Plain",outline:"Outline",shadow:"Shadow",box:"Label",neon:"Neon",ring:"Outline glow",solid:"3D",gradient:"Gradient",glitch:"Glitch",fire:"Fire",sweep:"Light sweep"},Y={none:"None",fade:"Fade",pop:"Pop",rise:"Rise",type:"Typewriter",words:"Word by word",pill:"Word box",single:"One word",flicker:"Flicker",shake:"Shake",bounce:"Bounce",reveal:"Reveal",tracking:"Tracking",liquid:"Liquid"};var H={none:"None",bars:"Cinema bars",border:"Thin line",film:"Film strip"};var F=[[0,4,7],[7,11,14],[9,12,16],[5,9,12]],Z=[[0,3,7],[8,12,15],[3,7,10],[10,14,17]],ne=[[0,4,7,11],[9,12,16,19],[2,5,9,12],[7,11,14,17]],K={sunny:{name:"Sunny walk",bpm:104,root:60,ch:F,kick:"x...x...x...x...",clap:"....x.......x...",hat:"..x...x...x...x.",bass:"x..x..x.x..x..x.",arp:"x.xx.xx.x.xx.xx.",wave:"triangle",pad:.05},drive:{name:"Night drive",bpm:124,root:57,ch:Z,kick:"x...x...x...x...",clap:"....x.......x...",hat:"..x...x...x...xx",bass:"..x...x...x...x.",arp:"x..x..x.x..x..x.",wave:"sawtooth",pad:.04},still:{name:"Still water",bpm:72,root:62,ch:F,kick:"",clap:"",hat:"",bass:"x.......x.......",arp:"x...x...x...x...",wave:"sine",pad:.12},street:{name:"Street lights",bpm:140,root:55,ch:Z,kick:"x.....x...x.....",clap:"........x.......",hat:"x.x.x.x.x.xxx.x.",bass:"x.....x...x.....",arp:"x...x.....x...x.",wave:"triangle",pad:.05,sub:!0},party:{name:"Party steps",bpm:116,root:60,ch:F,kick:"x...x...x...x...",clap:"x..x..x...x.x...",hat:"..x...x...x...x.",bass:"x..x..x.x..x..x.",arp:"x..x..x...x.x...",wave:"square",pad:.03},sunday:{name:"Sunday morning",bpm:84,root:60,ch:ne,kick:"x.......x.x.....",clap:"....x.......x...",hat:"x.x.x.x.x.x.x.x.",bass:"x.....x.x.....x.",arp:"..x...x...x...x.",wave:"sine",pad:.13,organ:!0}};var T=e=>String(e??"").toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,""),h=e=>{let o=new Map;for(let[t,a]of e)o.set(T(t),t),o.has(T(a))||o.set(T(a),t);return(t,a)=>o.get(T(t))??a},ce=Object.entries(A).map(([e,o])=>[e,o.name]),le=E.filter(e=>!e.act).map(e=>[e.id,e.name]),u={filter:h([...ce].sort((e,o)=>o[0].startsWith("f-")-e[0].startsWith("f-"))),motion:h(Object.entries($)),trans:h(Object.entries(V)),style:h(Object.entries(X)),anim:h(Object.entries(Y)),font:h(U.map(e=>[e,e])),border:h(Object.entries(H)),fx:h(le),track:h(Object.entries(K).map(([e,o])=>[e,o.name]))},l=(e,o,t,a)=>{let r=typeof e=="string"?parseFloat(e):e;return Number.isFinite(r)?N(r,t,a):o},z=(e,o)=>typeof e=="string"||typeof e=="number"?String(e).replace(/[\u0000-\u0009\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,"").slice(0,o):"",M=(e,o)=>{let t=String(e??"").trim(),a=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);return a?"#"+(a[1].length===3?[...a[1]].map(n=>n+n).join(""):a[1]).toLowerCase():o},C=(e,o)=>Array.isArray(e)?e.slice(0,o).filter(t=>t&&typeof t=="object"):[],m=e=>Math.round(e*1e3)/1e3;function J(e){let o=e;if(typeof e=="string"){if(e.length>6e5)throw new Error("That file is too big to be a CutForge template.");let i=e.indexOf("{"),c=e.lastIndexOf("}");if(i<0||c<i)throw new Error("No CutForge template was found there.");try{o=JSON.parse(e.slice(i,c+1))}catch{throw new Error("The template has a typing mistake or is cut off. Ask for the complete file again.")}}if(!o||typeof o!="object"||!("cutforge"in o))throw new Error("That is not a CutForge template.");if(l(o.cutforge,1,1,99)>1)throw new Error("This template needs a newer version of CutForge.");let t=C(o.clips,40).map((i,c)=>{let g={};if(i.adjust&&typeof i.adjust=="object")for(let R of Object.keys(B)){let P=l(i.adjust[R],0,O.has(R)?0:-1,1);P&&(g[R]=m(P))}let b=m(l(i.seconds,2,.2,30)),Q=c?u.trans(i.transition,"none"):"none";return{len:b,filter:u.filter(i.filter,"none"),amt:l(i.strength,1,0,1),motion:u.motion(i.motion,"none"),trans:{type:Q,dur:l(i.transitionSeconds,.5,.2,2)},scale:l(i.size,1,.2,3),speed:l(i.speed,1,.1,10),adj:g}});if(!t.length)throw new Error("This template has no clips in it.");t.forEach((i,c)=>{c&&(i.trans.dur=Math.max(.1,Math.min(i.trans.dur,i.len*.45,t[c-1].len*.45)))});let a=m(t.reduce((i,c)=>i+c.len,0));if(a>300)throw new Error("This template is longer than 5 minutes.");let r=i=>{let c=l(i.start,0,0,Math.max(0,a-.2));return[m(c),m(Math.max(c+.2,l(i.end,a,0,a)))]},n=C(o.texts,80).map(i=>{let[c,g]=r(i),b=u.style(i.style,"outline");return{text:z(i.text,240)||"Your text",start:c,end:g,x:l(i.x,0,-.6,.6),y:l(i.y,0,-.6,.6),rot:l(i.rotate,0,-180,180)*Math.PI/180,size:l(i.size,.09,.02,.5),font:u.font(i.font,"Barlow"),color:M(i.color,"#ffffff"),hi:M(i.highlight,"#ffc83d"),back:M(i.outline,void 0),style:b,anim:u.anim(i.animation,"none"),upper:i.capitals===!0}}),f=C(o.effects,30).map(i=>{let[c,g]=r(i),b=u.fx(i.effect);return b&&{fx:b,amt:l(i.strength,.7,0,1.4),start:c,end:g}}).filter(Boolean),v=typeof o.preview=="string"&&o.preview.length<25e4&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(o.preview)?o.preview:null,y=u.track(o.music,null),S=(Array.isArray(o.scenes)?o.scenes:[]).map(i=>l(i,-1,-1,12)|0).filter(i=>i>=0).slice(0,12);return{custom:!0,name:z(o.name,40).trim()||"Template",group:z(o.group,20).trim()||"Other",author:z(o.author,40).trim(),slots:t,secs:a,track:y,texts:n,effects:f,preview:v,o:{ratio:Object.hasOwn(G,o.ratio)?o.ratio:"9:16",fr:u.border(o.border,"none"),bg:M(o.background,null),sc:S.length?S:[1,3,4,2,0]}}}function W(e){let o=t=>a=>a===t?void 0:a;return{cutforge:1,name:e.name,group:e.group,author:e.author||void 0,ratio:e.o.ratio,music:e.track||void 0,border:o("none")(e.o.fr),background:e.o.bg||void 0,scenes:e.o.sc,clips:e.slots.map((t,a)=>({seconds:t.len,filter:o("none")(t.filter),strength:o(1)(m(t.amt)),motion:o("none")(t.motion),transition:a?o("none")(t.trans.type):void 0,transitionSeconds:a&&t.trans.type!=="none"?m(t.trans.dur):void 0,size:o(1)(m(t.scale)),speed:o(1)(m(t.speed)),adjust:Object.keys(t.adj).length?t.adj:void 0})),texts:e.texts.map(t=>({text:t.text,start:t.start,end:t.end,x:o(0)(m(t.x)),y:o(0)(m(t.y)),size:m(t.size),rotate:o(0)(Math.round(t.rot*180/Math.PI)),font:t.font,color:t.color,highlight:t.hi,outline:t.back,style:t.style,animation:o("none")(t.anim),capitals:t.upper||void 0})),effects:e.effects.length?e.effects.map(t=>({effect:t.fx,strength:m(t.amt),start:t.start,end:t.end})):void 0,preview:e.preview||void 0}}var L=process.argv.includes("--check"),k=[],x=[];d.mkdirSync("previews",{recursive:!0});for(let e of d.readdirSync("templates").sort()){if(!/\.(cutforge|json)$/i.test(e)){e.startsWith(".")||x.push(`${e}: not a .cutforge file`);continue}let o=e.replace(/\.[^.]+$/,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60);try{if(!o||k.some(r=>r.id===o))throw new Error("another file has the same name");let{preview:t,...a}=W(J(d.readFileSync("templates/"+e,"utf8")));a.id=o,t&&(L||d.writeFileSync(`previews/${o}.jpg`,Buffer.from(t.split(",")[1],"base64")),a.picture=`previews/${o}.jpg`),k.push(a)}catch(t){x.push(`${e}: ${t.message}`)}}if(!L){let e=new Set(k.filter(o=>o.picture).map(o=>o.id+".jpg"));for(let o of d.readdirSync("previews"))o.endsWith(".jpg")&&!e.has(o)&&d.unlinkSync("previews/"+o);d.writeFileSync("index.json",JSON.stringify({format:1,templates:k})+`
`)}console.log(`${k.length} templates are ready.`);x.length&&(console.log(`These need fixing and are not in the app:
`+x.map(e=>" - "+e).join(`
`)),d.writeFileSync(process.env.PROBLEMS||"/dev/null",x.join(`
`)),L&&process.exit(1));
