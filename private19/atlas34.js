(()=>{
const towns=Array(368).fill({title:''});const rows={"10002010": 0, "10002020": 1, "10002030": 2, "10002040": 3, "10002050": 4, "10002060": 5, "10002070": 6, "10002080": 7, "10002090": 8, "10002100": 9, "10002110": 10, "10002120": 11, "10004010": 12, "10004020": 13, "10004030": 14, "10004040": 15, "10004050": 16, "10004060": 17, "10004070": 18, "10004080": 19, "10004090": 20, "10004100": 21, "10004110": 22, "10004120": 23, "10004130": 24, "10005010": 25, "10005020": 26, "10005030": 27, "10005040": 28, "10005050": 29, "10005060": 30, "10005070": 31, "10005080": 32, "10005090": 33, "10005100": 34, "10005110": 35, "10005120": 36, "10005130": 37, "10005140": 38, "10005150": 39, "10005160": 40, "10005170": 41, "10005180": 42, "10007010": 43, "10007020": 44, "10007030": 45, "10007040": 46, "10007050": 47, "10007060": 48, "10007070": 49, "10007080": 50, "10007090": 51, "10007100": 52, "10007110": 53, "10007120": 54, "10007130": 55, "10007140": 56, "10007150": 57, "10007160": 58, "10007170": 59, "10007180": 60, "10007190": 61, "10007200": 62, "10007210": 63, "10007220": 64, "10007230": 65, "10007240": 66, "10007250": 67, "10007260": 68, "10008010": 69, "10008020": 70, "10008030": 71, "10008040": 72, "10008050": 73, "10008060": 74, "10008070": 75, "10008080": 76, "10008090": 77, "10008100": 78, "10008110": 79, "10008120": 80, "10008130": 81, "10009010": 82, "10009020": 83, "10009030": 84, "10009040": 85, "10009050": 86, "10009060": 87, "10009070": 88, "10009080": 89, "10009090": 90, "10009100": 91, "10009110": 92, "10009120": 93, "10009130": 94, "10009140": 95, "10009150": 96, "10009160": 97, "10009170": 98, "10009180": 99, "10009190": 100, "10009200": 101, "10010010": 102, "10010020": 103, "10010030": 104, "10010040": 105, "10010050": 106, "10010060": 107, "10010070": 108, "10010080": 109, "10010090": 110, "10010100": 111, "10010110": 112, "10010120": 113, "10010130": 114, "10010140": 115, "10010150": 116, "10010160": 117, "10010170": 118, "10010180": 119, "10013010": 120, "10013020": 121, "10013030": 122, "10013040": 123, "10013050": 124, "10013060": 125, "10013070": 126, "10013080": 127, "10013090": 128, "10013100": 129, "10013110": 130, "10013120": 131, "10013130": 132, "10013140": 133, "10013150": 134, "10013160": 135, "10013170": 136, "10013180": 137, "10013190": 138, "10013200": 139, "10013210": 140, "10013220": 141, "10013230": 142, "10013240": 143, "10013250": 144, "10013260": 145, "10013270": 146, "10013280": 147, "10013290": 148, "10013300": 149, "10013310": 150, "10013320": 151, "10013330": 152, "10014010": 153, "10014020": 154, "10014030": 155, "10014040": 156, "10014050": 157, "10014060": 158, "10014070": 159, "10014080": 160, "10014090": 161, "10014100": 162, "10014110": 163, "10014120": 164, "10014130": 165, "10014140": 166, "10014150": 167, "10014160": 168, "10015010": 169, "10015020": 170, "10015030": 171, "10015040": 172, "10015050": 173, "10015060": 174, "10015070": 175, "10015080": 176, "10015090": 177, "10015100": 178, "10015110": 179, "10015120": 180, "10015130": 181, "10016010": 182, "10016020": 183, "10016030": 184, "10016040": 185, "10016050": 186, "10016060": 187, "10017010": 188, "10017020": 189, "10017030": 190, "10017040": 191, "10017050": 192, "10017060": 193, "10017070": 194, "10018010": 195, "10018020": 196, "10018030": 197, "10020010": 198, "10020020": 199, "63000010": 200, "63000020": 201, "63000030": 202, "63000040": 203, "63000050": 204, "63000060": 205, "63000070": 206, "63000080": 207, "63000090": 208, "63000100": 209, "63000110": 210, "63000120": 211, "64000010": 212, "64000020": 213, "64000030": 214, "64000040": 215, "64000050": 216, "64000060": 217, "64000070": 218, "64000080": 219, "64000090": 220, "64000100": 221, "64000110": 222, "64000120": 223, "64000130": 224, "64000140": 225, "64000150": 226, "64000160": 227, "64000170": 228, "64000180": 229, "64000190": 230, "64000200": 231, "64000210": 232, "64000220": 233, "64000230": 234, "64000240": 235, "64000250": 236, "64000260": 237, "64000270": 238, "64000280": 239, "64000290": 240, "64000300": 241, "64000310": 242, "64000320": 243, "64000330": 244, "64000340": 245, "64000350": 246, "64000360": 247, "64000370": 248, "64000380": 249, "65000010": 250, "65000020": 251, "65000030": 252, "65000040": 253, "65000050": 254, "65000060": 255, "65000070": 256, "65000080": 257, "65000090": 258, "65000100": 259, "65000110": 260, "65000120": 261, "65000130": 262, "65000140": 263, "65000150": 264, "65000160": 265, "65000170": 266, "65000180": 267, "65000190": 268, "65000200": 269, "65000210": 270, "65000220": 271, "65000230": 272, "65000240": 273, "65000250": 274, "65000260": 275, "65000270": 276, "65000280": 277, "65000290": 278, "66000010": 279, "66000020": 280, "66000030": 281, "66000040": 282, "66000050": 283, "66000060": 284, "66000070": 285, "66000080": 286, "66000090": 287, "66000100": 288, "66000110": 289, "66000120": 290, "66000130": 291, "66000140": 292, "66000150": 293, "66000160": 294, "66000170": 295, "66000180": 296, "66000190": 297, "66000200": 298, "66000210": 299, "66000220": 300, "66000230": 301, "66000240": 302, "66000250": 303, "66000260": 304, "66000270": 305, "66000280": 306, "66000290": 307, "67000010": 308, "67000020": 309, "67000030": 310, "67000040": 311, "67000050": 312, "67000060": 313, "67000070": 314, "67000080": 315, "67000090": 316, "67000100": 317, "67000110": 318, "67000120": 319, "67000130": 320, "67000140": 321, "67000150": 322, "67000160": 323, "67000170": 324, "67000180": 325, "67000190": 326, "67000200": 327, "67000210": 328, "67000220": 329, "67000230": 330, "67000240": 331, "67000250": 332, "67000260": 333, "67000270": 334, "67000280": 335, "67000290": 336, "67000300": 337, "67000310": 338, "67000320": 339, "67000330": 340, "67000340": 341, "67000350": 342, "67000360": 343, "67000370": 344, "68000010": 345, "68000020": 346, "68000030": 347, "68000040": 348, "68000050": 349, "68000060": 350, "68000070": 351, "68000080": 352, "68000090": 353, "68000100": 354, "68000110": 355, "68000120": 356, "68000130": 357, "09007010": 358, "09007020": 359, "09007030": 360, "09007040": 361, "09020010": 362, "09020020": 363, "09020030": 364, "09020040": 365, "09020050": 366, "09020060": 367},home=[50,43,301,258,324,359],table=new WeakMap()

function weather34(sky,rise,set,m){
 const isNight=m<rise-25||m>set+30,phase=isNight?4:m<rise+75?1:m>=set-60?3:2
 const storm=/雷|大雨|豪雨|暴雨/.test(sky),rain=storm||/雨/.test(sky),fog=/霧/.test(sky),grey=/陰/.test(sky),cloud=/雲/.test(sky),wind=/強風|大風/.test(sky),cold=/寒流|低溫/.test(sky)
 return {isNight,phase,rain,fog,grey,cloud,storm,wind,cold}
}

function scene37(i){return url(i+(light34===4?368:0))}
function plate(i){
 const el=new Image()
 el.alt='';el.className='plate';el.decoding='async'
 el.dataset.path=scene37(i)
 return el
}
const hashes=["ad748b6766f111e1","a7d6a4a9cc498318","eceaf2b40998fa2d","4c0bbf9b2733ee4e","90c38b62ffa8328f","554ec5230a41b390","c4200a1efac13daa","0877901294ebdd3e","c2822471c8096354","0beae5083050edcc","5a254cc5b132e9a3","1f54f472cec21289","65795e9efde7ed32","b67c01f2603c8514","9a89bea200cc81c1","48e9f15cf9969818","3ff7bbd940e2a655","3aa6894d1d692355","bb2600517bd483f5","e71692f1f658a2ea","22b55236f8db5bda","a28c63858b1757f5","cac0dafdb19c7612","390fe1140dc99568","db6fc4e3e581e7fa","dab0a8ca53bd8741","90c295ed81af896b","d8474631fe608967","1eabd3ffb74f5cfd","6b7bef9bbb9d0d08","c2e9e739fd7042f6","f904f11e288592ba","3511e0f68c3eb630","865cbe328309a9ab","c3850dbf612af990","8810dbbeb01812d6","8694fa68abcf08cb","e8f9c4d179fe9ba3","51ceecf987fe9886","394b5a544d48ad7f","fa907e8738577c88","7d86b3a766f641cd","c93a3a2f39ddfb85","c7b9325897c33a88","5b780311feff39fb","249e9ba4e055ef1f","aa9fe269a49c7336","1d9d3b5096e8651a","923a15c2f4588b81","0bb75408d0707493","f5ca0c6728114099","d798794bd9058392","217a7c3bc32e04f0","c3f901fc6d870d9e","44dac85759c02c0f","95966ed75cfe1575","f43d9778a137f95f","b2ce53a183b0000d","15586f8ae9d15dcc","20757c2a10a75f0f","492a5cbcaab8c472","1e433afac3f4fc27","89e288d7485cff0e","854897171d91a4ff","a3148f0bc701f54d","88add2c09da7a185","e50641240da3ae55","7e4315f5207f7ff6","cb2eb40b1a8f36a8","8409076566149853","bd8f9a4bbbd2b77b","c64ebad6d18ab947","6f000e582f46ec0c","ea51ab0638869a83","efd8433e512b9ac8","8100d20b7683c340","ee27c895b14f3174","c14b291d1ae6e622","34eca6acaaa9f366","88b75f3f86d98885","8782281e1bf6d9a9","633de506ffa850e3","ff691f0c8b977591","ec47b96576034ab2","e43e23555ee04f21","2b0b87a2fce14784","f4026777b45eb36f","aac4996b6362798f","3e2d9f6c5b7036e3","b4b2d88e55cca778","a0cb67ffe8219463","89a21be6c4f86d2f","b2adeb1888090932","2dc92dc6db24b7c5","ba9356e46e297b45","ba85abc9634be592","2b69a435217f6c01","af032c9735df3f41","98731fef12fb33fe","75eba9ae1617d5eb","7ed5327a998544e4","2cf90d960fe272cc","d3c457225128651e","cb8542c1e0fb1870","db47f4bb47e17ac8","e801f52cd1ec8a4c","4361faca657ab68f","8752568d10402b83","9572deb9218a4076","c5ccbfacd813c9fa","d668fc3eb554da3d","94722045748ee9cc","88074e380d264db2","ca0a13769e5cff3b","7245bd19fdb3800a","038b211e73247b6e","46c0c30e303592e6","1e34fa00cf719d1b","015d20a20afab1e1","0d3bdba338f6c698","58464c60ea124dd8","5e4c164c70559d4f","179ceb27a5525928","4e43b7adca8b3559","9cc8b7f68d517534","9e3564c836c0f4fa","6d14e76337cf183c","4ed0cbf6d31a6076","e7d7f7c2e76669ac","547ee2a1606f46a8","354916830bd98068","bd441a26adb77c12","54581506241c850a","a4fdf101b74878a4","9686c1eeaaf376de","a982558d31ef609d","9d103c450bff6161","05ebccde9ab3442d","14f73cc33f1d13d2","85c1ff9817536e77","5b2304149f4bbaeb","77b489e07b7f23c0","3651fa3cf8f32abb","ab38213d618ea83a","97c6e893d96d4a9d","98b53a0cf125f208","ae90f2d8f0bf24f6","86bd7ed228aecb7f","ecc02cec43ad98d0","0e9d030eaff4acbe","e7d1c81be2a127aa","7ae520b7daec7742","46a22c6b5d316e45","00e48250c6d3034e","d0d727031d5b6cbd","08d4b0675302a0ae","c9398be4e4d197d0","4d094956c6cb5143","6779ebd202d16c38","5c7348db20c68d28","63b7ed81cf36a5b0","363a8455742c1aa7","f8109956706a9d17","4fafd741574dde6e","12c788a7e0f2241f","d4757cb484ec4196","1b531520a917f959","a41e97931dee5835","825dde4fade0827c","3407f81872f4124d","b716e02f7d4b3187","f4fdd86857d8200d","0f2bd415e7cec223","90481fb629deb183","19b343b0496102a4","bb9eb8551f906276","f2b3b1d9cb43210b","c7493f424ee084fa","ed3d9187f6b6d6b9","f25898931e2d0961","915eaacccb32b74e","31cc6034813ff9f3","bc4d02e3b3adc096","4eb156722d9db125","eeb03db160e11589","dd3d00cd0ca432da","8036520fa98e056b","53140a1cdb0963af","359fdeee5972d288","d791c1e019350eab","862070d37fca1332","95c6f49084ed5b3c","fdcf950a682fcee7","bb4907a589eb9884","e4bc63865d596382","8398cbe718fe42cc","d3adbbd7713c67cb","32acd7d777eeddd3","f39b3564a30adbb8","b08465523f23c9f5","9a71d521d05f749b","61986cdee81922aa","64d5b76ebc9c71d6","9cb63bb97c552317","473ae6f1948dae59","ec0c371e70eb4ff5","540d2b50b62e0036","abdd9760fa021fc9","8be8d3fd1c1d55a6","e799af594baadc69","58ef7267a6c3acea","b868f3ad1dfe0125","0100d1ee966d99db","309888efd6369fcf","82905dde336d16b5","cd56a11d4146634c","220570015c136146","fcb01ec9e9bc2c10","96eb207c2ef310f7","74db110ac506dcec","63d2d4cfa4d7fc1f","abdb359a2833a6f7","c5fc1be50d1cef23","6e000857da94eae2","ebbefea987330a4b","e8fa6869d94a4fbd","3b4cbf689fc44e04","d6ed5191e21f362b","0da1e2f853d414a6","25991535537a4b58","75995ce279e77e90","37c84193273a3655","d94eb5a3d4a82325","51b9a6e6ce02554b","3539381b81dedd84","563103b9c1bac0f5","869abf075db94c8e","8d8a95e95d7f806f","ff285c2f11e6420d","f4288c9062dcd26e","436df8e75ea0c686","4f13ed47e7e0bd93","8f324786a9f92d23","975fa4522c813e23","d8125fbae07c8e8d","934211a8dffb1e80","0c7bf4232f0c136d","8f87a1dee4a81151","29b4ec0ca8330db9","8f34cea770b644ee","fc382f69a6e1385c","0e08840a55acc90f","b8743cff9dc008d2","25ab67ef971c3e03","b1ff4248bc0bef2a","7eb6f5b86c63fe31","35e7ff039dc5be65","322d645e880eac85","a1eb28ceed9197d7","cfb54e04c801430a","2e988a8420858016","5caf1986059c95e0","696c18057c8fdec8","fbf05463ce72c25e","57c289f9502b6ce1","4dddb04fcc1b6ad6","454fb883a1534f42","5ac61767d6597dc0","1134a01d9dd8cf28","8ffa9e2d51e951b0","1dc42aff5c6b54e2","aab4238441a7e72e","f6d41280a8954f5c","3782f74437f45106","baae7dd56a55cd2c","af0597a4ab8d8ac7","91be3bfcf0acc2df","7f160bb0f8516b0a","4dbbf1a15003b9a3","237c7b07e204c313","0c88e510d79bb64d","e5f98799b0fa6761","ec9ddc8d94f4097b","e4659a1892c7b767","06d08280fe6af49e","b495cf3fd6aa1090","9b533a3b0909f71e","1faa8712379ce516","2be33be24c5f429d","e0d3a436305541cd","6f9a13e0006089f2","0d1bd91844c8a393","486e7aa1d4cbbf4a","ca870fc76d0ad7c6","08d310ebc9603f9a","58d9e4a98379223a","f6927e12e2d55219","9368fa88fddd8e1b","91494a3726f1a420","53e40f91597348d6","99bf8d297697b689","f32281a5179867f7","36c3798571575e47","f44d553c65df50cc","698e8c7efb262273","3be69e87165e59d1","3f634d85dd8d6638","89cf1f240e3b0da4","238dc05c0e97e6cb","b7d2a41cbd85c1c7","b5b5bbc5c3d35d67","0481d372bedc9476","7db5f1cc13417107","bbde085ec29988de","721a442f061a344b","ab658e0c40dce219","30c549b7ad8e5ab8","4321a87ecd88c3ba","eb3113f5941ef8a5","7cb0b821f480f920","dbf322352417012f","47569a08b6fdac66","4ec06baf632cb735","6a788202de1990fa","90e3cd115cd9a382","533f5f1b64cd8a1b","02f0e122dcf0e4ec","48657267f04b17c2","7d178348375d109d","20f16e59d8d4afb2","3e2083dff7c6f6f7","b275124413bb3716","e38669977db6ee8d","89d408a82c674804","c12703b483f8f14a","affc4c0720f5d557","de8449cfe9e3648e","2da83076b60a70b4","1ac581459a63d8f7","d5b3201fd5eda6a4","70b1091a9527f570","9555413ea99e360c","67c905cbc7ba3442","278923106d5f80bc","c6cf5e0227a727d7","3583fe09b45b9011","6c0f41e8b9faf210","62c3bd16071611cc","95a1021985a37833","ba37a8a413525ab9","cd28d2819566010b","4fa8bfad81f56bc6","2de5c0db898cc9ca","91fa6ece90c3b7ad","c9ce5b0503258baa","f749cf541cd784e9","0232a7c837578add","b4f5a302845beed6","71dfdede0f9766ea","ebba936a67353348","2e2c118309a0c1d1","dfa38f95372a91e4","8605cabaacb3c3e5","47ba95340bc21de8","fd4ba2faed74b0a4","155f4bdecfdef950","344170a985f40166","67ff987582831ac2","1f195e35b39784ca","0bddec66648662fd","7057496a7ecd92bd","285c9628f5c8a38a","42b82cf5538ce4b8","21022a5baf7b83f7","1452ef4159ac12cb","59887dd826f94f45","e2bc61e0d4903fad","d3ef8bd32ebdf728","85ed1aad612ea8be","0bd927a920282958","1ad0660501291653","3eaebb9fe76942d7","d65ded98d109af96","68ac39209ae14da5","919582d69020acf0","a186a54370369e76","8ba6ef67fecdfebf","446bd5bbc7990fc3","39217ccca3e0722e","60b859a558861605","99ff7795b81f06fe","0c26063b27cb5ac8","a558fc960b1a1c81","c845f9b2e83710c1","73e74a9a98b497ce","dfd1b48469c6e0b6","9236026d5374b74d","40ae0a3ccc004137","0e9ba9a60194369e","85abd9fd6b6f1d6e","43e442b4e2c21b18","c22da26ab0db6a81","72fc074dbafc2b35","04c486dcef4c8c04","4b901596dac0e766","6dbbc6e4124d9721","ac60ec14200fcc1d","168c04765c47acd4","561caeb4143969c9","cf63edb27971e43b","50c4a44040001023","aeb0022478ca0128","bd5694e57d338995","cedaa493ecd9e3af","b4dd24e652469864","c09cbf39f503645c","c84de04f881defe1","6671e677f25588f0","56d001ecf03d79f8","56fc774fadf781df","a024f9c6756df360","969eb24521bdf4d4","88ed08b786f44589","8bca37dcd0d9aece","6f6a68fa7084c4d3","c1cc9f564354857b","8992e548a0d5aa27","457d026766dccd09","763da3b87bf218fd","95df10c9d1eaca84","8120118b627eeff2","ec95c9337f7c5131","f7f85e423dabfb06","83ecc84480d61661","920509cb574b8ca3","b5aabfffa7665a34","372f573aa406015e","6e278f131c73cb18","5a83fce622eebcd2","c98cb24b1a543089","6a173142e6e13afa","a25bd743f958b533","535f349218cd6c11","7235bb579279f7c5","c66866425d137a35","50a26b3a1f2de064","b25b39de46200025","1add1d9a19f00eb8","57f4ddbb2df197d2","bdf3ed7d7fc69b2d","bdd554c31521851e","c415bcd869a4a90e","b79b4eb413e51878","c20c4123ac958645","6c25e43198bfdcbd","c248bd21709fe299","f88076b11a964b64","108bec2308cb0870","f17d2cada9defc83","f9abf8e5136a5bc3","4cba51e7576cd9b4","46b7ce6bf87cc31a","4b313c0ab8513a88","ffcaf08d2fe462b5","c97f6f412eef63f4","cc7261a09f49a0fa","5d4678ab05e7e631","479cb581f522884b","2b20ac42cd1997e0","b57fdab477d991f6","e15389e581e90ccf","ecbbb8d8cd437404","4c30dda69fe43497","8179b5f1a3db2471","5ceb25a9d0a114df","12ad9d46b6312142","bb8c612c4f479a5b","479d9860de5a0f1c","cb3b3effc3a2fbb7","d3701c11691c1e5f","d6e0a8da8586774e","17512b9b2fffcd8a","77503b55ce832b6f","ce5139686b73501d","0dc02550869f95e3","730d93c9753529e0","7644f6cbc9362d36","f376bb72568a7a27","909e9194fc490ddf","de7bfa909f4f94e0","a421dfcfb53c6187","301fcc6c5b5b9d84","97dd6c9f5b3f6cc1","f504a60b1a60f328","1adf37cfddca61b9","786465bd9c71be75","b6b2fc42aa325809","ae147c617f206fe8","830bf22baf7cb895","b9e161a4e8a84b05","bd5cb0127ae68816","13153ce6db36049e","429e4f98f1bce75a","e50c1ab585c4d029","116e6ffa692e699d","9e9d2ea8301c9334","9946dde83ce5258b","c5ef1dd316abb9b8","a9ef4bbd27385c3b","b101551bd6748a52","1612db7b2afd560c","7c9c40f0691eec1e","fa2acc209547a3fa","886eaba3440a4bcc","c7108e5754047e48","651cfb5ec3ff37db","a1af7201b5ddfe08","b0b730109f9471a1","a762617d12eb24c2","bbaebc24893d7233","849f3452fd068208","d8a2c2558b2bb2f7","b4807f37a709f908","157600751bb97e5d","3398351a63413635","ec3fe201efafaad6","066096f56da29825","8db02fcae14af715","dd869fba1a2c8ff5","c85b8379cdd667d7","032dc9f53fe0f072","e0226c7d2bacba1d","4624cb292f4588f9","993c8eb600c05aeb","3c35384b4abf70af","8183810f68f7f99b","6420ca2a768f4c63","07b9c81fedb3ee66","c109582bdf290b40","13a447ae50bfbf50","4cf04e277e93f084","ae67f97464656b06","a76e10d258e5e076","5fc18839333614bd","d6d48f37778fcfa1","5c0866002e46f3ff","00662fbc7d2f14be","f0ffdd8fccc3d16c","5a4276181d045517","2ac548680f9a11e4","bc94842b3a3acd31","6fdd998f958942cc","60547a0e9f11ac6b","488c776811911699","a13c76eb5eaa3fc8","8ec9fd89db089ef2","9b700b0f8a765b09","e864017e817ebcbc","844729784755968d","45849c6662da6be8","66de2961d717f206","5889d24d95c40d3f","ab6c373413db36b7","c255846fa14f7fdf","648f2f7a6e3eb444","d6c53ae59f62f48d","872316c986663118","103baec5af822898","2496a7c802ae724a","8a19e5bda9e46960","cc1cfec504767360","0a4c965adbb60f51","c54b614619b0dc92","49a8bd8659a490da","87ba7ae97a6dc584","4839fb0eda24a1ec","0d978bb7155c130e","ebe21b5027b4f46a","65bbb66c67966fe8","47e47db3670afd03","bc99880edc41a68e","6a526c38bb445179","a58138f27be45c46","3b2c6ad4cc4925c5","4be8b54a7b117427","1c533f6927e2e5e6","7c32d28c90e7246b","8882c5629e51e6f6","1a294883714c8f20","1ba11476e981e3d9","965d4ff747436fe0","5c29b542c0bc2eb7","8bf06e9af5f37a39","4417459e665fcff3","917b5c301af71165","fa6ad17d81546ddf","95ae6adc8888c677","6958a69973121e73","9d7b112ea308d2fc","f75f6b06c126d0b0","8463d48905a4d38c","9fe532e0ceda0bab","f1557efa63589479","2eaebf2704c366ae","e6f1412f72265907","57e9b433610f37aa","3002d7225c043826","289e2b4d602fa420","5d299ef180db5afb","2126bc95fe83588a","aae9177da08fabde","73608292444725cd","eefe449486028b87","ba1f47cc3f29b784","474f025a22010695","68efcbdd3e2ae31f","bb8702b682179307","ec1b38a00f9b6ea8","6d9eb8f014a136fb","bedcdae3bd45f326","8b4a153b838eece9","74cb5f1841472c03","5017022f908f04ab","96e53255f43eba9f","80f8682e82de90c0","5350a2008325c578","85f62eda3df87edb","bdb2f4682e72cfe0","dfda7ccf0081388e","f0dfe452786160af","3ba8d5905d2d2019","a5211c86f1a7d289","c2e4b1cf9a17ccf8","5c467fae3edba85a","85087e27696c1812","00afbdb405fd3d04","76cf69e9eaae0e6a","1c7a4c60856cec37","34180502c89e22f1","bb131f74fe1870bd","f1f0df244bf4ca14","67b5fcffc912f210","9f1f198c0613db4e","411f70f3ec44b7c6","aad6812fc28e1190","d6f34c938971e07b","ffc80ced26bbd413","46f4740179a81b64","d5fee68cbd75cbe6","176665f6ac2fa435","3b1628b64d6a00c3","3ea46a1f43a05272","70e1d0cac789ad99","f2b9cb1eebfd3e62","b107623a4f908d63","40157630d8aa8409","2490bf8616447363","66e5777f217d1382","70fc95026158f551","59ff8b06833ebaa2","a5ac61734e19e9e3","83de0d4e81e508ce","f25fb354f2db3a48","93d8eef745c48f81","f90b2e3f2e33e637","4e882d1f7bea5558","dfa5c386a03d26d8","a6cfad3d7e5d1a56","7eebf426bfd8f140","76cbe880369122b8","3b3afdc3a17f6710","91ef54c51e7ff48c","39271dad36e2d0d5","23ca2abb76e00b5a","0d846e2270e04bfc","1c59e88c12017188","c5b042db36065d61","56019c823b680de9","4f70a0bc3b575f37","5953e22fecf2cf4a","d77689b5a9f2cdd8","2be8c7871aeddcab","fb36969e1de41a36","ce7bad59e5582122","764e34305bc9fc0b","33af14fc095f20d4","4df7f209ff8b5503","fdbaf299080f5952","feca499649da67dc","c7f061eb3afef762","a8ec7455e2f09406","bf90ebda1e55dd95","c017582878a8795f","a59ed9c1b7a061bd","ca4fb2e2f0af7d9a","fdd6f92e77b73224","67395b9d6b18fa82","35012dc8f8690975","a2935e66d67be28f","eae7c55f8c3310f6","fa6e0883d01483e4","071510b1bfada2de","e6a56623a42baa95","d445acd1faedd332","bbd68e5028371685","c43f06facc626b5e","0226a6954be40b8c","290bc2037f8cfe9c","c6219a6be749845b","9817293196034d1b","e284e4fc90b1388f","40eb1e888c53f2d0","f9285d143d71cd54","0a9a7490e4ca95ca","c5666268459f863c","5ba299214967f813","897e5b2b2b9488cd","575546e6b6e21656","04346872031bf43f","0247eaa46b36c0ff","b3aee5125877a79b","ed45f1a178c1216c","0047df020a806ceb","c5d7fef832090236","12f7912bdf7cc95b","3259611458af4635","0b9bcabd5644043c","03bff92460b396b8","8e1384adef852a0d","e3d08e893d903c7c","2085051fd083c230","ddc2c33daa586cc6","a730eadb655b91d8","5d5d5e22485d1c5e","13bc45192660b3e3","b60aca5b0ed5484e"]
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
 if(document.hidden){clearTimeout(previewTimer);for(const job of jobs.values())if(job.low)job.ctrl.abort();trimTimer=setTimeout(drop,light18()?0:60000)}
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
  const limit=pressure36||light18()?1:innerWidth<=850?3:5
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
  if(pressure36||navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||""))return
  const nearby=[list[index+1],list[index-1]].filter(Boolean)
  const choices=[...new Set([...(prefs.recent||[]).filter(t=>nearby.includes(t)),...nearby])]
  for(const id of choices){
    if(!(id in rows)||id===k||edition16(id).local||!navigator.onLine)continue
    const path=scene37(rows[id])
    if(pool.has(path))continue
    take(path,true).catch(()=>{});break
  }
 },1300)
}

