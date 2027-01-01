(()=>{
const towns=Array(368).fill({title:''});const rows={"10002010": 0, "10002020": 1, "10002030": 2, "10002040": 3, "10002050": 4, "10002060": 5, "10002070": 6, "10002080": 7, "10002090": 8, "10002100": 9, "10002110": 10, "10002120": 11, "10004010": 12, "10004020": 13, "10004030": 14, "10004040": 15, "10004050": 16, "10004060": 17, "10004070": 18, "10004080": 19, "10004090": 20, "10004100": 21, "10004110": 22, "10004120": 23, "10004130": 24, "10005010": 25, "10005020": 26, "10005030": 27, "10005040": 28, "10005050": 29, "10005060": 30, "10005070": 31, "10005080": 32, "10005090": 33, "10005100": 34, "10005110": 35, "10005120": 36, "10005130": 37, "10005140": 38, "10005150": 39, "10005160": 40, "10005170": 41, "10005180": 42, "10007010": 43, "10007020": 44, "10007030": 45, "10007040": 46, "10007050": 47, "10007060": 48, "10007070": 49, "10007080": 50, "10007090": 51, "10007100": 52, "10007110": 53, "10007120": 54, "10007130": 55, "10007140": 56, "10007150": 57, "10007160": 58, "10007170": 59, "10007180": 60, "10007190": 61, "10007200": 62, "10007210": 63, "10007220": 64, "10007230": 65, "10007240": 66, "10007250": 67, "10007260": 68, "10008010": 69, "10008020": 70, "10008030": 71, "10008040": 72, "10008050": 73, "10008060": 74, "10008070": 75, "10008080": 76, "10008090": 77, "10008100": 78, "10008110": 79, "10008120": 80, "10008130": 81, "10009010": 82, "10009020": 83, "10009030": 84, "10009040": 85, "10009050": 86, "10009060": 87, "10009070": 88, "10009080": 89, "10009090": 90, "10009100": 91, "10009110": 92, "10009120": 93, "10009130": 94, "10009140": 95, "10009150": 96, "10009160": 97, "10009170": 98, "10009180": 99, "10009190": 100, "10009200": 101, "10010010": 102, "10010020": 103, "10010030": 104, "10010040": 105, "10010050": 106, "10010060": 107, "10010070": 108, "10010080": 109, "10010090": 110, "10010100": 111, "10010110": 112, "10010120": 113, "10010130": 114, "10010140": 115, "10010150": 116, "10010160": 117, "10010170": 118, "10010180": 119, "10013010": 120, "10013020": 121, "10013030": 122, "10013040": 123, "10013050": 124, "10013060": 125, "10013070": 126, "10013080": 127, "10013090": 128, "10013100": 129, "10013110": 130, "10013120": 131, "10013130": 132, "10013140": 133, "10013150": 134, "10013160": 135, "10013170": 136, "10013180": 137, "10013190": 138, "10013200": 139, "10013210": 140, "10013220": 141, "10013230": 142, "10013240": 143, "10013250": 144, "10013260": 145, "10013270": 146, "10013280": 147, "10013290": 148, "10013300": 149, "10013310": 150, "10013320": 151, "10013330": 152, "10014010": 153, "10014020": 154, "10014030": 155, "10014040": 156, "10014050": 157, "10014060": 158, "10014070": 159, "10014080": 160, "10014090": 161, "10014100": 162, "10014110": 163, "10014120": 164, "10014130": 165, "10014140": 166, "10014150": 167, "10014160": 168, "10015010": 169, "10015020": 170, "10015030": 171, "10015040": 172, "10015050": 173, "10015060": 174, "10015070": 175, "10015080": 176, "10015090": 177, "10015100": 178, "10015110": 179, "10015120": 180, "10015130": 181, "10016010": 182, "10016020": 183, "10016030": 184, "10016040": 185, "10016050": 186, "10016060": 187, "10017010": 188, "10017020": 189, "10017030": 190, "10017040": 191, "10017050": 192, "10017060": 193, "10017070": 194, "10018010": 195, "10018020": 196, "10018030": 197, "10020010": 198, "10020020": 199, "63000010": 200, "63000020": 201, "63000030": 202, "63000040": 203, "63000050": 204, "63000060": 205, "63000070": 206, "63000080": 207, "63000090": 208, "63000100": 209, "63000110": 210, "63000120": 211, "64000010": 212, "64000020": 213, "64000030": 214, "64000040": 215, "64000050": 216, "64000060": 217, "64000070": 218, "64000080": 219, "64000090": 220, "64000100": 221, "64000110": 222, "64000120": 223, "64000130": 224, "64000140": 225, "64000150": 226, "64000160": 227, "64000170": 228, "64000180": 229, "64000190": 230, "64000200": 231, "64000210": 232, "64000220": 233, "64000230": 234, "64000240": 235, "64000250": 236, "64000260": 237, "64000270": 238, "64000280": 239, "64000290": 240, "64000300": 241, "64000310": 242, "64000320": 243, "64000330": 244, "64000340": 245, "64000350": 246, "64000360": 247, "64000370": 248, "64000380": 249, "65000010": 250, "65000020": 251, "65000030": 252, "65000040": 253, "65000050": 254, "65000060": 255, "65000070": 256, "65000080": 257, "65000090": 258, "65000100": 259, "65000110": 260, "65000120": 261, "65000130": 262, "65000140": 263, "65000150": 264, "65000160": 265, "65000170": 266, "65000180": 267, "65000190": 268, "65000200": 269, "65000210": 270, "65000220": 271, "65000230": 272, "65000240": 273, "65000250": 274, "65000260": 275, "65000270": 276, "65000280": 277, "65000290": 278, "66000010": 279, "66000020": 280, "66000030": 281, "66000040": 282, "66000050": 283, "66000060": 284, "66000070": 285, "66000080": 286, "66000090": 287, "66000100": 288, "66000110": 289, "66000120": 290, "66000130": 291, "66000140": 292, "66000150": 293, "66000160": 294, "66000170": 295, "66000180": 296, "66000190": 297, "66000200": 298, "66000210": 299, "66000220": 300, "66000230": 301, "66000240": 302, "66000250": 303, "66000260": 304, "66000270": 305, "66000280": 306, "66000290": 307, "67000010": 308, "67000020": 309, "67000030": 310, "67000040": 311, "67000050": 312, "67000060": 313, "67000070": 314, "67000080": 315, "67000090": 316, "67000100": 317, "67000110": 318, "67000120": 319, "67000130": 320, "67000140": 321, "67000150": 322, "67000160": 323, "67000170": 324, "67000180": 325, "67000190": 326, "67000200": 327, "67000210": 328, "67000220": 329, "67000230": 330, "67000240": 331, "67000250": 332, "67000260": 333, "67000270": 334, "67000280": 335, "67000290": 336, "67000300": 337, "67000310": 338, "67000320": 339, "67000330": 340, "67000340": 341, "67000350": 342, "67000360": 343, "67000370": 344, "68000010": 345, "68000020": 346, "68000030": 347, "68000040": 348, "68000050": 349, "68000060": 350, "68000070": 351, "68000080": 352, "68000090": 353, "68000100": 354, "68000110": 355, "68000120": 356, "68000130": 357, "09007010": 358, "09007020": 359, "09007030": 360, "09007040": 361, "09020010": 362, "09020020": 363, "09020030": 364, "09020040": 365, "09020050": 366, "09020060": 367},home=[50,43,301,258,324,359],table=new WeakMap()

function weather34(sky,rise,set,m){
 const isNight=m<rise-25||m>set+30,phase=isNight?4:m<rise+75?1:m>=set-60?3:2
 const storm=/雷|大雨|豪雨|暴雨/.test(sky),rain=storm||/雨/.test(sky),fog=/霧/.test(sky),grey=/陰/.test(sky),cloud=/雲/.test(sky),wind=/強風|大風/.test(sky),cold=/寒流|低溫/.test(sky)
 return {isNight,phase,rain,fog,grey,cloud,storm,wind,cold}
}

const extended39={"10002":{"0":["atlas35-916-758bad8356668651.webp","atlas35-925-fdb2178dcfd5b62d.webp"],"1":["atlas35-862-acc19531309ead12.webp","atlas35-871-bca98f935b2fdcd6.webp"],"2":["atlas35-898-d434721720b89224.webp","atlas35-907-4cdf551f3ca0c8ff.webp"],"5":["atlas35-844-be7527afaa7773a6.webp","atlas35-853-620cc2817d251899.webp"],"6":["atlas35-880-60d0dd5b7cba1ba8.webp","atlas35-889-d1fa7b88361bc879.webp"],"11":["atlas35-1094-346d7b7bf445afe3.webp","atlas35-1095-fb207e7412e5fd11.webp"],"14":["atlas35-1044-2f92534a9213636d.webp","atlas35-1045-e5db86d899248848.webp"],"15":[null,"atlas35-835-b73b3ec6dabba856.webp"],"base":"10002040"},"10004":{"5":["atlas35-745-f1aeeacfd3e2e93a.webp","atlas35-1007-da6ed1508f97e500.webp"],"11":["atlas35-1072-6052eddeff276d5f.webp","atlas35-1073-9d5ec354fea18d83.webp"],"14":["atlas35-1022-6f663ec07aa419a7.webp","atlas35-1023-0f3df7210d75c3e1.webp"],"15":[null,"atlas35-998-da117a60f0a5a87f.webp"],"base":"10004090"},"10005":{"5":["atlas35-746-d53279edbd1647d2.webp","atlas35-1008-96b284a0aa173796.webp"],"11":["atlas35-1074-d98674553a72ea05.webp","atlas35-1075-7dd6f62e8a781edd.webp"],"14":["atlas35-1024-606e9854479c4198.webp","atlas35-1025-678764b9fb6d8400.webp"],"15":[null,"atlas35-999-30bc79717089b2ed.webp"],"base":"10005130"},"10007":{"5":["atlas35-739-fcd94ca0f3d29236.webp","atlas35-1010-e243080dbe59390d.webp"],"11":["atlas35-1078-fba6f695e1ff7986.webp","atlas35-1079-04e2a410d47503d0.webp"],"14":["atlas35-1028-0f2934baf0929c32.webp","atlas35-1029-5a4b76906a379d94.webp"],"base":"10007010"},"10008":{"0":["atlas35-910-efa3cd36cf941dbc.webp","atlas35-919-9b8eead48b408380.webp"],"1":["atlas35-856-a9101c0527ed9ae0.webp","atlas35-865-b12fbf67dc67ad7c.webp"],"2":["atlas35-892-d84adb8c63d09150.webp","atlas35-901-12b574e8f48274ac.webp"],"5":["atlas35-838-9f3ac64fc0fefad9.webp","atlas35-847-9e56b1d801ce262f.webp"],"6":["atlas35-874-7b443198d4cb7517.webp","atlas35-883-6660f4ab411fe4bc.webp"],"11":["atlas35-1082-e31df8883c509e9e.webp","atlas35-1083-352086bd47052bbb.webp"],"14":["atlas35-1032-b46ba7b864c6c9a4.webp","atlas35-1033-8bfc51268d4c179c.webp"],"15":[null,"atlas35-829-d665b1b40842c7c1.webp"],"base":"10008090"},"10009":{"5":["atlas35-748-521684c33999d849.webp","atlas35-1011-ea4e0298a2d4ba98.webp"],"11":["atlas35-1080-39824072dd7c1b5f.webp","atlas35-1081-86e39ff8b2c201ce.webp"],"14":["atlas35-1030-0c3d0ee008225d0d.webp","atlas35-1031-8a67a8438f94a3ae.webp"],"15":[null,"atlas35-1001-bc703a4ac21a6690.webp"],"base":"10009060"},"10010":{"0":["atlas35-912-6da52c8ab5fc52ce.webp","atlas35-921-441e48cca31f0adb.webp"],"1":["atlas35-858-dc7210a7cde23be0.webp","atlas35-867-2cc2144fe5bbd2a1.webp"],"2":["atlas35-894-c314016a09c6d455.webp","atlas35-903-90e3fa32eb269ecb.webp"],"5":["atlas35-840-6708b75f72fce97d.webp","atlas35-849-1e2493dec80800b4.webp"],"6":["atlas35-876-2be81dd851fabcd1.webp","atlas35-885-fc47636383c3f9a2.webp"],"11":["atlas35-1086-6d64907bf94131db.webp","atlas35-1087-f3944eef23c6689f.webp"],"14":["atlas35-1036-dd85b7ca5a95f830.webp","atlas35-1037-9e9afd806538db4a.webp"],"15":[null,"atlas35-831-5d5613786a7565eb.webp"],"base":"10010180"},"10013":{"0":["atlas35-915-de61508ba3cc09e4.webp","atlas35-924-b0ee52b34fe27454.webp"],"1":["atlas35-861-57611e47db0f2fa8.webp","atlas35-870-ce8baa799bc3d15f.webp"],"2":["atlas35-897-331c3d01ef87ad1c.webp","atlas35-906-5576bcf41edd8dfd.webp"],"5":["atlas35-843-63a0290114ecc20f.webp","atlas35-852-51220c17f525c24c.webp"],"6":["atlas35-879-59f065dec899c927.webp","atlas35-888-265854aa3f687b22.webp"],"11":["atlas35-1092-7dc62ae1a7ca2c45.webp","atlas35-1093-fce8a17b566377e4.webp"],"14":["atlas35-1042-74e9dcdeee373807.webp","atlas35-1043-8d7eaadd3647d59e.webp"],"15":[null,"atlas35-834-9a5f8e4e43e16c85.webp"],"base":"10013030"},"10014":{"0":["atlas35-918-b0d33b83a9d77456.webp","atlas35-927-77e216365820210f.webp"],"1":["atlas35-864-1a61c15fef119caa.webp","atlas35-873-84b5226d0c4d62e7.webp"],"2":["atlas35-900-91ccf544bb893225.webp","atlas35-909-d866717adabda190.webp"],"5":["atlas35-846-8292a775fb31cb66.webp","atlas35-855-74881ab9896364a6.webp"],"6":["atlas35-882-d965722e89416b3f.webp","atlas35-891-e0a39637348009d1.webp"],"11":["atlas35-1098-f105b18a5735b191.webp","atlas35-1099-772a6bd02b8269e4.webp"],"14":["atlas35-1048-3c400e15cec80075.webp","atlas35-1049-6e599625f337f7b6.webp"],"15":[null,"atlas35-837-0d4b0f60a25e5b34.webp"],"base":"10014020"},"10015":{"0":["atlas35-917-aa8097bb25c1bc7c.webp","atlas35-926-9a8b4126e4e0ca46.webp"],"1":["atlas35-863-34d317243396a1b4.webp","atlas35-872-d4542cd0352b7da3.webp"],"2":["atlas35-899-8daf89900cd24937.webp","atlas35-908-235d441320347aee.webp"],"5":["atlas35-845-c00e5d45baae21e0.webp","atlas35-854-2b64a60bd64b6484.webp"],"6":["atlas35-881-6c8ebe57bdda5edc.webp","atlas35-890-1444996d4e4f11f2.webp"],"11":["atlas35-1096-777818c93be1c172.webp","atlas35-1097-f3743c436aa9df49.webp"],"14":["atlas35-1046-a69ca7f3bb7592ed.webp","atlas35-1047-f58e28b597bea418.webp"],"15":[null,"atlas35-836-f80151a1c667890f.webp"],"base":"10015040"},"10016":{"0":["atlas35-983-4e31321a4cd8c5af.webp","atlas35-989-79f4d51ef6b417dd.webp"],"1":["atlas35-947-3afaeac3e5c71f35.webp","atlas35-953-36f1ff60f7c71a5a.webp"],"2":["atlas35-971-eb58d74f3349dd15.webp","atlas35-977-c425ce0a5cca6d97.webp"],"5":["atlas35-935-2cc8c94616279049.webp","atlas35-941-c80c270540c13899.webp"],"6":["atlas35-959-37ec46bbf4fc405e.webp","atlas35-965-5e5b3871afb91e27.webp"],"11":["atlas35-1102-24cbf92b81cfc31f.webp","atlas35-1103-0792700f47b533a7.webp"],"14":["atlas35-1052-5260b9ad9a1ee52c.webp","atlas35-1053-19bcbbcb1ae4c5d2.webp"],"15":[null,"atlas35-929-c2b031fb715ebf7b.webp"],"base":"10016010"},"10017":{"5":["atlas35-742-2e2db4bda4d5a4f9.webp","atlas35-1004-201106df37008d17.webp"],"11":["atlas35-1066-a4e9810e957c36ce.webp","atlas35-1067-33eb6557d859d95f.webp"],"14":["atlas35-1016-bb87ca21df2738cf.webp","atlas35-1017-b32d1ab22c1c3e33.webp"],"15":[null,"atlas35-995-f0239f40fc9dc82c.webp"],"base":"10017010"},"10018":{"5":["atlas35-744-c9240e24432baffb.webp","atlas35-1006-25a64429d52e0b25.webp"],"11":["atlas35-1070-5c54f6c0251fd90d.webp","atlas35-1071-2e5be71d4e36cbc6.webp"],"14":["atlas35-1020-3de093459bbd8b4a.webp","atlas35-1021-47d85bd9c8869593.webp"],"15":[null,"atlas35-997-c11f434801339b24.webp"],"base":"10018010"},"10020":{"0":["atlas35-911-c23a2ca3ab00ecf7.webp","atlas35-920-886f461fcd92467f.webp"],"1":["atlas35-857-82c60f5c8567117f.webp","atlas35-866-efc5e74e9c46d550.webp"],"2":["atlas35-893-cc026ac749a03914.webp","atlas35-902-1b210428738910d0.webp"],"5":["atlas35-839-c770ac351658bdfe.webp","atlas35-848-071a8daa522f7232.webp"],"6":["atlas35-875-fc726aea084395e8.webp","atlas35-884-360737ee1df8add6.webp"],"11":["atlas35-1084-4b65a648078018ea.webp","atlas35-1085-e0d3c822fd34886a.webp"],"14":["atlas35-1034-08417de810ab11e6.webp","atlas35-1035-b347548ad2d0ee92.webp"],"15":[null,"atlas35-830-db2e106fff52b5d2.webp"],"base":"10020020"},"63000":{"5":["atlas35-740-01c7821f89b8241c.webp","atlas35-1002-7ccda74e6fec1450.webp"],"11":["atlas35-1062-9d540530c13c8f21.webp","atlas35-1063-6d345997b2382f68.webp"],"14":["atlas35-1012-916116b2c65018b2.webp","atlas35-1013-e10fd202489210e9.webp"],"base":"63000020"},"64000":{"0":["atlas35-914-cc777996052863f2.webp","atlas35-923-713f53e19f914aa1.webp"],"1":["atlas35-860-b56fe885b41d9532.webp","atlas35-869-e019a7a4a460af6d.webp"],"2":["atlas35-896-af61bff78b3803e0.webp","atlas35-905-e4d5c441577d7337.webp"],"5":["atlas35-842-30b111c5ec8515b4.webp","atlas35-851-4ed2740f9b84d111.webp"],"6":["atlas35-878-e6f0881e5cb41d6c.webp","atlas35-887-6550da95ca7df40e.webp"],"11":["atlas35-1090-c116358a6848bf9b.webp","atlas35-1091-774e070df8980eb5.webp"],"14":["atlas35-1040-24af54c3126003e8.webp","atlas35-1041-0f2b224fdd486171.webp"],"15":[null,"atlas35-833-35f8d58f4f292990.webp"],"base":"64000010"},"65000":{"5":["atlas35-741-af6cdea8b9eafc77.webp","atlas35-1003-29783cbbda77b791.webp"],"11":["atlas35-1064-5b2f8bf4ad9a74ce.webp","atlas35-1065-a4b3e692f86e29ab.webp"],"14":["atlas35-1014-b720187c83c15e61.webp","atlas35-1015-6d3c5fac8df8aab8.webp"],"15":[null,"atlas35-994-f029176a5ce8910f.webp"],"base":"65000100"},"66000":{"5":["atlas35-747-34389c40ddaa7cfb.webp","atlas35-1009-aa6ac8af11c5134c.webp"],"11":["atlas35-1076-1707a18ced72cb76.webp","atlas35-1077-70e9221ccd28c563.webp"],"14":["atlas35-1026-734172fb352c191d.webp","atlas35-1027-8fe03ef409f18141.webp"],"15":[null,"atlas35-1000-b9baa8d541e849c9.webp"],"base":"66000060"},"67000":{"0":["atlas35-913-bc90350ad612cf70.webp","atlas35-922-54d5a158b96ed4df.webp"],"1":["atlas35-859-c9f09e92fe2a7aef.webp","atlas35-868-ac7f06076a68ed2e.webp"],"2":["atlas35-895-f4362c46f03f4f3c.webp","atlas35-904-1c8ebe4872ff2273.webp"],"5":["atlas35-841-ff8a5a64bc6a692d.webp","atlas35-850-a2c3d883046e7b8c.webp"],"6":["atlas35-877-9c6ee83b8100bf14.webp","atlas35-886-e918588c20e8f9b5.webp"],"11":["atlas35-1088-3a5096e49a2aa116.webp","atlas35-1089-6a2f08c7c33ead03.webp"],"14":["atlas35-1038-8c1856cb9b31ac24.webp","atlas35-1039-b25a2802de8dac89.webp"],"15":[null,"atlas35-832-dcd06e1ac316596c.webp"],"base":"67000360"},"68000":{"5":["atlas35-743-e9164213a4a89826.webp","atlas35-1005-d28a6349a4408acd.webp"],"11":["atlas35-1068-185cf72adf61c0b6.webp","atlas35-1069-0bc5074f4f89184d.webp"],"14":["atlas35-1018-23321128c99ffff1.webp","atlas35-1019-0bbea3e776c7451c.webp"],"15":[null,"atlas35-996-3cead2d6de6cde52.webp"],"base":"68000030"},"10013220":{"0":["atlas35-986-bb8ecb4cb464bb67.webp","atlas35-992-1ed442c8d3a31a43.webp"],"1":["atlas35-950-443af05d80f252f4.webp","atlas35-956-8e700f650c9fd279.webp"],"2":["atlas35-974-a21dca03d96b93b3.webp","atlas35-980-52a1ca3f80499154.webp"],"5":["atlas35-938-c2222e67ef6448c6.webp","atlas35-944-479664474238fca4.webp"],"6":["atlas35-962-2173f8ddba225fa9.webp","atlas35-968-cf7644a1b03fb277.webp"],"11":["atlas35-1108-afecbe1b39f82334.webp","atlas35-1109-646367dc61b1aa7c.webp"],"14":["atlas35-1058-b9bbe39cb2079118.webp","atlas35-1059-0532a88a0d5adcdf.webp"],"15":[null,"atlas35-932-117235ac7e753c67.webp"],"base":"10013220"},"10014110":{"0":["atlas35-985-de53041bc846bb2c.webp","atlas35-991-4bdc86951ff58723.webp"],"1":["atlas35-949-a2d2ee38c3c45a6a.webp","atlas35-955-98ced3c07aea9979.webp"],"2":["atlas35-973-b63b8e76a0589acd.webp","atlas35-979-10e2536b76032a5a.webp"],"5":["atlas35-937-36879f36b8285828.webp","atlas35-943-f37bcf5d7f955b84.webp"],"6":["atlas35-961-787ca61ac3f1b112.webp","atlas35-967-3f05d165f0448a61.webp"],"11":["atlas35-1106-d4b4b88866d1df38.webp","atlas35-1107-b72b76d49b9a4836.webp"],"14":["atlas35-1056-d353c46b5259f950.webp","atlas35-1057-2cb3925458d2da30.webp"],"15":[null,"atlas35-931-e7b65f70c62ffa72.webp"],"base":"10014110"},"10014160":{"0":["atlas35-987-d820f96da7251df3.webp","atlas35-993-78e277854e529e60.webp"],"1":["atlas35-951-4dbee4be28274f8c.webp","atlas35-957-b5938948dfab3c3e.webp"],"2":["atlas35-975-af598b5ce2c2b7ea.webp","atlas35-981-afa38fa12e140c9a.webp"],"5":["atlas35-939-46c79ceed75e7ab6.webp","atlas35-945-336fffe1c8b3d02f.webp"],"6":["atlas35-963-80a2ed9e026cdf09.webp","atlas35-969-2ae501c36666473f.webp"],"11":["atlas35-1110-67cb9ed3192e6341.webp","atlas35-1111-94ddecda84c3d1d6.webp"],"14":["atlas35-1060-41eee4e2d152ff63.webp","atlas35-1061-e0d14f1da041eb6f.webp"],"15":[null,"atlas35-933-58ba9dc5a6518828.webp"],"base":"10014160"},"09007":{"0":["atlas35-982-ad27ea429a3df5e2.webp","atlas35-988-90d2f781641206d6.webp"],"1":["atlas35-946-eb968d9e24414bae.webp","atlas35-952-2ac7c7149222743f.webp"],"2":["atlas35-970-775bef32fe1b13e0.webp","atlas35-976-edf78eae7f836edc.webp"],"5":["atlas35-934-9df76c3e8fba3c44.webp","atlas35-940-f0e6fdb4ca4c1c61.webp"],"6":["atlas35-958-56ceb859fbf939b6.webp","atlas35-964-2c70de3101819d25.webp"],"11":["atlas35-1100-6ae7b63a89a5ee15.webp","atlas35-1101-de90c81ffd8abef9.webp"],"14":["atlas35-1050-feaf386ba659f49c.webp","atlas35-1051-ce1829c429159991.webp"],"15":[null,"atlas35-928-82a9801eebdd8fdb.webp"],"base":"09007010"},"09020":{"0":["atlas35-984-66f852ed125629f3.webp","atlas35-990-443ad1a21e9b86c3.webp"],"1":["atlas35-948-7e516199503adc31.webp","atlas35-954-83bbd2f88ffa5d57.webp"],"2":["atlas35-972-67f2e42c9bd4a1f6.webp","atlas35-978-35d60cb833ab4f33.webp"],"5":["atlas35-936-68bf995e0026ec32.webp","atlas35-942-34d7d02b6c4aeac2.webp"],"6":["atlas35-960-8afcbb08da1838a3.webp","atlas35-966-e25494a447f529c2.webp"],"11":["atlas35-1104-ac491f63d615fbe9.webp","atlas35-1105-ebfc12136c20c5a9.webp"],"14":["atlas35-1054-e556de98962b5398.webp","atlas35-1055-24c8ff400d396de2.webp"],"15":[null,"atlas35-930-362364414aa822e4.webp"],"base":"09020010"}}
function festiveCounty39(k,art){if(art===11)return !!(extended39[k]?.[11]??extended39[String(k).slice(0,5)]?.[11]);return !!(extended39[k]?.[art]??extended39[String(k).slice(0,5)]?.[art])||["10004","10005","10007","10009","10017","10018","63000","65000","66000","68000"].includes(String(k).slice(0,5))}
function scene37(i){return url(i+(light34===4?368:0))}
function plate(i){
 const el=new Image()
 el.alt='';el.className='plate';el.decoding='async'
 el.dataset.path=scene37(i)
 return el
}
const hashes=["59c08659b6e2ee1e","80c41c9970f95cef","0e471bd94fc24881","0fe2107ed72a6250","51c04f1b7794b646","61a45ccb21222e22","ade34adda3ea681c","219c69b483dc819d","8ef2b56aef9d6b17","706ee9bc2d238e44","5c82691cd05f8bc1","7f04c2a5dce5cf81","84e51b568a67dbf7","c760f78b560baf7a","badf660104a48b57","976128144f9e562d","e5072b033bbb7316","221ac070acdb4eaf","8f3af2b9f12209dc","8a7d9b8c7b307167","587b7d8a7816ce48","fb75291abd39736c","f4f62dbbfd4ab6fb","25c1430cf39f9ef5","c3ec6156c7656f56","becde2fe3fc923ca","756752814fdeb88a","81f43b3e57e8eebd","e1cee65a40fd3816","e272793220bace5b","cb0ea110e4650a48","009e90900ab130ee","9e0fdec14a289866","2aeac2c545cb5ecb","2c5725bf436a00a4","7ebb8688b5681edd","0bef583ccdd083fc","d07c7e4f48f34510","ea82d56a2b39b667","5f744541062ebc91","3d7a25cab39a5803","62aeb2dd3db299ea","b4a358bbf80bb9cd","ce6db65ef8767e7f","739f05ebfce0cc9a","e099d133e1a9d818","c87fd94586b7e452","831502f855bc7ac5","ee039720032da4f1","06fbb040efa806db","c6228ce4ecfd1fe3","1272ade2c8b20cb6","1f01b57deba625d8","3e6ae5f398d063ed","e7a8e9b0e2d2b2dd","da449eb183904dbb","1958509caba26c0d","b8dc64f215d18a24","61a9b9e261d379a8","1ed50e65c10a85cf","27fb8c84db8ef043","4d8ebdc4bd55d30f","717ecdfc6cd9015f","47180a8e47dfd65d","3c6a4e16a721884d","dc26d0c1b43382e6","12d5d0f615b5bf3f","d71012f19c646bd9","c2a39f56fdaa1ba1","6e0179ad8237dea4","5441abb795412c5d","fa7a6cf1e732aed2","7ab45b6e3451b294","2b04e0dacb52cc19","e0737cdf7b0d5474","00dd1b54121ab303","eca6ee4b414f8bbe","48ccd22bdec69e47","d8f618b38e08e7f9","435ca05abbeb4287","e18f8ec36e529385","3edff5b1827cd331","6ca03aa3e82a45d5","f7d4102d7b778d4e","ef9f12490d92343e","b2ed0a0eaa6a00e9","7ff9b5f32aeb174c","275399016cf0774b","9ef357d7d10c7430","f8ae540e65c21e47","4311eb8316e663f6","4e3b944fb5b97431","ffb69d811dc36eea","ebfdbb1d07a8290d","c46c3d96266f4243","84adb1d62dfcb8f6","c10b8e481084eb98","23f341e85d629a0a","e003c6da6ec50b72","e3a804cda4505753","7f0fb6739d45416f","7a64230722946462","048ad66ec3a68146","f03bfae196759837","219e80148539c51e","bf7dc2b461d91da7","6f3056e2988502e8","07876dc93f486058","ae97df98f8b42237","0e0aeb11e2935a81","5a461020553a592b","5fbd316230df8f22","3c30d09d5930f45c","d0296003381be971","eabe2eb344feccf5","c0e5375bdd127d99","03d9437b855f5f73","17a6f53a078dd71c","24e7d6cb5d1277e4","0a1b7f0e198b5f57","245ec3d1d4449f05","4c41bcaaf326ded9","683a9eb5217bf3ee","03ba05c6bdd71ec0","7ed3111a2892279d","1ae3a2438e4d18fa","1a56005331a3af3d","4819d65c9b268cec","b5d0a9d629eae86e","e19dd3cda832c31b","d3701f85e9a81a63","483e183606292e43","2e833c9f52fe4aac","28be3093b919305d","5555c84e28081dcd","e193107edee5ed3b","1760e06deb400296","953daf888f0d5bf2","29eccb1ef605d137","3f1ca3d5bf6f7fb8","7f4c6ee474e003b4","8d02e3978b0733f4","ebc46ed0f025ba3e","6df75e00106ed218","1f20bc2dcf2e57ac","d4864dc826141121","05c2bd834b444d9a","4f98df1849f418b1","779cbef5297c01e0","58603a5b0588d03a","735689e36e48bdff","891f06eb81f47543","afb250e99589091a","51f34783e7608370","6814997c62ddd498","d09ad99b321a8cb5","bc9ab83807bae3a0","d2a7986dec139939","c5a0b5662915aed6","e71dc85acbc7a799","3293e081d7c61757","e811b93916d28cf7","0564afdbd052dfff","5aaa039d0fa9a908","59119fb5238f0037","48ff3bc6f00fa47e","6f238ae804565331","ef7ce9d89ba382bf","7a5f9db72f0c480a","4bc7a62050baa126","b984e9b1ca7663fe","7696064bdf025165","139f59656bfea767","786226e1a26101c6","8b4cc8726f5a7b16","195e9afac1b64140","f6073fb38d7be582","bb8a42c16ed08b7e","e05ad26e369a0304","23917b8d560865b7","b22a51ab359e0385","4e7d04b7b4bcccc0","54fc47e31bbd35df","e6ff2b087f3502b2","e3f89b6b3f5ac1ed","d5b04ea9bac7b3be","914028bdd3b11472","3533643c5036f0d1","3c5624847b9980b8","b3f54dbe3388b307","9ecb5aaedb50115b","f44fbe0a94745d01","a95ec52bd1d8de02","ce3384ffe1c8dcee","abf7edcb11848674","204c0452bfbd370b","2ee769c7767cf0cd","369da67796f5f001","c742e5bb16f9a9ec","0e17ece0137bbea0","0fb1a8fe50da9d48","593974b4ecbbbd0a","999bec9646a8e4d6","fccefdfb62b6d5ba","3db758ff4f5e1851","b949d06036957876","cb0cfa63a5fe421d","079e40ce79c3d821","f7ab9ea7e575f71f","10846f7f38678698","c7fd7cacab47e47a","7526450bc4d9e4ce","ac89c65c2bedde8f","a697f9ab6bf48488","df6ac0f24c8a403f","216b8809760a463c","cba28705397960d4","8bb61701c46d3e4d","0fa321b724726636","611a4a1ee36c15f4","84e64b48824f62e3","0970f70614b0c384","c0bd9de9079caa9a","4b4576648fc9a6f3","84c27a77493f652f","93e8ba0aad635f66","d5ec6f7059cc831d","5bfc46ae260fba0f","bb89e08457d52a7d","1830f09dc0f4907c","db33f758f2e44ef8","feb7a3deaf9fe05f","8d3bc02b4fcd5426","fe71a4e063b2e619","db639a62ae997b02","e6c9f35ff34c933c","ef6ba59a992898ce","e5062114410a61f8","c4e42c39c79eb04f","f8dfe09bb153d174","b7738b2a2c9e93ae","2accaf940764a4eb","fefb078c3975d8e0","02ee67bd3d038b11","15d74ae733155cc6","89b1916f09056b84","8f6bd24117434694","0a9ba959984d307d","43a340b55785a13a","e2fcc2d3eff78c4d","fd7f266711f90757","f1d7ffdb6a88d0d2","82e7bd0042327427","77cb5ba8bb4a8a70","ce38a0870ecc9d6c","8fe1dfa70fc5dc17","5f22d50ac45f85b3","05f7a713de7c95aa","1c2f081c81606c55","64a43f4aabad8ac8","93998be8d0a23cb4","34e41136ef379d5a","0dd5784f8496f90a","21b877b8ec491197","6c8deebdd38b9186","c04d691d36986045","8641b70533be09a6","e6b6c24d24c607cd","2247c205531fd2c9","f3471dfa1623f080","3b43e40895cdf494","72b55629501fda85","16dd257f329b585c","957d7b11a6f88b62","ca1ca90e98e7ec58","0f16cee6c15e9f57","b1e5037ce6e52d47","87d99c7074bb9968","b2637a9b77ec33fd","429d53ee296a88f6","a6e8f848f17d1bcb","1ce29130faf0ee44","c8351ee8ed4c3933","5362a2a3bef79e6c","b1c4eb56cc1e341e","8aa0e435df3b8c47","2c1a0ea8a5d70daa","74a6efb4a8d8680c","82853d164822b495","18271693aac01e40","22aaedd242e1cf96","3f520ee3ff4e3e70","e5eb6c0d77c55365","3dd06118f6450e03","67172be4b7e455c6","897e107b9208a209","9483eecb313c874a","41e7ca7281fe99ab","affc5d701fe6c638","1609b516e463ac50","e61de069e7d3f508","7e2acc970a2f60c1","2f63e01a8dda3b64","fce7d05383209d04","1317a15da625571b","f0635327ca3cecf9","79ec8e4174a212e5","341db6f7a26e93bf","3831f52449496033","a764e16cdf7eec13","9570878bb5572b5c","7c590148cbdcba19","cf1ed056272d0146","0493ed9232dd4ddb","e13a8ed82385afb2","1223e83653818e49","133de84d302e64f5","65bb10652c5815c8","69613176d23f1c08","4efd87df1d25d142","caea6aa7db2f4521","0b5bc71142f38c2a","a76bcd124d80b5b7","bf957c31d42c1068","58599477c68d8478","e87068c12adfdf38","7bc1da9c33d64f0d","25748d5242180cfc","aa83d515ccb694a1","dde98330cf25b846","b150447d599eeafe","ebb526814dbf7221","fd75ef3e050fb812","d0e6b6ea7686bfab","b5bd56c1bd6323ba","db097d6f570bda0e","70e4c99b3f067703","714f4cab68a87e44","04772874d6380ea3","a031a1428a69ee83","91b9884365846956","9a86f596753e3d0e","830db9b52be1f9f9","badf9d61d1a00881","f1a34d113d0c8dc5","282dce392d20029c","799ed79ec2380f62","f14eccfa6e1755b3","cf7c6a6ca37142ee","031a19995046cdf8","4b99cd206d49daaf","bf0a7de685c047d2","bacff3498c188a54","aaab58a610ce9f83","f422f2c8fecb5e0b","915f1f5f3defe2c2","480a7907648fc2ea","1d03bbcfa12f4831","89dccc50674c5725","82d25d5ba69258d4","99922d00037f02fc","173d3bbcae02fa3e","734bb0291ab431c2","932366ebd487bbaf","d0f6bcbb5c0ee680","c99b4de81fb46b26","cc4da9683a675c6f","db5a09fd35664747","e0afefa789696133","42c21910d501ecf0","07f1597e329b515a","ab01448090e5c3aa","97f1e5955da8aa4d","88f838d7edbe6397","adc5c77f9a613b5f","c082bac70c3b0a63","69aa7be3633d4cb1","baf967f33645f801","663d4690dc4db59b","61ece576e2a24bec","7108b6203dd58863","e34025492e671580","2e00fabbd1612b9c","a37ecef3dbd9419a","2693aa3ae33505bb","d64128eae09291d0","b2b61a30972c85cd","9df987670a631c33","48716c9990baf9f2","ec7d6ac4e8401280","8299658c0e25b1c4","02ba95eb58c278b8","8aaff9f3f059fde4","0a36447d5f89dd04","cd2869e49973a691","71d84d13681592d8","2e7eebac3ba0951b","ab134ed779aba814","752d058631fa9c1f","00869c8d5b5ff9b5","f3b083bb53d13ddb","89eb7f83913bb1c4","23f4dcc49ddf5e63","4ab1b8d45aa6abcb","3351d03e02868631","39aef424516c50cd","357fcf6da9314e28","a38a4c866640c220","d869650ccc3d94ce","521a08e2c05cc31c","644beb3ffa060898","f845793d75c7421e","48e6774ac924cc9d","771c90ebdd1855de","6d7e279d995ce5b0","edffc2dbf0f69315","5cb2e8e9e1c85005","a243850a2f59028d","c22e4b50a397c8d3","80825ea08cc62118","585c32f69f30f2a8","902c00084f0ad278","505624c1c81237e6","ff8afe0b0d5991ab","f2e90e0c66afcec9","7f9408eaee0524be","57d4e6f93e4b62fe","952977e4b7a9f9e0","4b12e27f02e8f77d","20319c26a15e122e","72c446088526c3e7","3965515c9f2c3063","f9dc806ef22db22d","63797bfbcb4c48c3","f77f2a3d6ba14afa","650c43381c7a92c5","793f277573f8f5f5","2266f31d0accbc99","1592365a86920ad7","f394662eb0c732e4","49f118d9fb563002","167146d7e39c8d56","3bd81c76b47f80e5","4d193ac2c37ce588","701879a1d5bc292e","efc1735b461c3b61","7863b657ab76fa9f","c48f5ace74726a6b","5b578284e551140b","8676e5da95477f77","5b987af5a3643808","fb9a975865269fac","9d63179997f0b200","53abbd8525ad4795","5ec5b6b0ea53f7ac","26d68c5244953f8e","bbd0c59c19bae156","b7d80c6723a0d042","cadfc5774b4f21c6","db412b70dbc4dc60","3c994b99a57743fc","b6fe3a21ba0283cf","8b4819124580e76a","387d4af820bdbacb","e8376924a0495b39","03bc08d73ff5edd3","18f78a728873b03d","66421604a4a2f68a","51540f3dae4248e6","8198d696113c52b8","189cf565c047401c","9af2a3b40909d27f","1b55457e73f76ccd","ea89533e049dc71d","98159f8adcc3211b","a93608d6c050415f","2b386c4b28928760","1f1d6a913530eae4","c970e4b6c894e187","20ab24fdf1421e31","06bb3f5b807f721f","cfd2ace09082f15f","6122064e3575db44","42da3afb00e94023","4adf2a107bbdcccc","7ac098ba1498dc01","2c032eca24db2516","29c866b28c0b7d46","43f497e07b0d156f","6caa024513019995","d8e3787b56210fb1","285be487ec1d240a","0c136929e6a65b32","5544b45d4aa6ed72","5174cadb46adcaab","e4526acdd1ec18c7","23fd40fda26f832d","a92e6caed72b6f83","e76fab058cf1ba67","eafaaa6ca6cee813","bea341f39b691c6f","5ee7a88c8ac17a2b","ad4ba00faa12ab75","cd50c6ce2bc39d34","7d74ef16a2ef793b","59169b42fb7a810d","f62010140c3e33c1","17a92e3f723fb013","f86165cf042cff5c","06a524f2e233ecce","5c953ab9391c32ab","a2ccc2bc1ac14c3c","c3caec391f6999b0","fc7559e39e9c3028","f713fadcd9c1e7fd","0dfbffcdfa2fe703","42ee4616eed7cbeb","7a8909183efa078a","1b8eefe47f3d0258","30c9469e6a458b65","8354352fb6976f08","033460babba094f4","3ad5ef3db0db2011","0031d1c55a45e7fa","f6fc721039f50f14","a7f78936048b2a61","ce57aaaac2e18e4a","4348cfe38f7b2508","8b212cd7db86992c","6fd8b568782aad7d","ea31165e39aaa57f","cbf124e3267b1379","3e93cdcf4d5e8dbd","84869bc0d09a6e0c","095491f62fc8553f","88fce4bad7850ce5","a2e582ddc52fbdd7","d4ecdbc0ed34c0b2","82061c3965ffc679","565a217d8152848a","9bb675c3c62f1026","1cf70b7a2a0bfc14","0ff4b801a710a8c9","f153a6515df679fd","a994ef8b0b577818","db7b8bce4545aa08","502b20758bd56c69","c62b5ae9a3f57d2e","e236b6e256769be8","4f0234ba31aabb8e","69ffd91f6e9d29ac","211c7df69961507e","bb4c57d952e17698","fa4d9f86be83a502","95a3bf4c17d6e4b4","c6a77bb8968d0992","498d0c66429eb61b","f99b96471480c4e7","04f3f0b4c2e3a0dd","9a6286f3eb51eee4","46ffe982b3dc607d","ed0d73b0dd6bb409","97f602e8cbe3f94a","4fe2f5267ac96be5","cea2a8d1d2c72230","183a52ffd5f5b18c","21e930f81f62c33c","9bfcfc819bd8a4c4","9d8a8e0d08e076d7","2f15c3a9d8a5592e","a41d075a220d776b","effe550ebdfc827b","a04e7de6352307bd","3890262047f92740","17bcfed193064607","f1b03c722297553e","fad0a6711cbcb9fc","f11920765bae086e","2a78e88681889a54","825d952ae11deb19","20944f3c1d47b325","823edb975ae0d7c4","2a4363634f2bb657","a52dd6846e8bf894","467de3ca2b89b7f1","9fe7099f148e9983","76dab23a9b224127","92d3210a6d9128c1","3a2622562669965a","60305a0d561c4ec4","d13e7116b578e021","d345f65f6853eace","5edfa316dc43e481","c05719cba487ef98","8ada1f823c3905c7","4328e8db7e948b24","d47e9732089f1ce3","edd55f3a4d13d2d6","810b194284e8db1c","424dbb59daaea309","403b9cb210df0b40","7fc73e0983ceec64","11d6cd6fe182836f","3f3b910a17115160","62063c7db15c2a4d","e13efafddfdc0855","58b897c40a8c9c42","2b2527ee9fe095d4","2e970ea3885fe1d5","790a6b36714945bf","7e7f2f1935ae710f","fbe617db29dc378c","f3731b29c8a74a1f","725a8f416d7cd343","01c70941de94890f","1576d07376d0464b","5f565196fe2b9e25","544e8d4637b629d7","c8564ec1078fa9ce","2d3338d7406ac478","0a2cc242154113c8","55540c653d46ca20","754a674dee420d30","f6b5a67b8494268b","b26552f51045bacc","575bad14846dc3e8","35b6e7ba3181cea4","5a32fdb2fb3debc3","dc4d707d9f361bb6","b2037cdc21c312be","d6a787d54a97fe06","7b2c8c8723b07e6e","b71ed89936a5b0fb","145d3b67168a9964","d458ae36b8c163e6","9ae66267a56b7321","eeef1a5a32d323e0","a8ab9d007c46b139","d7249061db7d5beb","6c958b04fbc79966","0724cff287bc8bd6","4b4606aed3171d0d","6fed54741b2ca84f","cb6c85178188cadd","d8b8b3936218660b","ead3e421d3c5f065","c4cd022d9cfa07a7","83cbafe7c923040c","8099e059ab564ff7","74c9b36c317bace1","6ed8456ec35e5b6a","82133e51ffada5ff","4a0839853fe29e09","4743a93cadb044f1","aaf08195322e24a5","fa318bf763772269","cf6ca8bad01268c4","050c2d66157bedb6","88d7732e47e36221","aced30300b11cd68","4d41e66f4e8e0c0f","5a531924e1dbf757","58b6dba65ed31a09","d128763b9b976f23","7cc85ff010dce354","878f84e1ee60354f","41865f0240be7e69","a06d1457b3e8a149","011806f7a4f9ca99","e4866f933d8de8f7","99d7c409eea9c46c","ffa6597abc61fa93","16bb701267cb4939","cfc989c431f2c035","069f6a3f455d0d73","f5f4fa363320d011","eb546965c781acea","6714152889dc27a2","9927f98262cc6e19","680fd3d424a65fc5","303b3fda0e8bcc15","615e0258bb215ea4","2b9bbb101150aa8a","44e356dfc4cfaccb","af329e8b1ee29827","852061b12ae5a873","58a264a248b6c757","d5824c1bc2687697","f9cf8d8a82633d1b","15f8e480587a9960","9be6fbdbda2860d8","e44d9fd2c68c7dab","7e96c9b3994b6400","8683641a94a029fc","cca5af4996f4163c","f0c1250ca2780ce7","8511e38345df3b4d","6ce993a963a9aeb0","5187d3c88589c95c","bdc845d50ba8f512","897bc028cf2a7201","7435649cc86e9bf9","cc8099c1c9d66781","021ac830dac1d6db","eff88086836a1990","faf71ad11d285805","69dd2597a9852347","0552c0bc92fbbf64","db2402d8138d1d67","c6bc91aa14f9c7bd","8936d0fcebc3a9a8","3003203d7f729ec0","9b22bcecf3d1ea2a","5bc01ff040d7fab7","50650cb3571f21bd","2e205aff2c9aa15e","eb6f2b7ad45efcaf","646b0d84a22e291a","1b2c85b02f29288b","89115f19b9bc4487","96269ef77f09a9bc","80e9d5951bd771b3","7c3e60b660c2069f","649a24bb48150c71","02428e6d7e6c7a18","a8259eb987d05df9","1b5b9643611b86f3","c114d0ec030f2502","3705ff86ccca4e54","c7437f07b82455c2","a0d49d017a9a350a","b5187160a996cff9","f71e4558995584cc","fa865b9f8ca5b50a","1858bd00696a03a9","7ec92bc03ad4e159"]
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
 if(!modern36.has(k)||!pool.has(modern36.get(k))||((spec.ed.local||![4,16,17,18].includes(spec.id))&&![0,1,2,3,5,6,7,8,9,10,11,12,13,14,15].includes(spec.id))||blocked20)return ''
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

document.addEventListener('visibilitychange',()=>{
 clearTimeout(trimTimer)
 if(document.hidden){clearTimeout(previewTimer);for(const job of jobs.values())if(job.low)job.ctrl.abort();trimTimer=setTimeout(drop,light18()?0:innerWidth<=850?30000:60000)}
 else if(!blocked20){
  const now=new Date(Date.now()+28800000),minute=now.getUTCHours()*60+now.getUTCMinutes()
  paintAgain?.(minute)
 }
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
addEventListener('memorypressure',()=>{
 pressure36=true;clearTimeout(previewTimer)
 for(const j of jobs.values())if(j.low)j.ctrl.abort()
 for(const [path,img] of pool)if(!img.isConnected){
   release36(img);pool.delete(path)
   for(const [id,u] of modern36)if(u===path)modern36.delete(id)
 }
})
addEventListener('offline',()=>{clearTimeout(previewTimer);for(const j of jobs.values())j.ctrl.abort();jobs.clear()})
const visits39=new Map()
function warm(k,current){
 clearTimeout(previewTimer)
 previewTimer=setTimeout(async()=>{
  await quiet175()
  if(festiveCounty39(k,edition16(k).art)&&[0,1,2,5,6,11,14,15].includes(edition16(k).art))return
  const list=prefs.saved,index=list.indexOf(k)
  if(index<0||current()!==k||document.hidden||blocked20||light18()||!navigator.onLine||moving175()||window.level30>=1||jobs.size)return
  if(pressure36||navigator.connection?.type==="cellular"||navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||""))return
  const nearby=[list[index+1],list[index-1]].filter(Boolean)
  const frequent=list.filter(id=>id!==k&&visits39.has(id)).sort((a,b)=>visits39.get(b)-visits39.get(a))[0]
  if(frequent)nearby.unshift(frequent)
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
 if([50,43,301,201,44,65,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,45,46,47,48,49,51,69,72,83,87,70,71,73,74,82,84,85,86,56,57,75,76,77,78,79,80,81,88,89,90,91,92,93,94,102,103,104,105,106,107,52,53,54,55,109,110,111,112,113,62,64,95,96,97,98,99,100,101,108,114,115,116,117,118,119,120,124,182,183,184,185,186,187,200,202,203,204,205,206,207,208,209,210,211,308,310,311,312,317,358,359,360,361,362,363,364,365,366,367,58,59,60,61,63,66,67,68,121,122,123,125,126,127,128,129,130,132,134,137,138,140,149,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,172,173,174,195,196,197,198,199,214,215,309,313,314,315,316,318,319,320,321,322,323,324,325,326,327,329,330,331,334,176,213,336,133,136,139,141,142,143,145,146,147,148,150,151,152,169,170,171,175,177,178,179,180,181,188,189,190,191,192,193,194,212,218,219,220,221,222,223,225,250,252,255,256,257,258,281,282,283,284,285,287,288,289,291,293,295,328,333,335,338,339,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,224,226,227,228,229,230,231,232,233,234,236,237,238,239,254,259,260,262,263,264,265,266,268,271,276,278,280,286,292,294,296,297,298,299,300,302,303,307,131,135,144,216,217,235,240,241,242,243,244,245,246,247,248,249,251,253,261,267,269,270,272,273,274,275,277,279,290,304,305,306,332,337,340].includes(i))return null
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
 paintAgain=(minute=m)=>window.art34(original,k,sky,rise,set,minute,theme,active,special)
 frame35=requestAnimationFrame(()=>{
 if(document.hidden||blocked20)return
 if(selected!==k){
  for(const job of jobs.values())if(job.low&&!job.ctrl.signal.aborted&&job!==jobs.get(scene37(i)))job.ctrl.abort()
  clearTimeout(previewTimer)
  selected=k
  if(prefs.saved.includes(k))visits39.set(k,(visits39.get(k)||0)+1)
 }
 if(active()!==k)return
 const box=document.querySelector(selector)
 let edition39=special?edition16(k):null
 if(edition39&&[3,7,8,9,10,12,13].includes(edition39.art))edition39=null
 if(edition39&&[0,1,2,5,6,11,14,15].includes(edition39.art)&&(!festiveCounty39(k,edition39.art)||(edition39.art===15&&m<=set+30)))edition39=null
 if(box&&edition39&&![0,1,2,5,6,11,14,15].includes(edition39.art)){table.delete(box);box.querySelectorAll('.art34,.under34').forEach(n=>n.remove());return}
 if(edition39)key+='|festival-'+edition39.art+'-'+edition39.local
 if(box)key+='|'+Math.floor(m/30)+'|'+Math.floor((Date.now()+28800000)/86400000)+'|'+box.clientWidth+'|'+box.clientHeight
 if(!box||box.offsetWidth<1||box.querySelector('.art34')?.dataset.frame===key&&table.get(box)===key)return
 table.set(box,key)
 if(box.querySelector('.art34')?.dataset.id!==k)box.querySelectorAll('.art34,.under34').forEach(n=>n.remove())
 const {rain,fog,cloud,grey,wind,cold,storm,isNight,phase}=weather34(sky,rise,set,m)
 light34=phase
 const county39=String(k).slice(0,5)
 const selection39=edition39&&(extended39[k]?.[edition39.art]?extended39[k]:extended39[county39]);const base39=edition39?selection39?.base??({"10004":"10004090","10005":"10005130","10007":"10007010","10009":"10009060","10017":"10017010","10018":"10018010","63000":"63000020","65000":"65000100","66000":"66000060","68000":"68000030"})[county39]:k
 const im=plate(rows[base39]??i),newArt=document.createElement('div')
 newArt.className='art34';newArt.setAttribute('aria-hidden','true');newArt.dataset.frame=key;newArt.dataset.wx=sky;newArt.dataset.id=k
 const light=['white','paper'].includes(document.documentElement.dataset.theme||localStorage.getItem('huatan.theme5')||theme)
 const eveFile39=edition39&&selection39?.[edition39.art]?selection39[edition39.art][Number(isNight)]:edition39?.art===0?({"10004":["atlas35-814-60185266248a5145.webp","atlas35-824-4b108db2149b08e9.webp"],"10005":["atlas35-815-c82943b5ac0c5a7f.webp","atlas35-825-8b6951d8269aa000.webp"],"10007":["atlas35-817-85f12bf262868ff9.webp","atlas35-827-a65a939e30e2afaa.webp"],"10009":["atlas35-818-dc9a04ed7da97b22.webp","atlas35-828-beb5242e62af9ec5.webp"],"10017":["atlas35-811-e7ea2a53c61b0cfe.webp","atlas35-821-29fb652f46320423.webp"],"10018":["atlas35-813-14c58895fafc96f3.webp","atlas35-823-6d6f75a683ca3f3f.webp"],"63000":["atlas35-809-13d77c7ce621251d.webp","atlas35-819-3c9870831188cba0.webp"],"65000":["atlas35-810-50fbf15e02c4d27f.webp","atlas35-820-53d3ad4363052b7f.webp"],"66000":["atlas35-816-f0d123ff3d47aea5.webp","atlas35-826-be5c75c398aad2ef.webp"],"68000":["atlas35-812-d10bbad265a2ebea.webp","atlas35-822-fd1ce09699516f7c.webp"]})[county39][Number(isNight)]:edition39?.art===2?({"10004":["atlas35-794-1b689037c8c23648.webp","atlas35-804-3f8029fa8afdea89.webp"],"10005":["atlas35-795-b39646330dfe55d7.webp","atlas35-805-076dda7817e1f615.webp"],"10007":["atlas35-797-4e190d1dbc658115.webp","atlas35-807-49f13c04e14bcf7d.webp"],"10009":["atlas35-798-94b8cf2d05e8b411.webp","atlas35-808-f1d8742e1baab0d2.webp"],"10017":["atlas35-791-54fe756f2e8b79e9.webp","atlas35-801-98448515f63cce5a.webp"],"10018":["atlas35-793-b921cf2bc5935e6c.webp","atlas35-803-c9a8f6837f2bfa6f.webp"],"63000":["atlas35-789-d39bf855d6d3d386.webp","atlas35-799-4272554ad8fbe39e.webp"],"65000":["atlas35-790-839b7c55dc44cbe3.webp","atlas35-800-46744163fa341c65.webp"],"66000":["atlas35-796-c04a0f9bd7bf9043.webp","atlas35-806-6ab3e27bd4c7b6ff.webp"],"68000":["atlas35-792-4336aa5f9a03654d.webp","atlas35-802-9e5b1c21c1c53818.webp"]})[county39][Number(isNight)]:edition39?.art===6?({"10004":["atlas35-774-8f7734725846c3e0.webp","atlas35-784-15cc28b680d9623e.webp"],"10005":["atlas35-775-d8dda2face726ad4.webp","atlas35-785-b1b7fb6f79f6c97a.webp"],"10007":["atlas35-777-068ee27aa5cbf316.webp","atlas35-787-d57c01f7b92d4547.webp"],"10009":["atlas35-778-0e8dc5d375a26c04.webp","atlas35-788-48fa6ab857e53b08.webp"],"10017":["atlas35-771-e76fbe92c00ccb61.webp","atlas35-781-2bc8f96bb3b7311e.webp"],"10018":["atlas35-773-45c8be81a3439217.webp","atlas35-783-e6af32f8a7a47cf2.webp"],"63000":["atlas35-769-2ff4e146f2aa229a.webp","atlas35-779-0d75bafaf1c94505.webp"],"65000":["atlas35-770-2ee3b2108f826c9b.webp","atlas35-780-121794cbfc1c0a1e.webp"],"66000":["atlas35-776-95150d0e1b85c728.webp","atlas35-786-d596cd8f7bbaaea1.webp"],"68000":["atlas35-772-537bf9fa07708038.webp","atlas35-782-82505eb9a90f6925.webp"]})[county39][Number(isNight)]:edition39?.art===1?({"10004":["atlas35-754-52f8fe99aeb32b36.webp","atlas35-764-5d91cfbe427a84cf.webp"],"10005":["atlas35-755-3fbb8a154cb6b687.webp","atlas35-765-d07a853870aaf8fb.webp"],"10007":["atlas35-757-bec83b50e33d794f.webp","atlas35-767-be25e63b3aee1e77.webp"],"10009":["atlas35-758-5935e1b3e4efd2c4.webp","atlas35-768-83c139d80b0f1f29.webp"],"10017":["atlas35-751-e86b46070789ec3c.webp","atlas35-761-9c20dce25d6d12ff.webp"],"10018":["atlas35-753-70c68359b9b5dec2.webp","atlas35-763-e7d161a0bbc9ca24.webp"],"63000":["atlas35-749-4ea7411d2d187022.webp","atlas35-759-4ef8c869d7c8e564.webp"],"65000":["atlas35-750-469fc7e1dee8451a.webp","atlas35-760-32e1f82894820a53.webp"],"66000":["atlas35-756-73c5b69001cfacde.webp","atlas35-766-3c3e9f227bccc7b3.webp"],"68000":["atlas35-752-9b5cd9c526880323.webp","atlas35-762-2cffac125a4d0c23.webp"]})[county39][Number(isNight)]:edition39?.art===5&&!isNight?{"10004":"atlas35-745-f1aeeacfd3e2e93a.webp","10005":"atlas35-746-d53279edbd1647d2.webp","10007":"atlas35-739-fcd94ca0f3d29236.webp","10009":"atlas35-748-521684c33999d849.webp","10017":"atlas35-742-2e2db4bda4d5a4f9.webp","10018":"atlas35-744-c9240e24432baffb.webp","63000":"atlas35-740-01c7821f89b8241c.webp","65000":"atlas35-741-af6cdea8b9eafc77.webp","66000":"atlas35-747-34389c40ddaa7cfb.webp","68000":"atlas35-743-e9164213a4a89826.webp"}[county39]:edition39?.art===15&&isNight&&{"10007":"atlas35-737-44292774d75a29a1.webp","63000":"atlas35-738-44426025d542ec0a.webp"}[String(k).slice(0,5)]
 if(eveFile39)im.dataset.path="/"+eveFile39
 const path=im.dataset.path
 for(const [p,job] of jobs)if(p!==path){job.ctrl.abort();jobs.delete(p)}
 newArt.dataset.phase=isNight?'night':'day'
 newArt.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:hidden;z-index:1'
 const saturation=storm ? .29 : rain||fog ? .4 : grey ? .53 : cloud ? .68 : isNight ? (light ? .7 : .72) : light ? .9 : .8
 const brightness=isNight?(light?.96:.82):(light?1:.94)
 const clear39=!rain&&!grey&&!fog&&!cloud
 im.style.setProperty('filter',(clear39||matchMedia('(max-width:850px)').matches)?'none':'saturate('+saturation+') brightness('+brightness+')','important')
 newArt.append(im)
 const mist=document.createElement('div')
 mist.className='veil36'
 mist.style.cssText='position:absolute;inset:0;background:'+(fog?(isNight?'#a8c1cc42':'#e2eaef69'):storm?'#45577842':rain?'#60799129':grey?'#8d9eae21':phase===3?'#fb9b562a':phase===1?'#ffd89919':'transparent')
 if(rain)mist.innerHTML='<svg width="100%" height="100%" viewBox="0 0 460 300" preserveAspectRatio="none"><g stroke="#ebf5ff" opacity=".5"><path d="'+Array.from({length:28},(_,j)=>'M'+j*93%460+' '+(j*j*17+j*53)%300+(storm?'l-6 14':'l-3 8')).join(' ')+'"/></g></svg>'
 // Static, continuous sky washes only. Leave landmarks and foreground untouched.
 
 const tint=rain||fog||grey?'#879bab16':isNight?(m>1320||m<rise-75?'#0e1a3626':m<rise?'#52689e1c':'#39477b12'):phase===1?'#ffc98926':phase===3?'#db91a526':m<660?'#77baf21a':m<840?'#fffbea13':m<960?'#f8cb9219':'#ffa57f1e'
 mist.style.zIndex='3'
 mist.style.backgroundColor='transparent'
 const air39=clear39&&!light&&phase===2?(m<660?'#254b6828':m<840?'#15294124':'#744c4521'):fog?'#c3d4df8a':storm?'#253a5685':rain?'#7999b855':grey?'#9babb839':cloud?'#d2e1ea25':tint
 mist.style.backgroundImage='linear-gradient(174deg,'+air39+',transparent '+(rain||grey||fog?'83%':'50%')+')'
 if(isNight){
   const lunar=lunar38(i,grey||rain||fog)
   if(lunar)newArt.append(lunar)
 }
 if(eveFile39&&isNight)mist.style.backgroundImage="radial-gradient(ellipse 28% 22% at 50% 29%,#041437b0,transparent)"
 newArt.append(mist)
 if(edition39){
   newArt.dataset.festival=edition39.art
   newArt.dataset.base=base39

 }
 const stampRender=epoch
 const valid=()=>stampRender===epoch&&!blocked20&&!document.hidden&&active()===k&&box.isConnected&&table.get(box)===key
 const render=async()=>{
  try{
   if(!pool.has(path)&&!jobs.has(path)&&k!=='10007080')await new Promise(done=>requestAnimationFrame(done))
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
   if(!ready.isConnected&&ready.complete&&ready.naturalWidth){
    ready.alt='';ready.className='plate';ready.dataset.path=path
    ready.style.cssText=im.style.cssText
    im.replaceWith(ready)
   }else{
    im.src=ready.src
   if(!im.complete||!im.naturalWidth)await im.decode()
   }
   }
   if(!valid()||!newArt.querySelector('img.plate')?.naturalWidth)return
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





