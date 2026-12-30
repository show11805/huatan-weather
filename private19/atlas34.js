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
const hashes=["b169c04d673ab638","3b6811b2ca667b5b","8f6a2496d1fb1080","f912e874b9e65819","46dbd64f8f765964","1682f6180648a6b9","c7fbe8497af78896","79c8a298b155922d","208e50770fcd91e9","951a47fc9c938ac2","be43dbff8e2aa109","2ac90099a3b4ba89","a747c6168df4cb35","09aeb220b5200201","43b080aabe5a2a51","661d963bef7e6a59","750f9c6a37e7d2e7","8bfa624824c005c3","df6d5ad073f7bda5","b7de1dccf9b16d12","9d52f837c0887559","3237fa9be84e88c3","15bfab08735091da","afa49fb0d1b9ebab","724e871b730cc7cd","07b0f204cf9682ed","a30331cb73937384","00906a6277ebb4aa","6aac77762f4783d7","e0aea7589fff9005","5fc0125e204ff188","75d9512b8c543477","7e36198c56206da9","9f0e88c12e989db7","2b224283417f9f0a","80ee80c17b93bf66","770d676a5bd16f79","e97ea42d404b0cd6","fc45b4e2b22bf2c2","cfbf5a88e5a30746","af91eb5fe61db523","506252024e9bb86e","6539098f2bd60619","8aef30fb9690b519","2e288c3021b93c0c","fae1df9c4bd16c53","58b2dec369e5510c","f2628e201b0b14f2","63b6353139cd0dfb","b7552243c47fc8ef","e5473c87cd20dc55","de5e2fe9f7bfea44","3797939d1fe0d976","d5bf70e6d5ee935b","8bdaa5a5cd281e6e","09a7dab44f785235","c492ade9f7ec1ace","7c216429ab8ff8a6","5f66df62e8af9918","ad6b4caea80715d4","5dff67ebcaafda89","d63cf012e4f1b565","4df384fbb0feea37","9b7126e48a461c77","1a1f423e2fd1c677","70adbb9b89c00ec7","f5fc2acdf5f8ccd0","6f66d3f82bbd7b92","75ed771a517d04ad","8b155a9409bb8b21","a0f22fd16dd8a56e","a57e637c96090b75","e5fe83c9ca0ea742","25e6f7fb8b6fd9e2","3b6a49225713b5b1","c847eb53ca7ffad8","9cb9b6916c0bba33","e78268c531e370c8","ed81465f1715e2c6","5a1db814e16bbb19","81657593094f066f","9f5e41a3809533ed","89246b0457773d02","e47f3b1ddb643f84","52c6f29058029f23","a24b8e3eb31d4354","f45f6bfc1eff979a","526c86ff01020ad9","2c50cabf3441ed8d","6bf6835e4ecea327","dd72fcfd0d092d5e","1d370a0a50553478","4a2117df0d2db8a2","7a1eddf6a1ac30da","1e3208613d9329a8","92b84bdc1aa18ea6","0bf86545af8cb4df","e347c9edcbcacafa","6bbd6edc5adacf34","52cd2677890a068f","dc119815cd081c73","9d8892ea65a070b7","b27d468f5e17e1bf","f5b4623fa4a2489a","05fe2b5c0778f283","c9afacba8e071c47","eb04a08aad40e966","6a355ddc9e2a0cea","450c4583fad48bab","e6a72f9720d9e0df","1c0c9f67edcdf2b8","f7b3398ed9159f21","59d7d7910e7e76a7","fbaeb04526df9f57","cb6d73d55b629735","ac94417d7febe42f","1c9b08f2c75416f9","874b55d37e10ea62","56f53dd3d5304411","c94a85a63d2d4da8","93608954c5e9cb89","9405c957257d2180","18da3f2b4b2f0962","4b72247755581f75","d990c27033a143d2","b053ac6c4aa2cd13","a180500c58bc1173","babaab2ab8b5dfa5","361783f35e4ae40a","ba524f2afeb11cdb","88a5fe13961af596","413bb4fe97078816","75b963bf403776e3","6095f319aebd2184","7692e66d38fc44e2","e47757196ace9615","9728783f63fbaba6","d91424dbd56e1277","af3ad4efc7d177a6","4d34a43feb9531e9","6f4a4fe4e00d6ef8","bdd6aeb11f43204c","0b08de5c3744366f","7699a3f7cb618af3","0296b9075c0867d3","6e9a0f7f63a5e63c","15c58430c0d5b8ec","569a92de2b9661a4","00447d19223b3516","0239bc176ec92311","d7606713d4949e37","46be4464c0e705cd","4d07e8f78577cb1f","625cc1c8b582d701","42679ae96ed37b83","64239e41b1734d19","91d584b251602692","26efdf37e34f9e90","0dece980511af07a","cc67e814d8836980","a0701fd1b2c66c0c","5cdf76ae02d8afe0","ee0a65f4deb10f3e","ff6f309f59d54536","7de6eea50c11fb98","825c31d6daed3c94","f3dc3b8ec9cd6ee0","a5093aa4cd313470","d2f02f35f3f7657d","b31296e2a1860580","3d7939b393c094fd","3ce4fe2c0127fd6b","2c997d5c6ad2173b","80bc45fd16db3b5b","c9ca4304f283c01b","4a4a155d361a161b","61c4382b1933e2bf","58020ad0cf80e47b","39c50da99adde01b","87bfcad7373e95b8","e5a8a6b1c1a89c07","f0e8624535faaf49","98e35c30b84de4e0","c7a11d00460adbd5","c91189596a755cc6","1914e9465c9a8716","a738c07052da54be","d08c9a9c98178a85","2978610c4bff3523","ef3ad4f2eab63b85","90419047f879f740","6f863926a2a6f03a","6d9ae127681b5dec","14de7f1c822b8d2b","14bb64210b4bf3cc","7d9103eb141a5bff","43a8d0c12f7a6695","09f77ff7bb325030","c7b332d229d6a9e6","f61921f75b18dc36","213ec73ac9a9ce29","9667505049be61e1","e7e5bc7eeaee2fdc","252dccf0747ca408","71c2cc0a466e9ab2","596732411ecf85cd","c2727ad859fd3d8d","c5839755aa40d5af","32fa9fae481eb56a","70e4ed24445613a1","25503cd799b12ea3","9e1a2136ca16dff6","eb6aa3825cf0cc97","74713ca3b76acd05","c018d29c5ba40a26","19035a81f5819977","3c3a3bb39c39963d","dddbab2b949da8d6","800b19dfcba5e370","f3c0c6c62ce8da01","c32e0ca2d068086d","570e7f21c4cee901","39f0d4ae4e3028ee","a98428660764ed36","2b762c93f3a05a33","69badce0aa3bb31a","ff595677cd5c4b91","5dc3f8673af0ddf8","cf0a37320bb7749e","12db3a001294c9b9","6f9b08e83fb77ec9","1186a29a757a0e92","5112e5e4ca5555ee","f98207436ad11d86","0e661191edf74b80","7ec6f7376b874de4","41c60402a08772d8","38365a2935a2b53e","0a06318c166de5d2","ff18af6725bb4d26","29382be6b91ec1e8","75353268ab13a7d5","ee23069c77f0c729","fe7d502f4f8adf05","b90d5bfe729d7056","20d87a568586d007","7c9b9eb07848d7c1","bf3def581d6c9e0d","3d1056ba5ff869d2","e19d7dc3710993e8","8c4d9ccbbd6987c0","b354d449fe4f0d27","f914ddbc399cd35a","cee3db060046cc21","94ab1574eeeedf1c","cecb3dfdf3a8ac77","ae323eccd50ee1c5","7c7b82cdc72528e3","9c29e064eb6e68f4","dc0e86dadd107822","aa100fff01df05c3","0dbcf7aab6396d71","74243d90575650de","81a8df91806ec8d8","51b2dc20470516fd","fa8c233667d4a5cb","8f1ff8924c310124","847fcd7abcadd373","08af7fb146a952ce","43969d8ae7f5a23c","da2697a906776dc0","2b93d15a12dff1d4","6404555c0bb7c410","e0a83581c2880a47","4ed047602834ead4","6fc990b614e4dbe4","4b17e4cf82481047","3a09277205ef3a9b","514e47adeb6f7837","a0e541144a698517","af34e67c720c65f6","47178a17b4055ef8","1b25a133ba487d0b","12dd27c40a552ddd","438fd2a7f651d9c4","f99d283a92ea0c03","d33b6fc6f1d331f5","fa00269e16c023ed","a8b2385f880b40b9","dc28f173fde9bd56","b9d677531da232bd","afcc082da34e4ee4","0d3e9c8d64d0179e","2229ab4db1927336","c7c08aa048aec73a","d7fbce9cb1915acd","1ea891fd3151e7e1","6c77ba21d30c0a3e","c8e41356bdea7569","94c91fe8157eeacd","cdfefcfaeff334c6","39b1a23a46c2912f","68a3e0d91e8d10f0","fef798090bd23044","2a6aa9429a2c0059","be3b3b073d3c58df","2f25a814fdf0dc93","2a750a2f10bfef5c","37d58b28a4d690ee","25810588623fa1a2","16f83f6822642d00","b99af44fbd20ddf6","57a6c7d609b486e5","9bcdb3371e4aaceb","f807795fd7ab2daf","a6313970249968f9","708b0ccb370760ce","eff1589739084b83","3523548aac1b7e5e","e800861c8d8aeea6","dbd23abe63087daf","0aa3cce8efe269a5","8fce6e27f98de78f","f394228032bc4e04","f3446b646720fed4","74c19c52595d3357","3ca994ab6995a837","559aaadfcc7d8092","55876a724d1f834f","48d59781c129dfe0","5b5f75aa4d53d0d3","091a61b868b12217","31c85f685a2bce0d","8fc4ef325f20ea41","ffc53f1d68319b64","163924540ae9fde8","a47b382a34427807","8c24f04857a61ace","eb556e4230df7dd8","623a80ea2b8b7c18","03b6653d2dde6ec5","6406d95f6d183821","ba0f6d9fc493305e","aa9cc1374e2883be","6e187f7685c68f21","5034e48566a6a6ba","6685cfea96ff5a37","65f75eecb43c9e54","4a61ce545bfc2f6e","f366162cea162724","778227584a3bdbbd","e4930317350357fb","472ee1e1f28438a2","9e5bfa099bddc50e","27875f6b90bd61c8","635a8cee79e9e7e4","ba429de84ca4d43b","593f243ed8abb18a","a8cba9ddc714d876","5ac2f408d499465a","9c5418fc30c0030f","6c04e1c3815fa38a","2f0464962075c0d8","4cd3bb1e856456e4","e4acacfeb8ccb414","595b728c84b36f89","7a178bc97ef40f97","f88c5d1dcfe6fb2b","953a259726198e29","f44ddab39bb55869","e6c35fdeedba119c","1ebe12e7b154263f","8d4623dbe0b19c61","66f81eb765cbd16b","98b8490bbcdfdf3b","b2fcc87506adf39b","b594cc7ebbc57a73","84bd1ba0321a90c4","6501ee6ffe206b29","3d0e4a2448c887ed","70ff2f9f70b7b404","0dd9f65222ac078f","117e8316cdda4f9c","d7b0137971871f8d","ab720fa1aeb12cdc","a07e60275d204c16","62f8e2a218679abd","1024920ae2e9e268","d549dbb4a9c2cb2f","f7cc501396fe14b3","218d3d101fb97fdd","5e821e4b7802ec29","ee117f600dfd5a72","3e78c0f4215171d2","b56a691f32b7b553","4a63ccedef21a8ed","3698345f1bd4fa33","fe04bac25f3dbc0e","7099e99127218517","96d114774f9c3030","890ebb70036b52d1","19a4c9aa1d266d7b","c501595e98a17376","4155dee480630f7e","0d6e4df1b22867fc","704707ec30d465a6","e21e32722714b1ca","9d02a236b09bfbeb","9a017d34f9b11f3d","9559058e0a85c6c7","e9cdf27427d7e884","70a7f59729f3a3e0","05b26fafcaa85182","5042c00124826e93","30ddb6279b7de024","f2189cc28863cd80","39cbaeaa1d3dc9af","5d2df47152c93bd8","d1854ea5bb58079d","4423790d4ed11c57","4898a16d8322b45e","a9bf61db918a52b3","bb1b14c3168b5440","dc4aac7a7beb0cce","95de2af54ca98f6f","3a1b5171aa948960","6b109f3c310f1ac8","b34ebe3fbfe1e390","22f02775ee46907b","e5758e20f0b3c332","b7e80f8e3613477c","0955d708c5fd52d9","2056cadcc257714b","d793c0d528ff3c9a","6c9e3696614ce432","4a39332638724f80","2bd67dfbfc6cd888","0cb6a412e443850d","9203c07fa79c43a8","1144e76d89d2cb51","fac4c963da084e0c","814e14e9bc063d50","eb25fb785490b95f","82d638ce84c8febf","03b0c738d4854a23","4faa679cbbe0ba67","4eeaba5b6f068141","aa47fb53982be389","c71bf0474bd9493c","78a0da93553052b1","d8cedb25bae8383a","f13ee36b47d60775","56a2868c7685fce4","1d271e9a101c879e","f1e3af9651d1fe71","de4f061d2a6fc221","698b9b7fd921718e","b81d2aa068290802","a1d4df20c5560ab1","e99e1bb8f3a4d9ec","43b275b41ea32bf7","269b1c38ee585cd1","601399ff1f6564a7","f354448b599c1f4c","5f460d1e377e3e7a","28450ba1221a17f7","f5d3bdbd078a4c11","8e24606856a49c66","ff41d12ff9410ddb","5bb91f59c0967581","a069aff943aef770","85755c1bb4154e0e","d183cf216e6fd600","5be0af627ef2241f","96f9f51539e334e6","394bcba69bcf20b2","3014dfb4866c2e13","5eaaef82ca3d9758","defc6e4925dec72e","b0e499c410b757ea","7023cea000dbdff7","fb0ab66ac1841f8f","8725a433127f25bd","ae05b7bef131896b","771858c30c7d6e37","ca1a977d349bb0a9","78feacb4eb8a4bb1","98e8353bea3de2b2","77ee3fdfaee9df18","867ed0e643bc2ae1","78363c050601496c","53b32e9f2b96505f","1f302a80cb0ac060","ee40b2612e2e1c9f","9b9eac214807a774","db03adcd00abe50a","4ff8ca26d320ff48","d081d1673d1eb994","243b034adcb4122a","af4c159d03869870","d58c47b950f9b7d4","5108a6e5802d2968","292f7907c187b694","76249bd9ec30bfd9","3757473459537219","2ae1f2bcbab359d9","138f8458f471345a","02d6aa88f2300abc","8d9f679a08c8215a","64982db727d753fd","dc88f9afb0c5bc55","7554aaeb90eff896","a86812512f83fca1","c9c5d6328e7d71dd","84cff9443b38ae22","0e5b7ac3d4474e51","b63a43fc8b207ff2","576c71477a0495a7","3bc3cf0fd4e46041","3a105cc717349426","a54dd18938960005","b6c02a38d193ff09","82ef5e29a6e1c9fb","53d71e50745f7876","8f590b6208819949","f73c112a2b3afa71","dea6227507f66c67","55596a7004717992","9c286c63f2f57968","735ef332b2435b58","d761868c05bbdf57","2e8cd0cb9cec1809","546afb560c8d346f","bb3588b1f59dd3f6","efd78870eb02e103","f409f38906f5d03e","b241c19f622dcb43","64ebeaa8386eea84","42130fc64061d31e","de972bcbb59c543f","eb4923359fa6bd0a","5e946abc68514cec","87a5a6ac2a2da857","9cc80ce3235c5497","cf153e8cceb1e817","75e7ac30f8c52fbb","f0c5e89248eb3c9c","168f83dbd22c2eeb","f84633592d58a094","1f5a0ba28452b6cc","a5fb872384bf51ce","f061f7178494b54d","c4444213eba166f4","641197f21180ca04","b3cbdf9efa38405b","0a75216a1d8e73bc","6731da32d5daaf1a","1aff054de6c908ba","8fe712ce905bdb11","ecfd8fbf5703eccb","7a4c01d671ea9569","6284d58d0570833c","d7e006c7fc3604bf","a338b8325c65d553","236c6530ba5324e8","81345a34b5a5140d","7494ef22e2509443","c2a8ac21cf4f3e1c","1442a196238c09e1","14d5a2c523796ade","10887c84cb68c747","9c3376341b4edbd9","b6d2f5f39c1284e7","779428610586a83b","a6a86790ab4d3a44","99878fd9f294ac53","f22cf5d5de4440c7","309b905c0ef348e4","68d2741dea91c0c0","7440a652200d209e","34cc30c2c5c59b08","80ec9cf45c167c02","e747b6f685d6dbe5","7c16f8345838bb20","d7e94c80b47dbba8","2052696450526ec9","f39e3de17318ac47","f726fa4dfc26897d","29e0dc8368e03436","522f286bbbe8283f","8080236f8dd4a41a","1515d17b37be3be0","273119cc469664a2","b18abcf060a587e1","fd37ceacd3992bf5","5d28df807b01192c","d7e5a674ca0db16e","a1a677eb39715c1f","96a1ce90404562f6","901471af6659044e","d858be8e9f2250e0","d8151b8b94d13c31","42d4cd25ff0d6047","91f6adb3462d9e36","957d299fb3c40742","7f20d61d3c9695ce","595093a889073de6","a1de321b2af3cf05","4d1630e4a093ed99","4b43e334ed839f27","18a4528c69e06ebe","656347d53de94bbf","0cb8b78229d70683","13f65d5fdf893ece","a8d9890e3c23e673","e36bcbf5d60cedeb","e4e002b214b8b815","705b2faad241f17c","0ba89117738a353f","58f171c9b60f20ea","0fccf3ab48fdacf3","8dd029f70f04b75e","5bcec43e1b463f3c","0b6804855f10cdb4","5b7ad47938aa66c2","e01950333db3eae1","0daec5a80dd0991f","248a490c07e4c381","ad4a355f937e50dd","77e813f1a707c754","ebcc1c0177f2033b","fc0e5fdb5df3d819","14904f6f9dad22e0","cb13c87bbbbe0c43","bc42a0728869465a","d526c0e8bb4dd422","9a83fd7e2b4cebee","f0a6158108e9295b","73caf297abb39b5a","316f3592dc8dfc8e","baf2b947231108dd","64b76f1c01eac43c","f4e18e05543f1756","dd69be6bf919ae03","7937219232be752e","9b369a5f7cc5b455","52f59e71633bf71c","497c92f38ad74b26","c021eec757a2f476","9afb9639682df7be","3e6cf5c6f18500bd","9f2b1743aeb70340","9c81e64136d0e75d","9fc4a79f75dbd582","1b294e6f21ba7ff0","e24ebe905cc218b1","8a8affc1b07c0563","696a0e0e1e49f005","581218470dc783a3","25c1996680013038","c6f9849fd714a807","0dc328b36cde40ee","6465272376e6d78a","ac7ef130dd8c969d","83cd3050e092c5cf","6c47dbdc48e34274","7dba323a513ad9f9","7714fcb27bf41438","299db1c9d5a79132","d49ab9e482990bd0","f8694e3712c51b85","7ac92db8f2b056d8","562f2bfbee9efda2","66755b0ed4e29e1c","73b9c77bebeb5e50","5b4d3511bbdffcc0","52a4cfa45eb9dabf","9a55292b203a3343","6735b9a3abc246c5","27acccc2d6f4390e","ee19a6045970fdb2","1b3961fa1316d987","38e6a12827ae8f6d","1490cb447e80e66c","2746ad77f3991f92","a74696b648752564","895ea1ef5d4488a6","a5cf981cf05f10c3","5c92416e7f4c1c07","82456f0361850f6f","99f46718e6f6a2de","87c8b62c3cec0842","dc325ee7bd08d624","f5f1a910660cc711","8f9e7b497710b270","b167500832b20785","d98c7e0bbce229c3","ccba44ca543d11d3","2ce4788c211e67e7","0f29915d421c935d","d3a454da6b320061","ff56c4e4a9bbd35d","ece8d8dd4b0da05a","144237dd9bd0789c","63dabfa507bf9a54","3f554de9de5ec977","b8bd14382bfd42b8","0d968b6328277ed3","e63e270f1700619b","7002829ee1719d6d","90ae248b9a4e9441","1a180eb1c8c54352","bc6b874740b2b984","08118793d13a4614","0ec68224928d5caa","ed623f8975f64bff","bf8d2e77c8df9b73","ae9ac30496574c33","146d3a9f5326cb83","535f5453f8037614","a120ffcfde53dfac","d64aa8a90c829092","29c28b8d566bdf7c","8988b7951b25dcad","b1fdb804f9953356","34425850c4b9d23f","fb5b8423741c3245","1a80522e6d414ceb","772a50a3836bd6f6","95fb4d10cc23638a","1a741e02898fc4bc","8e8068946abb69e7","a91b0a2c0e89ff28","f490d8a52e37722b","39d5975d3d622295","f681f33f85ae2dab"]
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
    const path=scene37(rows[id])
    if(pool.has(path))continue
    take(path,true).catch(()=>{});break
  }
 },1300)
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
 light34=phase
 const im=plate(i),newArt=document.createElement('div')
 newArt.className='art34';newArt.setAttribute('aria-hidden','true');newArt.dataset.frame=key;newArt.dataset.wx=sky;newArt.dataset.id=k
 const light=['white','paper'].includes(document.documentElement.dataset.theme||localStorage.getItem('huatan.theme5')||theme)
 const path=im.dataset.path
 for(const [p,job] of jobs)if(p!==path){job.ctrl.abort();jobs.delete(p)}
 newArt.dataset.phase=isNight?'night':'day'
 newArt.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:hidden;z-index:1'
 const saturation=storm ? .29 : rain||fog ? .4 : grey ? .53 : cloud ? .68 : isNight ? (light ? .7 : .72) : light ? .9 : .8
 const brightness=isNight?(light?.94:.73):(light?1:.91)
 im.style.setProperty('filter','saturate('+saturation+') brightness('+brightness+')','important')
 newArt.append(im)
 const mist=document.createElement('div')
 mist.className='veil36'
 mist.style.cssText='position:absolute;inset:0;background:'+(fog?(isNight?'#a8c1cc42':'#e2eaef69'):storm?'#45577842':rain?'#60799129':grey?'#8d9eae21':phase===3?'#fb9b562a':phase===1?'#ffd89919':'transparent')
 if(rain)mist.innerHTML='<svg width="100%" height="100%" viewBox="0 0 460 300" preserveAspectRatio="none"><g stroke="#ebf5ff" opacity=".5"><path d="'+Array.from({length:storm?130:54},(_,j)=>'M'+j*93%460+' '+(j*j*17+j*53)%300+(storm?'l-6 14':'l-3 8')).join(' ')+'"/></g></svg>'
 newArt.append(mist)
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
   const layers=[newArt]
   if(old)old.replaceWith(...layers);else box.append(...layers)
   modern36.set(k,path)
   warm(k,active)
  }catch{
   if(!valid())return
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

