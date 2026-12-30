(()=>{
const towns=Array(368).fill({title:''});const rows={"10002010": 0, "10002020": 1, "10002030": 2, "10002040": 3, "10002050": 4, "10002060": 5, "10002070": 6, "10002080": 7, "10002090": 8, "10002100": 9, "10002110": 10, "10002120": 11, "10004010": 12, "10004020": 13, "10004030": 14, "10004040": 15, "10004050": 16, "10004060": 17, "10004070": 18, "10004080": 19, "10004090": 20, "10004100": 21, "10004110": 22, "10004120": 23, "10004130": 24, "10005010": 25, "10005020": 26, "10005030": 27, "10005040": 28, "10005050": 29, "10005060": 30, "10005070": 31, "10005080": 32, "10005090": 33, "10005100": 34, "10005110": 35, "10005120": 36, "10005130": 37, "10005140": 38, "10005150": 39, "10005160": 40, "10005170": 41, "10005180": 42, "10007010": 43, "10007020": 44, "10007030": 45, "10007040": 46, "10007050": 47, "10007060": 48, "10007070": 49, "10007080": 50, "10007090": 51, "10007100": 52, "10007110": 53, "10007120": 54, "10007130": 55, "10007140": 56, "10007150": 57, "10007160": 58, "10007170": 59, "10007180": 60, "10007190": 61, "10007200": 62, "10007210": 63, "10007220": 64, "10007230": 65, "10007240": 66, "10007250": 67, "10007260": 68, "10008010": 69, "10008020": 70, "10008030": 71, "10008040": 72, "10008050": 73, "10008060": 74, "10008070": 75, "10008080": 76, "10008090": 77, "10008100": 78, "10008110": 79, "10008120": 80, "10008130": 81, "10009010": 82, "10009020": 83, "10009030": 84, "10009040": 85, "10009050": 86, "10009060": 87, "10009070": 88, "10009080": 89, "10009090": 90, "10009100": 91, "10009110": 92, "10009120": 93, "10009130": 94, "10009140": 95, "10009150": 96, "10009160": 97, "10009170": 98, "10009180": 99, "10009190": 100, "10009200": 101, "10010010": 102, "10010020": 103, "10010030": 104, "10010040": 105, "10010050": 106, "10010060": 107, "10010070": 108, "10010080": 109, "10010090": 110, "10010100": 111, "10010110": 112, "10010120": 113, "10010130": 114, "10010140": 115, "10010150": 116, "10010160": 117, "10010170": 118, "10010180": 119, "10013010": 120, "10013020": 121, "10013030": 122, "10013040": 123, "10013050": 124, "10013060": 125, "10013070": 126, "10013080": 127, "10013090": 128, "10013100": 129, "10013110": 130, "10013120": 131, "10013130": 132, "10013140": 133, "10013150": 134, "10013160": 135, "10013170": 136, "10013180": 137, "10013190": 138, "10013200": 139, "10013210": 140, "10013220": 141, "10013230": 142, "10013240": 143, "10013250": 144, "10013260": 145, "10013270": 146, "10013280": 147, "10013290": 148, "10013300": 149, "10013310": 150, "10013320": 151, "10013330": 152, "10014010": 153, "10014020": 154, "10014030": 155, "10014040": 156, "10014050": 157, "10014060": 158, "10014070": 159, "10014080": 160, "10014090": 161, "10014100": 162, "10014110": 163, "10014120": 164, "10014130": 165, "10014140": 166, "10014150": 167, "10014160": 168, "10015010": 169, "10015020": 170, "10015030": 171, "10015040": 172, "10015050": 173, "10015060": 174, "10015070": 175, "10015080": 176, "10015090": 177, "10015100": 178, "10015110": 179, "10015120": 180, "10015130": 181, "10016010": 182, "10016020": 183, "10016030": 184, "10016040": 185, "10016050": 186, "10016060": 187, "10017010": 188, "10017020": 189, "10017030": 190, "10017040": 191, "10017050": 192, "10017060": 193, "10017070": 194, "10018010": 195, "10018020": 196, "10018030": 197, "10020010": 198, "10020020": 199, "63000010": 200, "63000020": 201, "63000030": 202, "63000040": 203, "63000050": 204, "63000060": 205, "63000070": 206, "63000080": 207, "63000090": 208, "63000100": 209, "63000110": 210, "63000120": 211, "64000010": 212, "64000020": 213, "64000030": 214, "64000040": 215, "64000050": 216, "64000060": 217, "64000070": 218, "64000080": 219, "64000090": 220, "64000100": 221, "64000110": 222, "64000120": 223, "64000130": 224, "64000140": 225, "64000150": 226, "64000160": 227, "64000170": 228, "64000180": 229, "64000190": 230, "64000200": 231, "64000210": 232, "64000220": 233, "64000230": 234, "64000240": 235, "64000250": 236, "64000260": 237, "64000270": 238, "64000280": 239, "64000290": 240, "64000300": 241, "64000310": 242, "64000320": 243, "64000330": 244, "64000340": 245, "64000350": 246, "64000360": 247, "64000370": 248, "64000380": 249, "65000010": 250, "65000020": 251, "65000030": 252, "65000040": 253, "65000050": 254, "65000060": 255, "65000070": 256, "65000080": 257, "65000090": 258, "65000100": 259, "65000110": 260, "65000120": 261, "65000130": 262, "65000140": 263, "65000150": 264, "65000160": 265, "65000170": 266, "65000180": 267, "65000190": 268, "65000200": 269, "65000210": 270, "65000220": 271, "65000230": 272, "65000240": 273, "65000250": 274, "65000260": 275, "65000270": 276, "65000280": 277, "65000290": 278, "66000010": 279, "66000020": 280, "66000030": 281, "66000040": 282, "66000050": 283, "66000060": 284, "66000070": 285, "66000080": 286, "66000090": 287, "66000100": 288, "66000110": 289, "66000120": 290, "66000130": 291, "66000140": 292, "66000150": 293, "66000160": 294, "66000170": 295, "66000180": 296, "66000190": 297, "66000200": 298, "66000210": 299, "66000220": 300, "66000230": 301, "66000240": 302, "66000250": 303, "66000260": 304, "66000270": 305, "66000280": 306, "66000290": 307, "67000010": 308, "67000020": 309, "67000030": 310, "67000040": 311, "67000050": 312, "67000060": 313, "67000070": 314, "67000080": 315, "67000090": 316, "67000100": 317, "67000110": 318, "67000120": 319, "67000130": 320, "67000140": 321, "67000150": 322, "67000160": 323, "67000170": 324, "67000180": 325, "67000190": 326, "67000200": 327, "67000210": 328, "67000220": 329, "67000230": 330, "67000240": 331, "67000250": 332, "67000260": 333, "67000270": 334, "67000280": 335, "67000290": 336, "67000300": 337, "67000310": 338, "67000320": 339, "67000330": 340, "67000340": 341, "67000350": 342, "67000360": 343, "67000370": 344, "68000010": 345, "68000020": 346, "68000030": 347, "68000040": 348, "68000050": 349, "68000060": 350, "68000070": 351, "68000080": 352, "68000090": 353, "68000100": 354, "68000110": 355, "68000120": 356, "68000130": 357, "09007010": 358, "09007020": 359, "09007030": 360, "09007040": 361, "09020010": 362, "09020020": 363, "09020030": 364, "09020040": 365, "09020050": 366, "09020060": 367},home=[50,43,301,258,324,359],table=new WeakMap()
function weather34(sky,rise,set,m){
 const isNight=m<rise-25||m>set+30,phase=isNight?4:m<rise+75?1:m>=set-60?3:2
 const storm=/雷|大雨|豪雨|暴雨/.test(sky),rain=storm||/雨/.test(sky),fog=/霧/.test(sky),grey=/陰/.test(sky),cloud=/雲/.test(sky),wind=/強風|大風/.test(sky),cold=/寒流|低溫/.test(sky)
 return {isNight,phase,rain,fog,grey,cloud,storm,wind,cold}
}

function art(i,variant=true){
 let a=home.indexOf(i),z=i
 if(a>=0&&variant){
 if([3,4].includes(w)&&a<=2){z=368+a;a=-1}
 else if(a===3&&w!==3&&w!==4){z=371;a=-1}
 else if(a===4&&(w!==0||!isDusk(i))||a===5&&(w!==0||!isNight34(i))){a=-1}
 }
 const wide=a>=0,col=wide?2:3,row=wide?3:4,plate=wide?31:Math.floor(z/12),idx=wide?a:z%12
 return {plate,idx,col,row,wide}
}

function plate(i,variant=true){
 let {plate,idx,col,row,wide}=art(i,variant),el=new Image()
 el.alt=towns[i].title;el.className='plate';el.decoding='async'
 el.dataset.plate=plate;el.dataset.cell=idx;el.dataset.wide=+wide
 col=row=1;const dx=0,dy=0
 el.style.width=(col*104)+'%';el.style.left=(-dx*104-2)+'%';el.style.top='50%'
 el.style.transform='translateY('+(-100*(dy+.5)/row)+'%)'
 if(!variant)el.loading='lazy'
 el.dataset.path=url(plate*12+idx);return el
}

const hashes=["763757617396860b","7094f36aed7343ec","7adb61691eb67d22","0a30131d7a1b1076","81a29dcf1837bdff","37e1e1fd43c9f243","19ed0c58ddc2e1d7","20f1c21a4fe6e2ad","a711cd54ef61342f","6505d2ff7385ca87","54a6a77c59089629","c68d10a91b353d23","15c5a03a8a3d3ae6","fe470ddd424f1cdb","618c03b123598cb2","67b527076b8623f5","8312f219cc7a6918","f41a7366efb09a9e","6752116c9623c20e","e6035286840a97c0","6be3004a4c43db21","422a9c0483f41c36","b6dc5169702a47a3","27f2e77e12b8658d","ce82083db7071535","cb4cdf0788582139","be7ad3f9b836add5","8e7fda0feb83a89b","b9c1e5b8387d2b1f","109dd7e7a7247b19","3c7ae9a25c32c13c","79fb985135632af6","26e506229db7f2f6","413c0329a60f2732","f6e6170c7fc047a0","3bc44e61efa390af","4a0c418be077d948","78da2431dc9f5eeb","830f2283b5e22eab","8c288dceb506d882","39b609bf2c59cadf","59f8a7d3ea25e999","16572495b5588af7","7d857f660f73c058","8a24061293e5835c","a37f27efca709d7d","5dcface35cf28451","a3828f26e27ab19f","6de7ccbbdb3ef609","1591d5221870c3de","83c1162f3fc9246c","3b713ff028a26f16","b5b2df2b3ecae0f2","23b6dce3ebf0372b","59d344321636ba52","fa482704a327849c","9d1e4f9b7aebc2c9","33181df629aeeb53","8d76e959fa9a64e0","a7a1bbbfe1e209ed","4a1014c5fd5b8b19","70c5b023b84ab203","42b83c6925a4d4f8","52d2deeefff4f9fd","6115c5ec90aad830","5b57da9af08cb472","8d325f98628aa4c6","13b3d67b326920cc","8d1101b93626eacd","b5b462dc63e6c6c7","46f9c02b5a96009c","9e8bf49213cccde8","61d4f25d178283ae","4388d7211d55f7a4","7ffcd8f48b2f018b","0511fc986d4ac6b3","ad92d5b9914cfcab","d176f3e80c9909f4","16f7fd8857333868","d8050fd918f34689","637aed7380328f31","f2d43183e5446769","c9e87a8c4264f8b2","f3b2e401b974fcfa","872db1af4c081260","c56c904490afb534","d88d80c18b0346d2","fc760130126f2b1d","350faea830573215","96c7b3b0987966aa","357a99c2af4917d9","2f01f56255358a04","165977b75614b782","677d327974aacec2","a8e4e2bb28e25e6c","6ca2f2d96db29f13","ddf2358b0c6bb354","8a48a29daf722136","7aa64d6e3251f58b","2d2f2fbbc55353d6","4131d18c409ada7a","6ad117c878e0bcec","7091c51def3c4575","7a9aa8afcac736aa","d77f5a38e226646b","629179a56e5688ae","8bbe929470fac7df","915b288cc36db2a7","29c11e82600cd69a","a227121526a8eb78","8f1ff9b3157182d4","531c7a6b7a4ea259","c6857168a7216a95","d879a0580d798ec5","450c0b5d1aa31a12","5528dc19b7ed0b2a","4d3c0d3785e53316","085c37c2c323d6cd","23d2f8a30e7d48eb","f4cc8bf3d33ec20c","0d537d0efbb381c0","3c360a1c55d17ffa","1dff3934349b9f07","92cb0a6a45936052","97ab202c10e1b423","f758578ab8b9499b","88697cb80ef15660","01992e33afec0801","191d54d44dbf6195","c9427c082fdc591b","27de34261a887f9c","c994fce8738b2e7b","7e7329ffe6a3e331","4c15257274372a02","ce22dad4c299d0a6","36b2367169d0025b","13597ac24f860246","2eacd342057a36e2","a63cfdfe862b0cdc","481857f7a6e132d8","360d109f0d850197","a43861646dd6f121","8c371a2e9c3b49d6","eb5a6a0c3958a22a","1ccf9c5f0c35c967","c5b4a75dba846a71","2c4417b2b770ca7c","dca013803595c453","2c3bbae7fba222ac","c8db0f8a93f3c5c8","d6cfbbd7e7206e58","073e34a8a38302b0","45bda4103c7b5be1","fd3cd8bcee76f107","ebc5cfaf8ddc0327","e48d6c039f0ff3ea","15577d60f9f0a59b","c5c26c3d45121538","439d09220175b81b","7ba7973f68b8421f","b5cb99afb4d4486c","a515d9feff1cce2e","1186e05eab950732","c0305b005e428080","9ce41db6aaee36fb","01c8a660cfcab26b","937c334d9900e839","d5c3f8691c95a5d1","1f6088b7410a24b1","ef8aac34639c537c","3e5f9326830c622c","a849a7a5ea47c4b4","376e38f075593170","e3c87070e214820f","522cb8285485fbd1","b517a9bade8e0a07","5d3a59119064d7d6","d3d3767e3e36fe08","e6c49892a78c7e09","9979a8dfe49b4758","a6cb628bd913fa5d","41e47ecadf1b5b3c","fbecd8a47e2a0d96","4df8c51ba8e2ad76","d5e286f968f6dde3","019ceb301bf3551c","ee75e49d7ef9959a","868f005beb4e9854","f1983e49b5cff48f","320c05f8bee15ea9","a199a3a681d745fd","5312096430ad7562","ed921d22738f09c6","428a9abfe11f5cf8","1b9513deaa61a235","51bd1d951fa25b27","8980f170d8dd96b1","83d14604bd573842","fda8f2404c1ecf8c","e8ba62c8cf866531","6e0d2afa4775e862","fb2e6941a6ec74e7","f98f45f5bde19e91","bb6f44be58f1f763","4ce8a02d0fb245e9","de3b51ffd104e1fc","bb6f7751a269bd61","4b150d1721e3efc5","146f0c62149b2e95","15f44956be319108","38f24d42648d2384","7bd011f559dc31c8","22f28d6b2440c9b5","d8de87d92cf2431f","05bbf4e12b5af00a","7c4c7573b9066038","73ad29aded43e2bf","fd30a43d60185965","5a7fc29e23380262","c3f8f304ac0a4255","0cebc9ebd3c16fe6","7e2880c48eb0d23a","1639a12c4d6dc54c","69747ba83990ed92","ee7ab149b4812d6f","ab04a1c134e5fc2a","71b4f4e5ce2fa75b","615b315a3113959a","88243c194bc1df41","9000993b83a29481","bcdc22b41be5104f","d291c187ff19175f","24d3451d5ba64807","e07c07c2b6deff5f","8ea494bf9285c164","712e856caf538405","806165a113ebcad5","6bb6d5b8555b4924","6a9067ec08384127","957af6212f942a10","50f78c5c3f8c81fe","8f25b5c40c649f7f","b130e5eea3e05359","c2958cfd7adc57c7","ba5586e311410c44","be4159a2f8ae055b","e63f8c5df528cfd1","07f5660401c1fe66","c5b6cf40a52d7864","bdf65ba0598aa7a4","7d8d1e5ad7b95c91","61f8f16f63d46479","f95a49db3b932746","1bcd3705cea12084","b39c7c402bbf223a","409af43b61848445","70960a16d598ac1b","7165f844f591e349","793e7db6f35ce8eb","bed2a2c0b18e459f","19f72069d74e8883","ecded888df5798e9","b3ea8bbd7896c154","2f0dbd2a6fea4ad4","278ac8c85ac1ead9","134983e0551d561d","a0fe88c8614b11e4","e60495e3a1d99c78","964e6a8928d0acf6","d17534c3949bf85e","196211ba54b3a85f","860549aef899544d","358e5c1e2e1fd897","c7c7889feb8df4ea","347dab939d65be19","ec5f062719ebf2ad","3b22519eacf3be09","503b24ecbe978a68","0c8f7d741455a27f","683c2bd1030c526c","740d96609ed5b654","a7b260c268b1b4c0","8c39d4eb5b75719a","71467c0824585cb7","720abffc47b91447","81628b75b925e64d","a57fb65b5a303ab4","7ff6e093a55ae3be","5de0ef01f86ae03b","9638ba8c80c6d56f","e177152fda279df3","6ae36d5365eebb61","e56fe1a6d15a2473","84fbd3cbae570b2c","97069edbbd949135","9e1dc3d7e182f57a","8287234d92bd47aa","9e77c73d2710c2e0","72ab8a80ffc8c24e","70ec107393c9bb9b","b29c11a2d2793cbe","6b61fe9c2608dc27","b42e6bb55ac85157","7bc765d55ae21a62","f382a4e968f4e473","4f7469213111de66","c22e3d62186945be","7d52e83ed412ffee","25365e5defa03a9d","cdf3e2a7d96c9350","0abd954aa34dd39a","2a061d1d573883a1","809b1e37539d71e5","dcedfb8087cac1c3","6767111f9878503c","744e30641784bd51","ca648737ccf3de51","91cdf650d0cdaf0e","d67706b13b17a1d2","41439a015c04a165","b31d0e65e67b18b7","b34e766b2006b599","53f7880a84a1c012","235355789795ee65","be7f74a173df2138","ad8e1594145aa896","5c4739cb3234c48f","f81447d6d732c1b8","c3c57dd1705009f8","55fd3cc3e613ef29","0d9dd1e5975c0db3","244a65fb2361d1fc","21a86e036fa298b4","75f8103a0bd92bf2","28e7e76fbb8545a6","7ab22d0a1f7f7b64","a02cca4c2574f764","91791dae92f6db3e","dff2af22797025a2","1a5aa8f56c1c846b","172cf84c2d6feea6","1a28e2ac203d2fb6","55e40beadc089757","72e5bea5397be805","df2925ea92cf441c","45a73e00159a125d","88224910ef32abc1","2565d00a0154aa0b","c4f96a93c90a1ca1","cb900e5b722c39c4","91849479271086cb","66135df5d7a93f49","2c3e399877cfa9da","02e80e9431b17c5d","ddf13c9e252fac84","627501adc63b6397","22ab98e854d30bb9","2c9c037445ac1ffa","dbdb062b28577cad","955c3c84d431dd87","94017177a715b136","d2081e3681f610c5","3a85ac9fcf1c35f7","45c4651bd2e4906b","6fe6cefd2fba14e2","6c780ad6a7ad5ce6","d8a97742384a0ce9","f607958f77c1011c","39f717a83dac0164","0a126b1735bba842","a8f31f3fdef5c493","6e9183b81fe8c278","b47183dd0b9cb0c8","0e39aeefe6cffdfa","596d9919b4c5ad68","e38c408235a4fda5","29a6a5abb8ed334f","0072de4f46f1c26d"]
function url(n){return '/atlas35-'+n+'-'+hashes[n]+'.webp'}
const disk='letters-scenes-35',pool=new Map(),jobs=new Map(),miss=new Map()
let epoch=0,previewTimer,trimTimer,frame35,selected='',paintAgain
let anchor36,stop36,watch36,scroll36=0
function stopAnchor36(){anchor36=null;watch36?.disconnect();clearTimeout(stop36)}
for(const e of ['wheel','touchstart','keydown','pointerdown','pagehide'])addEventListener(e,stopAnchor36,{passive:true,capture:true})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  stopAnchor36()
  if(scrollY<90||document.querySelector('dialog[open]'))return
  const x=innerWidth*.5,y=innerHeight*.34
  const el=document.elementFromPoint(x,y)?.closest('tr,details,.wrow,.block6,.memo21,.col6,.days6,.row6,section,article,#mail25,#hours5,.vista')
  if(el)anchor36={el,top:el.getBoundingClientRect().top,k:active,width:innerWidth,y:scrollY}
 }else if(anchor36&&window.ResizeObserver){
  const a=anchor36
  const adjust=()=>{
   if(!anchor36||a.k!==active||innerWidth!==a.width||!a.el.isConnected||document.hidden||Math.abs(scrollY-a.y)>innerHeight)return stopAnchor36()
   const delta=a.el.getBoundingClientRect().top-a.top
   if(Math.abs(delta)>1&&Math.abs(delta)<innerHeight*.75){scrollBy({top:delta,behavior:'instant'});a.y=scrollY}
  }
  watch36=new ResizeObserver(adjust)
  watch36.observe(document.body)
  for(const e of document.querySelectorAll('#warning5,.warn6,#mail25,.memo21,.vista'))watch36.observe(e)
  stop36=setTimeout(stopAnchor36,2800)
 }
})
const modern36=new Map()
let pressure36=false,inline36=false
async function authentic36(blob,path){
 if(!blob.size||blob.size>1500000)return false
 if(!globalThis.crypto?.subtle)return true
 const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer()))
 return path.endsWith('-'+Array.from(digest.slice(0,8),x=>x.toString(16).padStart(2,'0')).join('')+'.webp')
}
function release36(im){if(im?.src?.startsWith('blob:'))URL.revokeObjectURL(im.src)}
async function compact36(cache){
 const keys=await cache.keys()
 for(const req of keys.slice(0,-(pressure36?8:40)))await cache.delete(req)
}
function soft36(k,wx,small,spec){
 if(!modern36.has(k)||!pool.has(modern36.get(k))||spec.ed.local||![4,16,17,18].includes(spec.id)||blocked20)return ''
 const s=weather34(wx,spec.rise,spec.set,spec.m)
 return 'data:image/svg+xml,'+encodeURIComponent('<svg id="soft36" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 320"><path fill="'+(s.isNight?'#193549':'#819f97')+'" opacity=".25" d="M0 135L130 75 300 152 500 83 695 141 800 95V320H0Z"/></svg>')
}
window.soft36=soft36
let resize36
addEventListener('resize',()=>{clearTimeout(resize36);resize36=setTimeout(()=>{if(!document.hidden&&!blocked20)paintAgain?.()},150)})
addEventListener('pageshow',e=>{if(e.persisted&&!blocked20)paintAgain?.()})
addEventListener('pagehide',()=>modern36.clear())
addEventListener('denied35',()=>{modern36.clear();previous135.clear();art95.clear();drawings12.clear()})