// Coordinates in the original portrait. Match the same cover transform as the plate.
const moonPoints38={"43":[486,637,385.5,119.0,17.5],"50":[494,637,450.0,119.0,17.0],"273":[486,603,422.5,72.0,17.5],"276":[300,403,227.0,68.5,8.5],"277":[299,403,239.0,61.0,8.0],"278":[300,403,241.0,67.5,8.5],"279":[299,403,229.0,59.0,8.0],"280":[300,404,240.0,46.5,8.5],"281":[299,404,239.0,46.5,8.0],"282":[300,404,241.5,45.5,8.5],"283":[299,404,230.0,47.0,8.0],"284":[300,405,240.5,43.0,8.0],"285":[299,405,232.0,41.5,8.5],"286":[300,405,244.5,42.0,8.0],"287":[299,405,240.5,42.0,8.0],"300":[300,404,248.0,52.0,12.0],"301":[575,603,466.5,72.0,17.5],"302":[299,404,249.0,54.5,12.0],"303":[300,404,253.0,55.0,12.0],"304":[300,403,249.5,50.0,11.5],"305":[299,403,251.5,51.0,11.5],"306":[299,403,251.0,51.0,11.0],"307":[300,403,251.0,51.0,11.0],"308":[300,405,247.5,52.5,10.5],"309":[299,405,250.0,53.5,11.0],"310":[299,405,250.0,54.0,11.0],"311":[300,405,251.0,53.5,11.0],"201":[760,1064,659,171,14]}
function lunar38(i,dim){
 const point=moonPoints38[i]
 if(!point)return null
 const [w,h,x,y,r]=point
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 '+w+' '+h)
 svg.setAttribute('preserveAspectRatio',i===43||i===50?'xMidYMax slice':'xMidYMid slice')
 svg.style.cssText='display:block!important;visibility:visible!important;position:absolute!important;z-index:2!important;inset:0!important;width:100%;height:100%;pointer-events:none;filter:none!important'
 const shade=i===201?'#485d9e':'#112448'
 const phase=((Date.now()/86400000-10962.76)/29.53059%1+1)%1
 const c=Math.cos(2*Math.PI*phase),side=phase<.5?1:0
 const arc='M0 -1 A1 1 0 0 '+side+' 0 1 A'+Math.max(.001,Math.abs(c))+' 1 0 0 '+(c>0?1-side:side)+' 0 -1'
 svg.innerHTML='<g transform="translate('+x+' '+y+') scale('+r+')"><circle r="1.05" fill="'+shade+'" opacity=".95"/><path d="'+arc+'" fill="#ffe8b4" opacity="'+(dim?.19:.93)+'"/></g>'
 return svg
}
let light34=2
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
  for(const job of jobs.values())if(job.low&&!job.ctrl.signal.aborted&&job!==jobs.get(scene37(i)))job.ctrl.abort()
  clearTimeout(previewTimer)
  selected=k
 }
 if(active()!==k)return
 const box=document.querySelector(selector)
 if(box&&special){table.delete(box);box.querySelectorAll('.art34,.under34').forEach(n=>n.remove());return}
 if(box)key+='|'+Math.floor(m/30)+'|'+Math.floor((Date.now()+28800000)/86400000)+'|'+box.clientWidth+'|'+box.clientHeight
 if(!box||box.offsetWidth<1||box.querySelector('.art34')?.dataset.frame===key&&table.get(box)===key)return
 table.set(box,key)
 if(box.querySelector('.art34')?.dataset.id!==k)box.querySelectorAll('.art34,.under34').forEach(n=>n.remove())
 const {rain,fog,cloud,grey,wind,cold,storm,isNight,phase}=weather34(sky,rise,set,m)
 light34=phase
 const im=plate(i),newArt=document.createElement('div')
 newArt.className='art34';newArt.setAttribute('aria-hidden','true');newArt.dataset.frame=key;newArt.dataset.wx=sky;newArt.dataset.id=k
 const light=['white','paper'].includes(document.documentElement.dataset.theme||localStorage.getItem('huatan.theme5')||theme)
 const path=im.dataset.path
 for(const [p,job] of jobs)if(p!==path){job.ctrl.abort();jobs.delete(p)}
 newArt.dataset.phase=isNight?'night':'day'
 newArt.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:hidden;z-index:1'
 const saturation=storm ? .29 : rain||fog ? .4 : grey ? .53 : cloud ? .68 : isNight ? (light ? .7 : .72) : light ? .9 : .8
 const brightness=isNight?(light?.96:.82):(light?1:.94)
 im.style.setProperty('filter','saturate('+saturation+') brightness('+brightness+')','important')
 newArt.append(im)
 const mist=document.createElement('div')
 mist.className='veil36'
 mist.style.cssText='position:absolute;inset:0;background:'+(fog?(isNight?'#a8c1cc42':'#e2eaef69'):storm?'#45577842':rain?'#60799129':grey?'#8d9eae21':phase===3?'#fb9b562a':phase===1?'#ffd89919':'transparent')
 if(rain)mist.innerHTML='<svg width="100%" height="100%" viewBox="0 0 460 300" preserveAspectRatio="none"><g stroke="#ebf5ff" opacity=".5"><path d="'+Array.from({length:storm?130:54},(_,j)=>'M'+j*93%460+' '+(j*j*17+j*53)%300+(storm?'l-6 14':'l-3 8')).join(' ')+'"/></g></svg>'
 // Static, continuous sky washes only. Leave landmarks and foreground untouched.
 
 const tint=rain||fog||grey?'#879bab16':isNight?(m<rise||m>1320?'#0e1a3626':'#39477b12'):phase===1?'#ffc98926':phase===3?'#db91a526':m<660?'#77baf21a':m<840?'#fffbea13':'#f8cb9220'
 mist.style.zIndex='3';mist.style.backgroundImage='linear-gradient(165deg,'+tint+',transparent 46%)'
 if(isNight){
   const lunar=lunar38(i,grey||rain||fog)
   if(lunar)newArt.append(lunar)
 }
 newArt.append(mist)
 const stampRender=epoch
 const valid=()=>stampRender===epoch&&!blocked20&&!document.hidden&&active()===k&&box.isConnected&&table.get(box)===key
 const render=async()=>{
  try{
   if(!pool.has(path)&&!jobs.has(path)&&k!=='10007080')await new Promise(done=>setTimeout(done,45))
   if(!pool.has(path)&&moving175())await quiet175()
   if(!valid())return
   const ready=await take(path)
   if(!valid())return
   if(ready!==pool.get(path))throw Error('evicted')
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
   const layers=[newArt]
   if(old)old.replaceWith(...layers);else box.append(...layers)
   modern36.set(k,path)
   warm(k,active)
  }catch{
   if(!valid())return
   if(navigator.onLine&&!miss.has(path)&&!newArt.dataset.retried){
     newArt.dataset.retried='1'
     setTimeout(()=>{if(valid())render()},650)
     return
   }
   modern36.delete(k)
   table.delete(box)
   const base=box.querySelector('img.print12')
   if(base&&active()===k&&!blocked20&&base.src.includes('soft36')){base.removeAttribute('data-soft36');base.src=view12(k,k==='10007080'?homeWx12:latest.wx||'',innerWidth<=850)}
   box.querySelectorAll('.art34,.under34').forEach(n=>n.remove())
  }
 }
 render()
 })
}
})()

