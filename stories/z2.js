export default {
  id: 'z2',
  book: 'zombie',
  title: '哼歌的島',
  sub: 'The Humming Island',
  blurb: '島上的灰色黴菌會唱歌。聽過那首歌的人，都會跟著哼。',
  en: { title: 'The Humming Island', blurb: 'The grey mould on the island sings. Anyone who hears its song starts humming along.' },
  pages: [
    {
      text: '船長把我們放在碼頭上，就急著發動引擎。「後天清晨六點，我準時來接。」他看了一眼島上的樹林，又補了一句：「天一亮就要上船，我不等人。」\n\n這是六年級的科學營，地點在一座叫「鷗嘴島」的小島。全島只有一座燈塔、一排木屋，還有北邊那棟廢棄了二十年的海洋研究站。\n\n我最好的朋友小魚站在我旁邊，指著天空：「阿哲，你看，沒有海鷗。」\n\n我抬頭。真的。一座叫鷗嘴島的島，天上一隻鳥都沒有。\n\n大偉把背包甩上肩膀：「管他的，有烤肉就好。」\n\n船開走了。引擎聲消失以後，我才發現，這座島上連蟲叫都沒有。',
      en: {
        text: 'The captain dropped us on the pier and started the engine straight away. "Day after tomorrow, six a.m. sharp, I\'ll be back." He glanced at the trees on the island and added, "Be on board at first light. I don\'t wait for anyone."\n\nIt was the Grade Six science camp, on a little island called Gull\'s Beak. The whole island had one lighthouse, one row of wooden cabins, and, up north, an ocean research station that had been empty for twenty years.\n\nMy best friend Yu stood beside me and pointed at the sky. "Zhe, look. No seagulls."\n\nI looked up. She was right. An island called Gull\'s Beak, and not a single bird in the sky.\n\nDawei swung his backpack onto his shoulder. "Who cares? As long as there\'s a barbecue."\n\nThe boat pulled away. Only when the engine noise faded did I notice there weren\'t even any insects buzzing on this island.',
      },
      scene: {
        bg: 'day',
        layers: [
          { p: 'lighthouse', x: 0.82, row: 0 },
          { p: 'rocks', x: 0.2, row: 1 },
          { p: 'boat', x: 0.55, row: 1 },
          { p: 'boy', x: 0.3, row: 2, c: '#3a7bd5' },
          { p: 'girl', x: 0.48, row: 2, c: '#e8c33a' },
          { p: 'boy', x: 0.7, row: 3, c: '#4caf50', s: 1.1 },
        ],
      },
    },
    {
      text: '帶隊的是大學生隊輔阿凱哥，笑起來有兩個酒窩，會彈吉他。晚上在營火旁，他收起了笑容。\n\n「規則只有一條。」他說，「北邊的研究站，不准去。屋頂會塌，地板會陷，二十年前那裡的人就是因為這樣才撤走的。」\n\n「那他們為什麼東西都沒帶走？」小魚問。\n\n阿凱哥愣了一下。火堆劈啪響了一聲。\n\n「誰跟你說他們沒帶走東西？」\n\n小魚指向樹林。從營地看得到研究站的窗戶，每一扇都還掛著窗簾。其中一扇的窗簾，在動。\n\n可是今晚，一點風都沒有。\n\n阿凱哥站起來，把吉他收進袋子裡。「去睡覺。」他沒有再笑。',
      en: {
        text: 'Our leader was Kai, a university student with two dimples when he smiled. He could play the guitar. But that night at the campfire, the smile went away.\n\n"There\'s only one rule," he said. "The research station up north is off limits. The roof could fall in. The floors could give way. That\'s why the people there left, twenty years ago."\n\n"Then why didn\'t they take their stuff with them?" Yu asked.\n\nKai froze. The fire gave a loud crack.\n\n"Who told you they didn\'t take their stuff?"\n\nYu pointed at the trees. From camp you could see the station\'s windows. Every one still had its curtains. One of those curtains was moving.\n\nBut there was no wind at all that night.\n\nKai stood up and zipped his guitar into its bag. "Bed," he said. He didn\'t smile again.',
      },
      scene: {
        bg: 'night',
        layers: [
          { p: 'pinetrees', x: 0.3, row: 0 },
          { p: 'ruins', x: 0.8, row: 0 },
          { p: 'tent', x: 0.18, row: 1 },
          { p: 'campfire', x: 0.5, row: 2 },
          { p: 'teacher', x: 0.32, row: 2, c: '#f08a24' },
          { p: 'girl', x: 0.66, row: 3, c: '#e8c33a' },
          { p: 'boy', x: 0.8, row: 3, c: '#3a7bd5' },
        ],
      },
    },
    {
      text: '半夜，大偉把我搖醒。「敢不敢去？拍一張照就回來。」\n\n我應該說不敢的。可是小魚已經在穿鞋了。\n\n研究站的門沒鎖。手電筒一照進去，我們三個同時停住。牆上長滿了灰色的東西，像毛，又像很細很細的頭髮，從天花板垂下來，在光裡微微晃動。空氣甜甜的，像放太久的麵包。\n\n「是黴菌。」小魚小聲說，「別碰。」\n\n走廊盡頭是實驗室。桌前坐著一個穿白袍的人，背對我們，全身蓋著那層灰毛，像一尊蓋了布的雕像。\n\n大偉舉高手電筒：「哈囉？」\n\n沒有回答。只有一個很輕的聲音，從那個人身上傳出來。\n\n嗯——嗯嗯——嗯。\n\n它在哼歌。',
      after: '它的頭猛然轉了過來！灰毛「噗」地炸開，一大團灰霧撲上我們的臉，又甜又嗆。',
      fx: 'dark',
      en: {
        text: 'In the middle of the night, Dawei shook me awake. "Dare you. One photo and we come straight back."\n\nI should have said no. But Yu was already putting on her shoes.\n\nThe station door wasn\'t locked. The moment our flashlight shone inside, all three of us stopped dead. The walls were covered in grey stuff. It looked like fur, or very, very fine hair, hanging from the ceiling and swaying gently in the light. The air smelled sweet, like bread left out too long.\n\n"It\'s mould," Yu whispered. "Don\'t touch it."\n\nAt the end of the hall was a lab. Someone in a white coat sat at the desk with their back to us, completely covered in that grey fur, like a statue under a sheet.\n\nDawei raised the flashlight. "Hello?"\n\nNo answer. Just a very soft sound, coming from the figure.\n\nMmm, mm-mm, mmm.\n\nIt was humming.',
        after: 'Its head snapped around! The grey fur burst with a soft puff, and a huge cloud of grey dust hit us in the face, sweet and choking.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'web', x: 0.12, row: 0 },
          { p: 'table', x: 0.62, row: 1 },
          { p: 'flashlight', x: 0.32, row: 2 },
          { p: 'boy', x: 0.2, row: 3, c: '#4caf50' },
          { p: 'zombie', x: 0.62, row: 2, pop: true, c: '#cfcfcf' },
        ],
      },
    },
    {
      text: '我們一路跑回營地，在門口撞上阿凱哥。他拿著手電筒，臉色發白，頭髮上、肩膀上，全沾著灰色的粉。\n\n「你們跑去研究站了？」他咳了兩聲，咳出一小團灰。「回去睡覺。明天再說。」\n\n第二天早上，沒有人罵我們。阿凱哥在廚房煎荷包蛋，看起來很正常。\n\n只是他一直在哼歌。\n\n嗯——嗯嗯——嗯。\n\n四個音，像某首兒歌的開頭，可是永遠只有開頭，唱不下去。哼完，停一下，又從頭開始。鍋裡的蛋焦了，冒出黑煙，他還在哼。\n\n「阿凱哥，」小魚說，「你的蛋。」\n\n他轉過頭，笑了。兩個酒窩都在。\n\n「什麼蛋？」',
      en: {
        text: 'We ran all the way back to camp and crashed into Kai at the gate. He was holding a flashlight. His face was white, and his hair and shoulders were covered in grey powder.\n\n"You went to the station?" He coughed twice and coughed up a little puff of grey. "Go to bed. We\'ll talk tomorrow."\n\nNext morning, nobody told us off. Kai was frying eggs in the kitchen, looking completely normal.\n\nExcept he wouldn\'t stop humming.\n\nMmm, mm-mm, mmm.\n\nFour notes, like the start of some nursery song, but only ever the start, never the rest. He\'d finish, pause, then start again. The eggs in the pan burned black and began to smoke, and still he hummed.\n\n"Kai," Yu said. "Your eggs."\n\nHe turned and smiled. Both dimples were there.\n\n"What eggs?"',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'window', x: 0.2, row: 0 },
          { p: 'fridge', x: 0.82, row: 0 },
          { p: 'table', x: 0.5, row: 1 },
          { p: 'teacher', x: 0.55, row: 2, c: '#f08a24' },
          { p: 'girl', x: 0.22, row: 3, c: '#e8c33a' },
          { p: 'boy', x: 0.8, row: 3, c: '#3a7bd5' },
        ],
      },
    },
    {
      text: '小魚從外套口袋掏出一本又濕又皺的筆記本。「我昨天在實驗室順手拿的。」\n\n封面寫著：鷗嘴島研究站，觀察日誌。最後幾頁的字越來越歪。\n\n「第一天：它們開始哼歌。所有人哼的都是同一首。沒有人學過這首歌。」\n\n「第二天：它們不再眨眼。」\n\n「第三天：它們會走向有人的地方。」\n\n最後一行，字大到把紙都劃破了：「不要讓它們聽見你的聲音。」\n\n我們三個抬起頭。窗外，阿凱哥站在營火的灰燼旁邊，看著大海。整整一個下午，我都在偷偷數。\n\n他一次都沒有眨眼。\n\n風吹起沙子，打在他臉上。他連眼皮都沒有動一下。',
      en: {
        text: 'Yu pulled a damp, crumpled notebook out of her jacket pocket. "I grabbed it in the lab last night."\n\nThe cover said: Gull\'s Beak Research Station, Observation Log. On the last few pages, the handwriting got shakier and shakier.\n\n"Day One: They start humming. They all hum the same song. None of them ever learned it."\n\n"Day Two: They stop blinking."\n\n"Day Three: They walk toward wherever there are people."\n\nThe last line was written so hard it tore the paper: "DON\'T LET THEM HEAR YOUR VOICE."\n\nThe three of us looked up. Outside the window, Kai stood by the ashes of the campfire, staring at the sea. I\'d been secretly counting all afternoon.\n\nHe hadn\'t blinked once.\n\nThe wind blew sand into his face. His eyelids didn\'t even twitch.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'bookshelf', x: 0.15, row: 0 },
          { p: 'window', x: 0.78, row: 0 },
          { p: 'teacher', x: 0.78, row: 1, s: 0.6, c: '#f08a24' },
          { p: 'desk', x: 0.45, row: 1 },
          { p: 'girl', x: 0.38, row: 2, c: '#e8c33a' },
          { p: 'boy', x: 0.58, row: 3, c: '#3a7bd5' },
        ],
      },
    },
    {
      text: '到了晚上，哼歌的不只阿凱哥。\n\n隔壁帳篷的阿芳在哼。廚房裡的王老師一邊洗碗一邊哼。連最吵的那群男生也坐在營火邊，盯著火，嗯——嗯嗯——嗯，聲音整整齊齊，像排練過。\n\n手機沒有訊號。無線電的電池不見了。\n\n我們三個擠進同一頂帳篷，誰都不敢睡。大偉小聲數著：「還有九個小時，船就來了。」\n\n半夜兩點，外面的哼歌聲停了。整座島安靜得聽得見海浪。\n\n然後，帳篷的拉鍊，自己動了。\n\n嘶——一格。嘶——又一格。\n\n小魚抓住我的手臂，指甲掐進我的肉裡。我們三個一動也不敢動，連呼吸都憋住了。\n\n拉開的縫裡，有一張臉。',
      after: '是阿凱哥。他把臉擠進縫裡，眼睛睜得好大、好乾，一下都不眨。「找到你們了。」',
      fx: 'heartbeat',
      en: {
        text: 'By evening, Kai wasn\'t the only one humming.\n\nFang in the next tent was humming. Ms. Wang was humming as she washed dishes in the kitchen. Even the loudest boys in our class sat around the fire, staring into it. Mmm, mm-mm, mmm. All perfectly together, like they\'d rehearsed.\n\nNo phone signal. The radio\'s batteries had vanished.\n\nThe three of us squeezed into one tent. Nobody dared to sleep. Dawei whispered the countdown: "Nine more hours till the boat."\n\nAt two in the morning, the humming outside stopped. The island was so quiet we could hear the waves.\n\nThen the tent zip began to move by itself.\n\nZzzt, one notch. Zzzt, another.\n\nYu grabbed my arm, her nails digging in. None of us moved. We held our breath.\n\nIn the gap, there was a face.',
        after: 'It was Kai. He pushed his face through the gap, eyes huge and dry, not blinking once. "Found you."',
      },
      scene: {
        bg: 'night',
        layers: [
          { p: 'pinetrees', x: 0.5, row: 0 },
          { p: 'campfire', x: 0.15, row: 1 },
          { p: 'tent', x: 0.55, row: 1, s: 1.3 },
          { p: 'zombie', x: 0.55, row: 3, pop: true, c: '#f08a24' },
        ],
      },
    },
    {
      text: '我們從帳篷後面割開一個洞，滾進草叢。\n\n營地全變了。那些同學站成一圈，臉朝著我們的帳篷，然後同時轉過頭來。沒有一個人眨眼。\n\n「跑！」\n\n我們往燈塔跑。身後傳來王老師的聲音：「孩子們，這邊！快！」她是少數還沒開始哼歌的人，她舉著手電筒從廚房衝出來，要幫我們擋住他們——\n\n光柱晃了一下。\n\n一圈人影圍住了她。\n\n手電筒掉進草裡，滾了兩圈，光照著天空。王老師喊了一聲，很短。接著是哼歌聲，一個接一個，把她的聲音蓋了過去。\n\n我們沒有回頭。可是我到現在都還記得，那支手電筒一直亮著，一直亮著。',
      fx: 'lightning',
      en: {
        text: 'We cut a hole in the back of the tent and rolled out into the long grass.\n\nThe camp had changed. Our classmates stood in a circle, facing our tent. Then all at once, they turned their heads toward us. Not one of them blinked.\n\n"RUN!"\n\nWe ran for the lighthouse. Behind us, Ms. Wang shouted, "Kids, this way! Quick!" She was one of the few who hadn\'t started humming. She ran out of the kitchen with a flashlight, trying to hold them back for us.\n\nThe beam wobbled.\n\nA ring of shadows closed around her.\n\nThe flashlight dropped into the grass, rolled twice, and pointed at the sky. Ms. Wang cried out once, very short. Then came the humming, one voice after another, until hers was gone.\n\nWe didn\'t look back. But I still remember that flashlight. It stayed on. It just stayed on.',
      },
      scene: {
        bg: 'storm',
        layers: [
          { p: 'cabin', x: 0.22, row: 0 },
          { p: 'horde', x: 0.62, row: 1 },
          { p: 'teacher', x: 0.5, row: 2, c: '#c0392b' },
          { p: 'flashlight', x: 0.35, row: 2 },
          { p: 'boy', x: 0.12, row: 3, c: '#3a7bd5', flip: true },
          { p: 'girl', x: 0.26, row: 3, c: '#e8c33a', flip: true },
        ],
      },
    },
    {
      text: '燈塔的鐵門很重，我們三個一起才推上。大偉找到一根鐵棍，插進門把。\n\n樓梯一圈一圈往上繞。爬到最上面，我們從窗戶往下看。營地的燈一盞一盞熄掉，只剩那支掉在草裡的手電筒。\n\n「四點半了。」大偉說，「六點，船就到。」\n\n小魚縮在角落，一直用袖子擦臉。我想起研究站裡，灰霧撲上來的時候，她站在最前面。\n\n「你還好嗎？」\n\n「很好啊。」她笑了一下。\n\n過了一會兒，黑暗裡，響起一個很輕、很輕的聲音。\n\n嗯——嗯嗯——\n\n聲音突然停住。小魚用雙手摀住自己的嘴，眼淚掉了下來。\n\n「不是我。」她說，「不是我在哼。」',
      fx: 'whisper',
      en: {
        text: 'The lighthouse\'s iron door was so heavy it took all three of us to shut it. Dawei found an iron bar and jammed it through the handle.\n\nThe stairs wound round and round, up and up. At the top, we looked down from the window. The camp lights went out one by one, until only the flashlight in the grass was left.\n\n"Four-thirty," Dawei said. "Boat\'s here at six."\n\nYu curled up in the corner, wiping her face with her sleeve again and again. I remembered the station. When the grey dust hit us, she\'d been standing in front.\n\n"Are you okay?"\n\n"I\'m fine." She gave a little smile.\n\nA while later, in the dark, there came a very soft, very quiet sound.\n\nMmm, mm-mm...\n\nIt cut off. Yu clapped both hands over her mouth, and tears ran down her face.\n\n"It\'s not me," she said. "I\'m not the one humming."',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'stairs', x: 0.2, row: 0 },
          { p: 'window', x: 0.72, row: 0 },
          { p: 'lantern', x: 0.5, row: 1 },
          { p: 'boy', x: 0.62, row: 2, c: '#3a7bd5' },
          { p: 'girl', x: 0.32, row: 3, c: '#e8c33a' },
          { p: 'boy', x: 0.82, row: 3, c: '#4caf50' },
        ],
      },
    },
    {
      text: '五點。鐵門那邊傳來聲音。\n\n咚。\n\n咚。\n\n不是敲門，是有人用頭在撞。一下，一下，很慢，很有耐心。\n\n然後是哼歌。不是一個人，是很多人貼著鐵門，嗯——嗯嗯——嗯，聲音順著樓梯一圈一圈爬上來，在我們頭頂迴盪。\n\n「鐵棍撐得住。」大偉說，聲音在發抖，「撐得住。」\n\n撞門聲停了。燈塔裡安靜下來。\n\n「走了嗎？」小魚問。\n\n我探頭往樓梯下面看。黑漆漆的螺旋，什麼都看不見。\n\n可是我聽到了——不是在門外，是在樓梯上。一階，一階，濕濕的腳步，正往上走。\n\n燈塔還有一扇後門。我們都忘了。\n\n腳步聲停在最後一個轉角。',
      after: '阿凱哥從樓梯轉角撲了上來！他的嘴張得好大，灰色的粉一團一團從裡面湧出來。',
      fx: 'shake',
      en: {
        text: 'Five o\'clock. A sound came from the iron door.\n\nThud.\n\nThud.\n\nNot knocking. Someone was hitting it with their head. Once. Once again. Very slowly. Very patiently.\n\nThen came the humming. Not one voice, but many, pressed against the door. Mmm, mm-mm, mmm. The sound crawled up the stairs, round and round, echoing over our heads.\n\n"The bar will hold," Dawei said, his voice shaking. "It\'ll hold."\n\nThe thudding stopped. The lighthouse went quiet.\n\n"Are they gone?" Yu asked.\n\nI leaned over and looked down the stairs. A pitch-black spiral. I couldn\'t see a thing.\n\nBut I could hear it. Not outside the door. On the stairs. One step, then another. Wet footsteps, coming up.\n\nThe lighthouse had a back door. We\'d all forgotten.\n\nThe footsteps stopped at the last bend.',
        after: 'Kai burst around the corner and lunged at us! His mouth gaped wide, and grey powder poured out of it in clouds.',
      },
      scene: {
        bg: 'cellar',
        layers: [
          { p: 'stairs', x: 0.5, row: 0, s: 1.2 },
          { p: 'lantern', x: 0.18, row: 1 },
          { p: 'boy', x: 0.15, row: 3, c: '#4caf50' },
          { p: 'girl', x: 0.85, row: 3, c: '#e8c33a', flip: true },
          { p: 'zombie', x: 0.5, row: 2, pop: true, c: '#f08a24' },
        ],
      },
    },
    {
      text: '大偉抓起牆上的滅火器，閉著眼睛猛噴。白霧炸開，阿凱哥往後一仰，整個人從樓梯滾了下去，一路撞著鐵欄杆，咚咚咚咚，然後就沒有聲音了。\n\n我們跨過他。我不敢看他的臉。他躺在樓梯底下，眼睛還睜著，嘴唇還在動。嗯——嗯嗯——\n\n後門開著。我們衝進樹林。天空開始變成深藍色，碼頭就在樹林另一頭。\n\n樹林裡很安靜。太安靜了。沒有蟲叫，沒有風，只有我們的喘氣聲，和踩斷樹枝的聲音。\n\n小魚跑在最後面，越跑越慢。\n\n「小魚，快點！」\n\n「我在跑……」她說，「可是地上，好像有東西……」\n\n我低頭。落葉底下，那層灰毛一路鋪進樹林深處。',
      after: '落葉炸開，一隻灰色的手抓住了小魚的腳踝！是阿芳——她趴在地上，一直在等我們。',
      en: {
        text: 'Dawei grabbed the fire extinguisher off the wall, shut his eyes and sprayed. White foam exploded everywhere. Kai reeled backwards and fell down the stairs, banging against the iron railing all the way, thud-thud-thud-thud. Then nothing.\n\nWe stepped over him. I didn\'t dare look at his face. He lay at the bottom of the stairs, eyes still open, lips still moving. Mmm, mm-mm...\n\nThe back door was open. We plunged into the forest. The sky was turning deep blue. The pier was on the other side of the trees.\n\nThe forest was quiet. Too quiet. No insects, no wind, only our panting and the snap of twigs under our feet.\n\nYu was at the back, getting slower and slower.\n\n"Yu, hurry!"\n\n"I\'m running..." she said. "But there\'s something on the ground..."\n\nI looked down. Under the dead leaves, that grey fur stretched all the way into the forest.',
        after: 'The leaves exploded, and a grey hand grabbed Yu\'s ankle! It was Fang. She\'d been lying flat on the ground, waiting for us.',
      },
      scene: {
        bg: 'forest',
        layers: [
          { p: 'pinetrees', x: 0.5, row: 0 },
          { p: 'deadtree', x: 0.15, row: 1 },
          { p: 'bushes', x: 0.82, row: 1 },
          { p: 'girl', x: 0.45, row: 2, c: '#e8c33a' },
          { p: 'boy', x: 0.72, row: 3, c: '#3a7bd5' },
          { p: 'crawler', x: 0.3, row: 3, pop: true },
        ],
      },
    },
    {
      text: '我抓住小魚的手，大偉一腳踢開那隻手。阿芳沒有叫，只是繼續哼歌，慢慢地爬，慢慢地跟。\n\n我們衝出樹林，躲到碼頭邊的大石頭後面。五點四十分。海面上一片灰白，還看不到船。\n\n小魚靠著石頭喘氣。我轉頭看她，想說「沒事了」。\n\n那句話卡在我喉嚨裡。\n\n天越來越亮，我看得很清楚。她的眼睛睜著，眼白上有一點一點的灰，像沾了灰塵的玻璃。\n\n我盯著她。一秒，兩秒，十秒，三十秒。\n\n她沒有眨眼。\n\n「阿哲，」她說，聲音很平靜，「你在數，對不對？」\n\n我說不出話。\n\n「我也在數。」她說，「我已經想不起來，眨眼要怎麼做了。」',
      en: {
        text: 'I grabbed Yu\'s hand, and Dawei kicked the grey hand away. Fang didn\'t scream. She just kept humming, crawling slowly, following slowly.\n\nWe burst out of the forest and hid behind the big rocks by the pier. Five-forty. The sea was a pale grey. No boat yet.\n\nYu leaned against a rock to catch her breath. I turned to tell her, "We\'re safe now."\n\nThe words got stuck in my throat.\n\nIt was getting lighter, and I could see clearly. Her eyes were wide open, and the whites were speckled with grey, like glass covered in dust.\n\nI stared at her. One second, two, ten, thirty.\n\nShe didn\'t blink.\n\n"Zhe," she said, very calmly. "You\'re counting, aren\'t you?"\n\nI couldn\'t speak.\n\n"I\'m counting too," she said. "I can\'t remember how to blink anymore."',
      },
      scene: {
        bg: 'fog',
        layers: [
          { p: 'bushes', x: 0.15, row: 0 },
          { p: 'rocks', x: 0.55, row: 1, s: 1.3 },
          { p: 'girl', x: 0.4, row: 2, c: '#e8c33a' },
          { p: 'boy', x: 0.6, row: 2, c: '#3a7bd5', flip: true },
          { p: 'boy', x: 0.82, row: 3, c: '#4caf50' },
        ],
      },
    },
    {
      text: '六點整，引擎聲從霧裡傳來。船來了。\n\n船長一看到我們就大喊：「只有三個？其他人呢？」\n\n大偉跳上船。我拉著小魚往前走，可是她站住了，把手抽了回去。\n\n「我不能上去。」她說，「船上有船長，城裡有你媽媽，有好多好多人。筆記本上寫了，第三天，它們會走向有人的地方。」\n\n「我們可以去找醫生！一定有醫生——」\n\n「阿哲。」她的聲音還是她的聲音，「上國中以後，要幫我坐窗邊的位子喔。」\n\n她轉身，走回樹林的方向，站在碼頭和樹林中間，像一道門。\n\n船長拚命按喇叭，叫她上船。她沒有動。\n\n樹林邊，一個、兩個、十個人影，慢慢走了出來。',
      after: '幾十個不眨眼的孩子同時抬頭，對著船哼起歌。小魚站在最前面，張開雙臂——然後，她也開始哼了。',
      en: {
        text: 'Six o\'clock exactly. An engine rumbled out of the fog. The boat had come.\n\nThe captain saw us and shouted, "Only three? Where\'s everyone else?"\n\nDawei jumped on board. I pulled Yu forward, but she stopped and slid her hand out of mine.\n\n"I can\'t get on," she said. "There\'s the captain on the boat. There\'s your mum back in the city. There are so many people. The notebook said it. On Day Three, they walk toward wherever there are people."\n\n"We can find a doctor! There must be a doctor who..."\n\n"Zhe." Her voice was still her voice. "When we start junior high, save me the seat by the window, okay?"\n\nShe turned and walked back toward the trees, standing between the pier and the forest like a gate.\n\nThe captain leaned on his horn and yelled at her to get on. She didn\'t move.\n\nAt the edge of the forest, shapes came out slowly. One, two, ten.',
        after: 'Dozens of unblinking children lifted their heads together and hummed at the boat. Yu stood at the front, arms spread wide. And then she began to hum too.',
      },
      scene: {
        bg: 'fog',
        layers: [
          { p: 'pinetrees', x: 0.6, row: 0 },
          { p: 'boat', x: 0.18, row: 1 },
          { p: 'boy', x: 0.15, row: 3, c: '#3a7bd5' },
          { p: 'girl', x: 0.5, row: 2, c: '#e8c33a', flip: true },
          { p: 'horde', x: 0.75, row: 1, pop: true },
        ],
      },
    },
    {
      text: '船開了。我趴在船尾，看著碼頭越來越小。小魚沒有回頭。那群人影也沒有追過來，他們只是站著，面向大海，一動也不動，像一排插在岸邊的木樁。\n\n風把歌聲送過來，很遠，很細。\n\n嗯——嗯嗯——嗯。\n\n那天下午，海巡封鎖了鷗嘴島。新聞說是「研究站化學物質外洩」，營隊二十三個人，只有兩名學生生還。\n\n三天後，島上起了一場大火，燒了一整夜。\n\n沒有人告訴我火是怎麼燒起來的，也沒有人告訴我，燒完之後，他們在島上找到了什麼。\n\n我只知道，從那天起，大偉再也不肯跟我說話。每次在走廊遇到，他就低著頭快步走開。好像在怕我。',
      en: {
        text: 'The boat pulled away. I lay at the stern and watched the pier grow smaller. Yu didn\'t look back. The shapes didn\'t chase us either. They just stood there facing the sea, completely still, like a row of posts stuck in the shore.\n\nThe wind carried the song to us, far away and very thin.\n\nMmm, mm-mm, mmm.\n\nThat afternoon, the coast guard sealed off Gull\'s Beak Island. The news called it a "chemical leak at the research station." Of twenty-three people at the camp, only two students survived.\n\nThree days later, a fire broke out on the island. It burned all night.\n\nNobody told me how the fire started. Nobody told me what they found on the island after it burned out.\n\nAll I know is that from that day on, Dawei wouldn\'t talk to me. Whenever we passed in the hallway, he\'d duck his head and hurry away. Like he was scared of me.',
      },
      scene: {
        bg: 'dusk',
        layers: [
          { p: 'lighthouse', x: 0.82, row: 0 },
          { p: 'horde', x: 0.68, row: 1, s: 0.6 },
          { p: 'boat', x: 0.35, row: 2, s: 1.2 },
          { p: 'boy', x: 0.3, row: 3, c: '#3a7bd5' },
        ],
      },
    },
    {
      text: '上國中第一天，我坐在窗邊的位子。旁邊的位子是空的。\n\n晚上，我在房間寫功課。媽媽端了一盤芭樂進來，在門口停了一下。\n\n「你剛剛在哼什麼歌？」\n\n「我沒有哼歌啊。」\n\n「有啊。」媽媽笑著說，「哼了好久。四個音，一直重複。滿好聽的，是學校教的嗎？」\n\n我的筆停在半空中。\n\n媽媽把盤子放下，走出去，順手帶上門。門關上之前，我聽見她在走廊上，很輕很輕地，哼了起來。\n\n嗯——嗯嗯——嗯。\n\n四個音。剛好四個。跟島上那首，一模一樣。\n\n可是媽媽從來沒有去過鷗嘴島。她只是，在門外，聽我哼了一整個晚上。',
      en: {
        text: 'On the first day of junior high, I sat in the seat by the window. The seat next to mine was empty.\n\nThat night I was doing homework in my room. Mum brought in a plate of guava and stopped in the doorway.\n\n"What was that song you were humming just now?"\n\n"I wasn\'t humming."\n\n"Yes, you were," Mum laughed. "For ages. Four notes, over and over. It\'s pretty. Did you learn it at school?"\n\nMy pen froze in mid-air.\n\nMum put the plate down, went out and pulled the door shut behind her. Just before it closed, I heard her in the hallway, humming, very softly.\n\nMmm, mm-mm, mmm.\n\nFour notes. Exactly four. The same as the song on the island.\n\nBut Mum had never been to Gull\'s Beak Island. She\'d only been outside my door, listening to me hum all evening.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'window', x: 0.8, row: 0 },
          { p: 'bed', x: 0.25, row: 1 },
          { p: 'desk', x: 0.6, row: 2 },
          { p: 'boy', x: 0.62, row: 3, c: '#3a7bd5' },
          { p: 'mom', x: 0.15, row: 3, c: '#e07aa0' },
        ],
      },
    },
    {
      text: '我衝進浴室，鎖上門，打開水龍頭，拚命洗臉。\n\n不可能。灰霧撲上來的時候，我有閉氣。我記得我有閉氣。\n\n我抬起頭，看著鏡子。鏡子裡的男生臉色蒼白，頭髮滴著水。他看著我，我看著他。\n\n我想起燈塔裡那個很輕的哼歌聲。小魚摀著嘴，哭著說：「不是我。」\n\n她說的是真的。\n\n那天晚上在燈塔裡，哼歌的人，從來就不是她。\n\n我想起大偉在走廊上躲開我的樣子。他不是在怕那座島。他是在怕我。\n\n我開始數。一，二，三……五十……一百……兩百。\n\n水龍頭還在嘩嘩地流。鏡子裡的眼睛，乾乾的，亮亮的，一直張著。',
      after: '三百。我還是沒有眨眼。門外，媽媽的歌聲越來越近——而我發現，我正跟著她一起哼。',
      fx: 'dark',
      en: {
        text: 'I ran into the bathroom, locked the door, turned on the tap and scrubbed my face as hard as I could.\n\nImpossible. When the grey dust hit us, I held my breath. I remember holding my breath.\n\nI looked up into the mirror. The boy in the mirror was pale, his hair dripping. He looked at me. I looked at him.\n\nI remembered that soft humming in the lighthouse. Yu, hands over her mouth, crying, "It\'s not me."\n\nShe was telling the truth.\n\nThat night in the lighthouse, the one humming had never been her.\n\nI remembered Dawei dodging me in the hallway. He wasn\'t scared of the island. He was scared of me.\n\nI started counting. One, two, three... fifty... a hundred... two hundred.\n\nThe tap was still running. The eyes in the mirror were dry and shiny, and they stayed open.',
        after: 'Three hundred. I still haven\'t blinked. Outside the door, Mum\'s humming gets closer and closer. And I realise I\'m humming along with her.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'window', x: 0.15, row: 0 },
          { p: 'door', x: 0.85, row: 0 },
          { p: 'mirror', x: 0.5, row: 1, s: 1.2 },
          { p: 'boy', x: 0.45, row: 3, c: '#3a7bd5' },
          { p: 'eyes', x: 0.5, row: 2, pop: true },
        ],
      },
    },
  ],
};