function drop(){
 clearTimeout(previewTimer);cancelAnimationFrame(frame35);for(const im of pool.values())release36(im);pool.clear();modern36.clear();epoch++
 for(const item of jobs.values())item.ctrl.abort()
 jobs.clear()
}
function deny(){
 drop();paintAgain=null
 document.querySelectorAll('.art34,.under34').forEach(x=>x.remove())
 try{caches.delete(disk).catch(()=>{})}catch{}
}
addEventListener('denied35',deny)
addEventListener('pagehide',drop)
addEventListener('memorypressure',drop)
document.addEventListener('visibilitychange',()=>{
 clearTimeout(trimTimer)
 if(document.hidden){clearTimeout(previewTimer);trimTimer=setTimeout(drop,light18()?0:60000)}
 else if(!blocked20)paintAgain?.()
})
addEventListener('connected18',()=>{miss.clear();if(!document.hidden&&!blocked20)paintAgain?.()})
function take(path,low=false){
 if(blocked20||document.hidden)return Promise.reject()
 if(pool.has(path)){
  const im=pool.get(path);pool.delete(path);pool.set(path,im)
  return Promise.resolve(im)
 }
 const pending=jobs.get(path)
 if(pending&&!pending.ctrl.signal.aborted){
  if(!low&&pending.low)pending.promote()
  return pending.promise
 }
 if(pending)jobs.delete(path)
 if(miss.get(path)>Date.now())return Promise.reject()
 const ctrl=new AbortController(),stamp=epoch;let timeout=setTimeout(()=>ctrl.abort(),low?4500:8500)
 const task={ctrl,low,promote(){
  task.low=low=false
  clearTimeout(timeout);timeout=setTimeout(()=>ctrl.abort(),8500)
 }}
 task.promise=(async()=>{
  let cache,response,live=false
  try{
   cache=await caches.open(disk)
   response=await cache.match(path)
   if(response&&(!(Number(response.headers.get('x-saved'))>Date.now()-45*86400000)||Number(response.headers.get('x-saved'))>Date.now()+60000)){response=null;await cache.delete(path).catch(()=>{})}
  }catch{}
  const check=()=>{if(ctrl.signal.aborted||blocked20||stamp!==epoch||document.hidden)throw Error('cancel')}
  check()
  let blob
  if(response){
   try{blob=await response.blob();if(!await authentic36(blob,path))throw Error('bad cache')}
   catch{response=null;await cache.delete(path).catch(()=>{})}
  }
  if(!response){
   check();if(!navigator.onLine||low&&(light18()||moving175()||window.level30>=1))throw Error('pause')
   response=await fetch(path,{signal:ctrl.signal,cache:'no-store',priority:low?'low':'auto'})
   check()
   if(response.status===403||response.status===401){access20(true);throw Error('authorization')}
   if(!response.ok||!response.headers.get('content-type')?.startsWith('image/webp'))throw Error('image')
   live=true
  }
  if(live){blob=await response.blob();if(!await authentic36(blob,path))throw Error('image mismatch')}
  check()
  const im=new Image();im.decoding='async'
  const inline=async()=>{
   im.src=await new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(blob)})
   await im.decode()
  }
  try{
   if(inline36)await inline()
   else{
    try{im.src=URL.createObjectURL(blob);await im.decode()}
    catch{release36(im);check();await inline();inline36=true}
   }
   check()
  }catch(e){release36(im);if(!live&&!ctrl.signal.aborted&&!document.hidden&&stamp===epoch&&!blocked20)cache?.delete(path).catch(()=>{});throw e}
  pool.set(path,im)
  const limit=pressure36||light18()?1:innerWidth<=850?4:7
  while(pool.size>limit){
    const oldest=pool.keys().next().value
    release36(pool.get(oldest));pool.delete(oldest)
    for(const [id,url] of modern36)if(url===oldest)modern36.delete(id)
  }
  if(live&&cache)quiet175().then(async()=>{
    if(blocked20||document.hidden||epoch!==stamp)return
    try{await cache.put(path,new Response(blob,{headers:{'Content-Type':'image/webp','x-saved':String(Date.now())}}))}
    catch{pressure36=true;await compact36(cache);return}
    if(blocked20)await caches.delete(disk)
    else if(stamp===epoch)await compact36(cache)
  }).catch(()=>{})
  return im
 })().catch(e=>{if(!document.hidden&&!blocked20&&stamp===epoch&&!ctrl.signal.aborted&&navigator.onLine&&!low){miss.set(path,Date.now()+30000);if(miss.size>16)miss.delete(miss.keys().next().value)};throw e}).finally(()=>{
  clearTimeout(timeout);if(jobs.get(path)===task)jobs.delete(path)
 })
 jobs.set(path,task);return task.promise
}
addEventListener('memorypressure',()=>{pressure36=true})
addEventListener('offline',()=>{clearTimeout(previewTimer);for(const j of jobs.values())j.ctrl.abort();jobs.clear()})
function warm(k,current){
 clearTimeout(previewTimer)
 previewTimer=setTimeout(async()=>{
  await quiet175()
  const list=prefs.saved,index=list.indexOf(k)
  if(index<0||current()!==k||document.hidden||blocked20||light18()||!navigator.onLine||moving175()||window.level30>=1||jobs.size)return
  if(pressure36)return
  const nearby=[list[index+1],list[index-1]].filter(Boolean)
  const choices=[...new Set([...(prefs.recent||[]).filter(t=>nearby.includes(t)),...nearby])]
  for(const id of choices){
    if(!(id in rows)||id===k||edition16(id).local||!navigator.onLine)continue
    const a=art(rows[id],true),path=url(a.plate*12+a.idx)
    if(pool.has(path))continue
    take(path,true).catch(()=>{});break
  }
 },1300)
}

let w=0,light34=2;const isDusk=()=>light34===3,isNight34=()=>light34===4
window.art34=(key,k,sky,rise,set,m,theme,active,special)=>{
 if(k!==active()||!(k in rows))return
 const i=rows[k],selector=i===50?'#local6 .vista':'#view6'
 if(blocked20)return
 cancelAnimationFrame(frame35)
 const original=key
 paintAgain=()=>window.art34(original,k,sky,rise,set,m,theme,active,special)
 frame35=requestAnimationFrame(()=>{
 if(document.hidden||blocked20)return
 if(selected!==k){
  clearTimeout(previewTimer)
  selected=k
 }
 if(active()!==k)return
 const box=document.querySelector(selector)
 if(box&&special){table.delete(box);box.querySelectorAll('.art34,.under34').forEach(n=>n.remove());return}
 if(box)key+='|'+box.clientWidth+'|'+box.clientHeight
 if(!box||box.offsetWidth<1||box.querySelector('.art34')?.dataset.frame===key&&table.get(box)===key)return
 table.set(box,key)
 if(box.querySelector('.art34')?.dataset.id!==k)box.querySelectorAll('.art34,.under34').forEach(n=>n.remove())
 const {rain,fog,cloud,grey,wind,cold,storm,isNight,phase}=weather34(sky,rise,set,m)
 light34=phase;w=storm?4:rain?3:fog?5:grey?2:cloud?1:wind?6:cold?7:0
 const im=plate(i),newArt=document.createElement('div'),wide=im.dataset.wide==='1'
 newArt.className='art34';newArt.setAttribute('aria-hidden','true');newArt.dataset.frame=key;newArt.dataset.wx=sky;newArt.dataset.id=k
 const muted=isNight||rain||fog||grey,light=['white','paper'].includes(document.documentElement.dataset.theme||localStorage.getItem('huatan.theme5')||theme)
 const color=light?(muted?'#cedada':'#f5efd9'):(muted?'#415361':'#555c57')
 newArt.style.cssText='position:absolute;bottom:0;left:0;width:100%;pointer-events:none;overflow:hidden;z-index:1;background:'+color+';height:min(43%,'+(wide?'44%':'43%')+');mask-image:linear-gradient(transparent,#000 18%);-webkit-mask-image:linear-gradient(transparent,#000 18%)'
 const path=im.dataset.path
 for(const [p,job] of jobs)if(p!==path){job.ctrl.abort();jobs.delete(p)}
 const a=art(i)
 im.style.cssText+=';position:absolute;max-width:none;object-fit:fill;top:50%;height:auto;'
 const h=Math.min(box.clientHeight*(innerWidth>850?.45:.43),box.clientWidth/(wide?2.25:1.333))
 newArt.style.height=h+'px'
 const backing=document.createElement('div')
 backing.className='under34'
 backing.style.cssText='position:absolute;left:0;bottom:0;pointer-events:none;width:100%;height:51%;background:linear-gradient(transparent,'+color+' 26%,'+color+');z-index:1'
 const ridge=light?'#839a8c':'#172e40'
 if(innerWidth>850)backing.innerHTML='<svg viewBox="0 0 400 160" preserveAspectRatio="none" width="100%" height="100%"><g fill="'+ridge+'"><path opacity=".18" d="M0 45L34 39 65 48 90 43 146 54 202 41 220 46 257 36 311 47 341 41 400 51V160H0Z"/><path opacity=".24" d="M0 61L38 53 63 60 90 58 131 48 194 60 240 55 269 59 340 48 400 55V160H0Z"/></g></svg>'
 const ratio=1
 const ih=box.clientWidth*1.04/(wide?2.25:1.333)
 im.style.top=(h-ih*.483)+'px'
 if(ratio>1){im.style.width=a.col*104*ratio+'%';im.style.left=(50-(a.idx%a.col+.5)*104*ratio)+'%'}
 if(innerWidth>850)im.style.filter='brightness('+(isNight?.70:storm?.64:rain?.81:light?1:.94)+') saturate('+(muted?.55:1)+')'
 newArt.append(im)
 const mist=document.createElement('div')
 mist.className='veil36'
 const hour=m/60
 const tint=hour<5?'#0d1d424a':phase===1?'#93acc124':phase===3?'#fb9b562a':isNight?'#14284652':hour<11?'#d8ecf313':hour<14?'#ffffff08':'#ffdc9a17'
 const blend='linear-gradient(transparent 0%,#0009 13%,#000 32%)'
 newArt.style.maskImage=blend;newArt.style.webkitMaskImage=blend
 mist.style.cssText='position:absolute;inset:0;background:'+ (fog?'linear-gradient(#e2eaefee,#ddebea77)':isNight?(innerWidth<=850?'#14284691':tint):rain||grey?'linear-gradient(#5b7286b0,#48627c35)':cloud?'linear-gradient(#bfcfd560,#b5ced519)':tint)
 if(rain)mist.innerHTML='<svg width="100%" height="100%" viewBox="0 0 460 300" preserveAspectRatio="none"><g stroke="#ebf5ff" opacity=".5"><path d="'+Array.from({length:storm?130:54},(_,j)=>'M'+j*93%460+' '+(j*j*17+j*53)%300+(storm?'l-6 14':'l-3 8')).join(' ')+'"/></g></svg>'
 newArt.append(mist)
 if(!wide&&ih>h)im.style.top=(h*.5-Math.min(ih*.095,(ih-h)*.36))+'px'
 if(wide&&ih>h)im.style.top=(h*.5-Math.min(ih*.055,(ih-h)*.3))+'px'
 if(wide){
   im.style.height='100%';im.style.top='50%'
   im.style.width='100%';im.style.left='0'
   const fade=k==='10007010'?10:19
   newArt.style.maskImage=newArt.style.webkitMaskImage='linear-gradient(transparent,#000 '+fade+'%)'
 }
 const stampRender=epoch
 const valid=()=>stampRender===epoch&&!blocked20&&!document.hidden&&active()===k&&box.isConnected&&table.get(box)===key
 const render=async()=>{
  try{
   if(!pool.has(path)&&!jobs.has(path)&&k!=='10007080')await new Promise(done=>setTimeout(done,65))
   if(!pool.has(path)&&moving175())await quiet175()
   if(!valid())return
   const ready=await take(path)
   if(!valid())return
   const prior=box.querySelector('.art34 img')
   if(prior?.dataset.path===path&&prior.naturalWidth&&prior.src===ready.src){
    prior.style.cssText=im.style.cssText
    im.replaceWith(prior)
   }else{
   im.src=ready.src
   if(!im.complete||!im.naturalWidth)await im.decode()
   }
   if(!valid())return
   const old=box.querySelector('.art34')
   box.querySelector('.under34')?.remove()
   const layers=innerWidth>850?[backing,newArt]:[newArt]
   if(old)old.replaceWith(...layers);else box.append(...layers)
   modern36.set(k,path)
   warm(k,active)
  }catch{
   if(!valid())return
   modern36.delete(k)
   table.delete(box)
   const base=box.querySelector('img.print12')
   if(base&&active()===k&&!blocked20&&base.src.includes('soft36')){base.removeAttribute('data-soft36');base.src=view12(k,k===home?homeWx12:latest.wx||'',innerWidth<=850)}
   box.querySelectorAll('.art34,.under34').forEach(n=>n.remove())
  }
 }
 render()
 })
}
})()
