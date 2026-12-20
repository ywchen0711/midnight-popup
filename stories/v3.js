export default {
  id: 'v3',
  book: 'vampire',
  title: '五樓的時鐘婆婆',
  sub: 'The Clock Lady on the Fifth Floor',
  blurb: '樓上的婆婆幫忙照顧小孩。她照顧過的小孩，從來沒有長大。',
  en: { title: 'The Clock Lady on the Fifth Floor', blurb: 'The old lady upstairs looks after children. The children she looks after never grow up.' },
  pages: [
    {
      text: '我家住在一棟很舊的公寓四樓。樓梯間的燈總是一閃一閃，牆上貼滿發黃的廣告單，空氣裡有一股潮濕的霉味。頂樓的鐵門永遠鎖著，大人說上面什麼都沒有。\n\n爸媽每天都加班到很晚，所以放學後，我和六歲的妹妹小芸，要到五樓的汪婆婆家，等他們回來。媽媽說，汪婆婆在這棟樓住很久了，大家都放心。\n\n汪婆婆很瘦，頭髮全白，笑起來眼睛會瞇成一條線。她每次開門，第一句話都一樣：\n\n「來，進來。時間剛剛好。」\n\n她說話的時候，背後傳來好多好多的聲音。\n\n滴答。滴答。滴答。\n\n像是有一百顆心臟，在同一個房間裡跳。',
      en: {
        text: 'We lived on the fourth floor of a very old apartment building. The stairwell light was always flickering, the walls were covered in yellowed flyers, and the air smelled damp and mouldy. The iron door to the roof was always locked. The grown-ups said there was nothing up there.\n\nMom and Dad worked late every day, so after school, my six-year-old sister Yun and I went up to Granny Wang\'s place on the fifth floor to wait for them. Mom said Granny Wang had lived in the building for a long, long time, and everyone trusted her.\n\nGranny Wang was very thin, with snow-white hair, and when she smiled her eyes squeezed into little lines. Every time she opened the door, she said the same thing first:\n\n"Come in, come in. Right on time."\n\nAnd while she spoke, from behind her came lots and lots of sounds.\n\nTick. Tock. Tick. Tock.\n\nLike a hundred hearts beating in the same room.',
      },
      scene: {
        bg: 'dusk',
        layers: [
          { p: 'apartment', x: 0.5, row: 0 },
          { p: 'lamppost', x: 0.12, row: 1 },
          { p: 'bushes', x: 0.85, row: 1 },
          { p: 'oldwoman', x: 0.72, row: 2, c: '#8a8f99' },
          { p: 'boy', x: 0.35, row: 3, c: '#3a6fb0' },
          { p: 'girl', x: 0.5, row: 3, s: 0.8, c: '#e07aa0' },
        ],
      },
    },
    {
      text: '汪婆婆家的客廳，擺滿了落地鐘。高的、矮的、木頭的、黃銅的，我數過，一共二十七座。每一座的時間都不一樣，有的快，有的慢，沒有一座是準的，可是婆婆從來不調。\n\n牆上掛滿了黑白照片。照片裡都是小孩，穿著很舊很舊的衣服，排排站好，對著鏡頭笑。\n\n每一張照片裡，汪婆婆都站在孩子們後面。\n\n「這些都是我照顧過的孩子。」她摸摸小芸的頭，「每一個都好乖。」\n\n她的手很冰，像剛從冰箱裡拿出來。\n\n小芸咯咯笑。我卻發現一件奇怪的事——照片裡的婆婆，和現在一模一樣。連一條皺紋都沒有多。',
      en: {
        text: 'Granny Wang\'s living room was full of grandfather clocks. Tall ones, short ones, wooden ones, brass ones. I counted them once. Twenty-seven. Every one showed a different time. Some were fast, some were slow, and not one of them was right. But Granny never fixed them.\n\nThe walls were covered in black-and-white photos. They were all of children, in very old-fashioned clothes, standing in neat rows, smiling at the camera.\n\nIn every single photo, Granny Wang was standing behind the children.\n\n"These are all the children I\'ve looked after," she said, patting Yun\'s head. "Every one of them was so good."\n\nHer hand was cold, like it had just come out of the fridge.\n\nYun giggled. But I noticed something strange. The Granny in the photos looked exactly like the Granny standing in front of me. Not one wrinkle more.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'portrait', x: 0.5, row: 0 },
          { p: 'clock', x: 0.15, row: 1 },
          { p: 'clock', x: 0.85, row: 1, s: 1.1 },
          { p: 'oldwoman', x: 0.62, row: 2, c: '#8a8f99' },
          { p: 'girl', x: 0.45, row: 3, s: 0.8, c: '#e07aa0' },
          { p: 'boy', x: 0.28, row: 3, c: '#3a6fb0' },
        ],
      },
    },
    {
      text: '那個月，社區的貓一隻一隻不見了。先是巷口的小黑，再來是樓下雜貨店養的橘貓阿肥。電線桿上貼滿了尋貓啟事，被雨淋得皺巴巴的。雜貨店老闆說，晚上常常聽見頂樓有貓在叫，叫到一半，就突然停了。\n\n有一天晚上，我出門倒垃圾，樓梯間的燈又壞了。我打開手機的手電筒，一階一階往下走。光照到的地方，灰塵慢慢地飄。\n\n叮鈴。\n\n上面傳來一聲鈴鐺響。是阿肥項圈上的那顆鈴鐺，我認得那個聲音。可是阿肥已經不見三天了。\n\n叮鈴。叮鈴。\n\n聲音從五樓的方向傳來。我慢慢抬起頭，把手電筒往上照——',
      after: '黑暗裡，有一雙發亮的眼睛。汪婆婆蹲在樓梯頂端，懷裡抱著一團軟綿綿的橘色東西。她把手指放在嘴唇上：「噓——」',
      fx: 'dark',
      en: {
        text: 'That month, the neighborhood cats started disappearing one by one. First Blackie from the end of the alley. Then Chubby, the orange cat from the corner shop downstairs. The lampposts were covered in MISSING CAT posters, wrinkled from the rain. The shopkeeper said that at night he often heard a cat crying up on the roof. It would cry and cry, and then it would just stop.\n\nOne night I went out to take the trash down, and the stairwell light was broken again. I turned on my phone\'s flashlight and went down one step at a time. Dust floated slowly through the beam.\n\nJingle.\n\nA bell rang somewhere above me. It was the bell on Chubby\'s collar. I knew that sound. But Chubby had been missing for three days.\n\nJingle. Jingle.\n\nThe sound was coming from the fifth floor. Slowly I raised my head and pointed the light up the stairs.',
        after: 'In the dark, two eyes were glowing. Granny Wang was crouched at the top of the stairs, holding a soft orange bundle in her arms. She put a finger to her lips. "Shhh..."',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'stairs', x: 0.55, row: 0, s: 1.2 },
          { p: 'web', x: 0.12, row: 1 },
          { p: 'eyes', x: 0.6, row: 2, pop: true },
          { p: 'flashlight', x: 0.4, row: 3 },
          { p: 'boy', x: 0.25, row: 3, c: '#3a6fb0' },
        ],
      },
    },
    {
      text: '第二天，汪婆婆像沒事一樣，煮了一鍋綠豆湯給我們喝。\n\n我不敢喝。小芸喝了兩碗。\n\n接下來幾個禮拜，我一直偷偷觀察她。她臉上的皺紋，好像變淺了。原本灰白的頭髮，根部長出了一截黑色的新頭髮。她駝了好多年的背，也一天一天挺直起來。\n\n媽媽來接我們的時候，還笑著說：「汪婆婆，妳氣色越來越好耶！」\n\n「是啊。」婆婆看著小芸，「有小孩陪，人就年輕。」\n\n那天晚上，小芸躺在床上，哼著一首我沒聽過的歌：\n\n「睡吧睡吧，閉上眼，睡著了，就永遠不會長大……」\n\n「誰教妳的？」\n\n「婆婆呀。」',
      fx: 'whisper',
      en: {
        text: 'The next day, Granny Wang acted like nothing had happened. She made us a pot of sweet green bean soup.\n\nI didn\'t dare touch it. Yun had two bowls.\n\nFor the next few weeks, I watched her in secret. The wrinkles on her face seemed to be fading. At the roots of her grey-white hair, new black hair was growing in. Her back, which had been hunched for years, was getting straighter every day.\n\nWhen Mom came to pick us up, she even laughed and said, "Granny Wang, you\'re looking better and better!"\n\n"Oh, yes." Granny was looking at Yun. "Having children around keeps a person young."\n\nThat night, Yun lay in bed humming a song I\'d never heard before:\n\n"Sleep now, sleep now, close your eyes, fall asleep and you\'ll never, ever grow up..."\n\n"Who taught you that?"\n\n"Granny did."',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'window', x: 0.75, row: 0 },
          { p: 'mirror', x: 0.25, row: 1 },
          { p: 'bed', x: 0.6, row: 2 },
          { p: 'girl', x: 0.62, row: 2, s: 0.8, c: '#e07aa0' },
          { p: 'boy', x: 0.3, row: 3, c: '#3a6fb0' },
        ],
      },
    },
    {
      text: '三樓的陳伯伯是退休警察，每天坐在樓梯口泡茶。有一天，他把我叫過去，壓低了聲音。\n\n「阿凱，你們還去五樓？」\n\n我點點頭。\n\n陳伯伯盯著樓梯上方，臉色很難看。「我小時候就住這棟樓。那時候，五樓就住著一個姓汪的老太太。」\n\n「是……她媽媽嗎？」\n\n「不是。」陳伯伯搖頭，「就是她。一樣的臉，一樣的白頭髮。我那時候六歲，現在七十二歲了。」\n\n我全身的汗毛都豎了起來。\n\n「我有個同學，常常去她家玩。」陳伯伯的聲音在發抖，「後來，他就不見了。」\n\n他拍拍我的肩膀。「今天晚上九點，你下來找我。我給你看一樣東西。」',
      en: {
        text: 'Mr. Chen on the third floor was a retired policeman who sat at the bottom of the stairs every day making tea. One day he waved me over and lowered his voice.\n\n"Kai, are you two still going up to the fifth floor?"\n\nI nodded.\n\nMr. Chen stared up the stairs. His face looked terrible. "I grew up in this building. Back then, an old lady called Wang lived on the fifth floor."\n\n"Was that... her mom?"\n\n"No." Mr. Chen shook his head. "It was her. Same face. Same white hair. I was six years old. Now I\'m seventy-two."\n\nEvery hair on my arms stood up.\n\n"I had a friend who used to go and play at her place all the time." Mr. Chen\'s voice was shaking. "And then one day, he was gone."\n\nHe patted my shoulder. "Come down and find me tonight at nine. I\'ll show you something."',
      },
      scene: {
        bg: 'day',
        layers: [
          { p: 'apartment', x: 0.5, row: 0 },
          { p: 'townrow', x: 0.15, row: 1, s: 0.8 },
          { p: 'table', x: 0.55, row: 2 },
          { p: 'oldman', x: 0.7, row: 2, c: '#5b7a4a' },
          { p: 'boy', x: 0.35, row: 3, c: '#3a6fb0' },
        ],
      },
    },
    {
      text: '晚上九點，我偷偷溜下三樓。\n\n陳伯伯家的門沒有關，開著一條縫。\n\n「陳伯伯？」\n\n沒有人回答。電視開著，只有沙沙的雜訊。桌上的茶杯還在冒煙，旁邊放著一本打開的舊相簿。他的拖鞋整整齊齊擺在沙發前面，好像人才剛站起來，走開一下下而已。\n\n可是屋子裡沒有人。廁所沒有，陽台也沒有。\n\n滴答。\n\n我愣住了。陳伯伯家從來沒有時鐘，他說他最討厭那個聲音。\n\n滴答。滴答。\n\n聲音是從客廳角落傳來的，就在那片黑暗裡。很慢，很穩，像有人在數數。我把手機的光，慢慢轉過去——',
      after: '那裡多了一座落地鐘。玻璃門後面，鐘擺來回晃動，上面掛著陳伯伯的老花眼鏡。一下，一下，一下。',
      fx: 'heartbeat',
      en: {
        text: 'At nine o\'clock, I sneaked down to the third floor.\n\nMr. Chen\'s door wasn\'t shut. It was open just a crack.\n\n"Mr. Chen?"\n\nNo answer. The TV was on, showing nothing but hissing static. The teacup on the table was still steaming, next to an old photo album lying open. His slippers sat neatly in front of the sofa, as if he\'d just stood up and stepped away for a second.\n\nBut nobody was home. Not in the bathroom. Not on the balcony.\n\nTick.\n\nI froze. Mr. Chen never had clocks. He said he hated the sound.\n\nTick. Tock.\n\nThe sound came from the corner of the living room, right there in the dark. Slow and steady, like someone counting. I turned my phone light toward it, very slowly.',
        after: 'There was a grandfather clock there that hadn\'t been there before. Behind its glass door, the pendulum swung back and forth. Hanging from it were Mr. Chen\'s reading glasses. Swing. Swing. Swing.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'door', x: 0.15, row: 0 },
          { p: 'tv', x: 0.4, row: 1 },
          { p: 'table', x: 0.6, row: 2 },
          { p: 'clock', x: 0.82, row: 2, s: 1.2, pop: true },
          { p: 'phone', x: 0.35, row: 3 },
          { p: 'boy', x: 0.22, row: 3, c: '#3a6fb0' },
        ],
      },
    },
    {
      text: '陳伯伯再也沒有出現。警察來了又走，說老人家可能自己走失了。\n\n我把他那本相簿藏在書包裡。裡面有一張照片，背面寫著：民國四十二年，五樓。照片裡，一群孩子排排站，汪婆婆站在後面。\n\n一模一樣的臉。\n\n隔天在汪婆婆家，趁她在房間午睡，我踮著腳，把牆上的照片一張一張翻過來。\n\n民國六十年。民國三十五年。昭和八年。大正十一年。\n\n最舊的那張，是一百年前。照片的邊邊都黃了，捲起來了。\n\n我發抖著一張一張比對。每一張照片裡的孩子，都沒有出現在下一張。他們沒有長大，也沒有變老。\n\n他們只是……不見了。',
      en: {
        text: 'Mr. Chen never came back. The police came and went. They said the old man had probably wandered off.\n\nI hid his photo album in my school bag. Inside was a photo with writing on the back: 1953. Fifth floor. In the photo, a group of children stood in a row, and Granny Wang stood behind them.\n\nThe exact same face.\n\nThe next day at Granny Wang\'s, while she was napping in her room, I tiptoed around and turned the photos on the wall over, one by one.\n\n1971. 1946. 1933. 1922.\n\nThe oldest one was from a hundred years ago. Its edges were yellow and curling.\n\nShaking, I compared them, one after another. None of the children in one photo ever showed up in the next. They didn\'t grow up. They didn\'t get old.\n\nThey just... disappeared.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'portrait', x: 0.3, row: 0 },
          { p: 'portrait', x: 0.7, row: 0, s: 0.9 },
          { p: 'clock', x: 0.12, row: 1 },
          { p: 'bookshelf', x: 0.85, row: 1 },
          { p: 'boy', x: 0.5, row: 3, c: '#3a6fb0' },
        ],
      },
    },
    {
      text: '我拿起最舊的那張照片，湊近窗邊的光。\n\n照片裡有一個小男生，站在最前排，剃著光頭，穿著短褲，膝蓋上貼著一塊膏藥。剛才看的時候，他明明是看著鏡頭在笑。\n\n現在，他的眼睛往旁邊轉了。\n\n轉向我。\n\n我的手一抖，照片差點掉下去。房間裡傳來翻身的聲音，然後是很輕很輕的腳步聲。接著，客廳裡的二十七座鐘，突然同時停了。\n\n整間屋子安靜得可怕。\n\n然後，我感覺到脖子後面有一股冷氣，冰冰的，涼涼的，好像有人貼得很近很近，近到頭髮都碰到我了。可是，我沒有聽見呼吸聲。\n\n一點點都沒有。',
      after: '「你在看我的孩子嗎？」汪婆婆的臉就貼在我耳邊。她微微張開嘴，露出兩顆又尖又長的牙。',
      fx: 'whisper',
      en: {
        text: 'I picked up the oldest photo and held it up to the light from the window.\n\nIn the front row stood a little boy with a shaved head, wearing shorts, with a plaster stuck on his knee. When I\'d looked a minute ago, he\'d been smiling straight at the camera.\n\nNow his eyes had moved to the side.\n\nTo look at me.\n\nMy hand jerked, and I nearly dropped it. From the bedroom came the sound of someone rolling over, then very, very soft footsteps. Then, all at once, all twenty-seven clocks in the living room stopped.\n\nThe silence was horrible.\n\nThen I felt cold air on the back of my neck. Icy cold. Like someone was standing very, very close behind me, so close that their hair brushed against mine. But I couldn\'t hear any breathing.\n\nNone at all.',
        after: '"Are you looking at my children?" Granny Wang\'s face was right beside my ear. She opened her mouth a little, and I saw two long, sharp fangs.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'window', x: 0.5, row: 0 },
          { p: 'clock', x: 0.15, row: 1 },
          { p: 'clock', x: 0.85, row: 1 },
          { p: 'vampiress', x: 0.62, row: 2, pop: true },
          { p: 'boy', x: 0.4, row: 3, c: '#3a6fb0' },
        ],
      },
    },
    {
      text: '我抓著小芸衝下樓，把門鎖上，心臟跳得快要炸開。\n\n媽媽回家後，我把所有的事都說了。照片、鈴鐺、陳伯伯、尖牙。\n\n媽媽聽完，嘆了一口氣。「汪婆婆剛剛打電話給我，說你在她家亂翻東西，還說了很多奇怪的話。阿凱，你是不是恐怖片看太多了？」\n\n「是真的！」\n\n「好了，去睡覺。」\n\n一個禮拜後，颱風來了。爸媽打電話回來，說公司淹水，今天晚上回不來。\n\n「別怕，」媽媽在電話裡說，「我請汪婆婆下樓陪你們。」\n\n我還來不及說不要，電話就斷了。\n\n窗外的風在尖叫。\n\n叩、叩、叩。\n\n有人在敲我們家的門。',
      en: {
        text: 'I grabbed Yun and raced downstairs and locked the door. My heart was pounding so hard I thought it would burst.\n\nWhen Mom got home, I told her everything. The photos, the bell, Mr. Chen, the fangs.\n\nMom listened and sighed. "Granny Wang just called me. She said you were going through her things and saying all sorts of strange stuff. Kai, have you been watching too many horror movies?"\n\n"It\'s true!"\n\n"That\'s enough. Go to bed."\n\nA week later, a typhoon hit. Mom and Dad called to say their office had flooded and they couldn\'t get home that night.\n\n"Don\'t worry," Mom said on the phone. "I\'ve asked Granny Wang to come down and stay with you."\n\nBefore I could say no, the line went dead.\n\nOutside, the wind was screaming.\n\nKnock. Knock. Knock.\n\nSomeone was knocking on our door.',
      },
      scene: {
        bg: 'storm',
        layers: [
          { p: 'window', x: 0.7, row: 0 },
          { p: 'door', x: 0.2, row: 1 },
          { p: 'tv', x: 0.5, row: 1, s: 0.8 },
          { p: 'phone', x: 0.62, row: 3 },
          { p: 'boy', x: 0.45, row: 3, c: '#3a6fb0' },
          { p: 'girl', x: 0.3, row: 2, s: 0.8, c: '#e07aa0' },
        ],
      },
    },
    {
      text: '我沒有開門。我抱著小芸躲在棉被裡，一直等到敲門聲停了。\n\n不知道過了多久，我睡著了。\n\n轟隆一聲，雷把我嚇醒。屋子裡一片黑，停電了。我伸手去摸旁邊——\n\n棉被是空的。冰冰的。\n\n「小芸？」\n\n大門開著。我明明鎖了。風從樓梯間灌進來，把門吹得砰砰響。地上有一排小小的濕腳印，是小芸的，一直往樓梯上面走。\n\n在那排腳印旁邊，還有另一排。\n\n細細長長的，光著腳的。每一個腳趾都尖尖的，像指甲很久沒有剪。\n\n那排腳印是倒退著走的。好像牽著小芸的那個人，一路都面對著她，不讓她回頭。',
      fx: 'lightning',
      en: {
        text: 'I didn\'t open the door. I hid under the blanket with Yun in my arms and waited until the knocking stopped.\n\nI don\'t know how long it was, but I fell asleep.\n\nA crash of thunder woke me. The apartment was pitch black. The power was out. I reached out beside me.\n\nThe blanket was empty. And cold.\n\n"Yun?"\n\nThe front door was open. I know I\'d locked it. Wind was blowing in from the stairwell, banging the door back and forth. On the floor was a line of small wet footprints. Yun\'s. They went all the way up the stairs.\n\nNext to them was another line of footprints.\n\nLong and thin. Bare feet. Every toe came to a point, like toenails that hadn\'t been cut in a very long time.\n\nThat second set of footprints was walking backwards. As if whoever was holding Yun\'s hand had faced her the whole way up, so she could never turn around.',
      },
      scene: {
        bg: 'storm',
        layers: [
          { p: 'window', x: 0.75, row: 0 },
          { p: 'door', x: 0.25, row: 0 },
          { p: 'bed', x: 0.6, row: 2 },
          { p: 'flashlight', x: 0.35, row: 3 },
          { p: 'boy', x: 0.2, row: 3, c: '#3a6fb0' },
        ],
      },
    },
    {
      text: '我抓起手機，衝上五樓。\n\n汪婆婆家的門大開著。二十七座落地鐘，全部一起走著，滴答、滴答，整整齊齊，第一次對得那麼準，像一支軍隊在踏步。\n\n客廳最裡面，那扇永遠鎖著的房門，今天開了。\n\n房間裡什麼都沒有，只有一座小小的鐘，放在地板正中央。新的，亮亮的，鐘擺晃得好快好快，好像急著把時間用完。\n\n鐘上貼著一張紙條，是婆婆的字：小芸，六歲。\n\n頭頂上，傳來婆婆的歌聲。\n\n「睡吧睡吧，閉上眼……」\n\n是頂樓。那扇永遠鎖著的鐵門。\n\n我把那座小鐘抱在懷裡。它好重，在我胸口一下一下地跳，像一顆心臟。',
      fx: 'heartbeat',
      en: {
        text: 'I grabbed my phone and ran up to the fifth floor.\n\nGranny Wang\'s door was wide open. All twenty-seven grandfather clocks were ticking together, tick, tock, tick, tock, perfectly in time for the first time ever, like an army marching.\n\nAt the very back of the living room, the bedroom door that was always locked was open.\n\nThere was nothing in the room except one small clock, sitting in the middle of the floor. It was new and shiny, and its pendulum was swinging fast, so fast, like it was in a hurry to use up all its time.\n\nA note was stuck to it, in Granny\'s handwriting: Yun, age six.\n\nFrom above my head came Granny\'s singing.\n\n"Sleep now, sleep now, close your eyes..."\n\nIt was the roof. Behind the iron door that was always locked.\n\nI hugged the little clock to my chest. It was so heavy. It thumped against me, again and again, like a heart.',
      },
      scene: {
        bg: 'candle',
        layers: [
          { p: 'door', x: 0.5, row: 0 },
          { p: 'clock', x: 0.15, row: 1 },
          { p: 'clock', x: 0.85, row: 1 },
          { p: 'clock', x: 0.3, row: 2, s: 0.6 },
          { p: 'portrait', x: 0.72, row: 0, s: 0.7 },
          { p: 'boy', x: 0.55, row: 3, c: '#3a6fb0' },
        ],
      },
    },
    {
      text: '頂樓的鐵門被風吹得哐哐響。我用肩膀撞開它，雨像針一樣打在臉上。\n\n閃電一亮，我看見了。\n\n頂樓正中央，放著一口黑色的棺材。汪婆婆站在棺材旁邊，一邊唱歌，一邊輕輕拍著棺材蓋，就像在哄小孩睡覺。\n\n「小芸！」我大喊。\n\n婆婆沒有回頭。可是，在棺材四周，有一些小小的影子動了。\n\n一個、兩個、十個、二十個……他們穿著很舊很舊的衣服，站在大雨裡，頭髮和衣服卻一點都沒有濕。\n\n他們不說話，也不動，只是靜靜地圍著那口棺材，像在守護它，又像在排隊。\n\n那個光頭的小男生，就站在最前面。',
      after: '他們全部一起轉過頭來。幾十雙眼睛，在黑暗裡亮著綠色的光。他們對我笑，和照片裡一模一樣。',
      fx: 'lightning',
      en: {
        text: 'The iron door to the roof was banging in the wind. I rammed it open with my shoulder, and the rain hit my face like needles.\n\nLightning flashed, and I saw it.\n\nIn the middle of the roof was a black coffin. Granny Wang stood beside it, singing, softly patting the lid, the way you\'d pat a baby to sleep.\n\n"YUN!" I shouted.\n\nGranny didn\'t turn around. But around the coffin, some small shadows moved.\n\nOne. Two. Ten. Twenty... They were wearing very old-fashioned clothes and standing in the pouring rain, but their hair and clothes weren\'t wet at all.\n\nThey didn\'t speak. They didn\'t move. They just stood quietly around the coffin, as if they were guarding it. Or waiting in line.\n\nThe little boy with the shaved head was standing at the very front.',
        after: 'All at once, every one of them turned to look at me. Dozens of eyes glowed green in the dark. They smiled at me, exactly like in the photos.',
      },
      scene: {
        bg: 'storm',
        layers: [
          { p: 'fence', x: 0.5, row: 0 },
          { p: 'coffin', x: 0.6, row: 1 },
          { p: 'oldwoman', x: 0.82, row: 1, c: '#2b2b33' },
          { p: 'vampkid', x: 0.4, row: 2, pop: true },
          { p: 'boy', x: 0.18, row: 3, c: '#3a6fb0' },
        ],
      },
    },
    {
      text: '汪婆婆終於轉過身。\n\n她不老了。她的頭髮又黑又長，在風裡亂飛，臉白得像紙，嘴唇紅得像剛吃過東西。\n\n「阿凱，」她的聲音很溫柔，「把鐘還給我。」\n\n「把小芸還給我！」\n\n「她不會痛的。」婆婆往前走了一步，「她會睡著，永遠六歲，永遠不用長大，不用難過。她剩下的時間，就給婆婆用。就像他們一樣。」\n\n那些孩子圍了過來。冰冷的小手，抓住我的手臂、我的腳、我的衣角。他們的力氣好大，我一步都走不動。小鐘在我懷裡跳得越來越快。\n\n我咬著牙，把小鐘高高舉過頭頂。\n\n婆婆的笑容不見了。',
      after: '她飛了過來——不是走，是飛。黑色的長髮像一張網，蓋住了整片天空。尖牙就在我的眼前。',
      fx: 'shake',
      en: {
        text: 'At last, Granny Wang turned around.\n\nShe wasn\'t old anymore. Her hair was long and black, whipping in the wind. Her face was white as paper, and her lips were red, as if she\'d just eaten.\n\n"Kai," she said, in a very gentle voice. "Give me back the clock."\n\n"Give me back Yun!"\n\n"It won\'t hurt her." Granny took a step forward. "She\'ll fall asleep. She\'ll be six forever. She\'ll never have to grow up, never have to be sad. And all the time she has left, Granny gets to use. Just like them."\n\nThe children closed in around me. Freezing little hands grabbed my arms, my legs, the edge of my shirt. They were so strong I couldn\'t move a single step. The little clock beat faster and faster against my chest.\n\nI gritted my teeth and raised the clock high above my head.\n\nGranny\'s smile disappeared.',
        after: 'She came at me. Not walking. Flying. Her long black hair spread out like a net and covered the whole sky. Her fangs were right in front of my eyes.',
      },
      scene: {
        bg: 'bloodmoon',
        layers: [
          { p: 'coffin', x: 0.7, row: 1 },
          { p: 'vampkid', x: 0.2, row: 1, s: 0.8 },
          { p: 'bats', x: 0.5, row: 0 },
          { p: 'vampiress', x: 0.55, row: 2, s: 1.2, pop: true },
          { p: 'boy', x: 0.3, row: 3, c: '#3a6fb0' },
        ],
      },
    },
    {
      text: '我用盡全身的力氣，把鐘砸在地上。\n\n玻璃碎了一地。鐘擺斷成兩截。\n\n婆婆發出一聲尖叫。那聲音不像人，像一百座鐘同時被砸爛。她的頭髮一瞬間全白，臉皺成一團，皮膚像燒過的紙一樣捲起來、裂開來——\n\n然後，她散了。變成一大群黑色的蝙蝠，尖叫著衝進雨裡。\n\n那些孩子鬆開了手。他們一個一個變淡，像被雨洗掉的粉筆畫。光頭的小男生最後看了我一眼，好像在說謝謝，又好像在說再見。\n\n棺材蓋砰一聲彈開。\n\n小芸坐了起來，揉著眼睛，哇的一聲哭了。\n\n「哥哥，好冷。」\n\n我緊緊抱住她，哭得比她還大聲。',
      en: {
        text: 'With every bit of strength I had, I smashed the clock on the ground.\n\nGlass flew everywhere. The pendulum snapped in two.\n\nGranny let out a shriek. It didn\'t sound human. It sounded like a hundred clocks being smashed at once. In an instant her hair went white again, her face crumpled, and her skin curled up and cracked like burnt paper.\n\nThen she came apart. She turned into a huge swarm of black bats that shot screeching into the rain.\n\nThe children let go of me. One by one they faded, like chalk drawings washed away by the rain. The boy with the shaved head looked at me one last time. Maybe he was saying thank you. Maybe he was saying goodbye.\n\nThe coffin lid flew open with a bang.\n\nYun sat up, rubbing her eyes, and burst into tears.\n\n"Big brother, I\'m cold."\n\nI held her tight and cried even louder than she did.',
      },
      scene: {
        bg: 'storm',
        layers: [
          { p: 'bats', x: 0.5, row: 0, s: 1.3 },
          { p: 'coffinopen', x: 0.55, row: 1 },
          { p: 'girl', x: 0.5, row: 2, s: 0.8, c: '#e07aa0' },
          { p: 'boy', x: 0.35, row: 3, c: '#3a6fb0' },
        ],
      },
    },
    {
      text: '颱風過後，警察搜了五樓。\n\n屋子裡空蕩蕩的，到處都是灰塵，好像幾十年沒有人住過。沒有鐘，沒有照片，什麼都沒有。管理員說，五樓從他來上班那天起，就一直是空屋，連電表都沒有在轉。\n\n陳伯伯始終沒有找到。\n\n爸媽抱著我們哭了好久。後來，我們搬了家。\n\n新家很亮，窗戶很大，沒有陰暗的樓梯間，也沒有時鐘。我以為一切都結束了。\n\n可是半年過去，我開始注意到一些小事。\n\n小芸不太愛曬太陽了。她的手，總是冰冰的。\n\n門框上量身高的鉛筆線，她的那一條，一直停在同一個地方。\n\n她一公分都沒有長高。',
      en: {
        text: 'After the typhoon, the police searched the fifth floor.\n\nThe apartment was empty and covered in dust, as if nobody had lived there in decades. No clocks, no photos. Nothing at all. The building manager said the fifth floor had been empty ever since his very first day on the job. Even the electric meter never moved.\n\nThey never found Mr. Chen.\n\nMom and Dad hugged us and cried for a long time. Later, we moved.\n\nOur new home was bright, with big windows, no gloomy stairwell, and no clocks. I thought it was all over.\n\nBut after half a year, I started noticing little things.\n\nYun didn\'t like going out in the sun anymore. Her hands were always cold.\n\nOn the door frame where we marked our heights in pencil, her line stayed in exactly the same place.\n\nShe hadn\'t grown a single centimeter.',
      },
      scene: {
        bg: 'day',
        layers: [
          { p: 'house', x: 0.5, row: 0 },
          { p: 'bushes', x: 0.15, row: 1 },
          { p: 'mom', x: 0.75, row: 2, c: '#b5523b' },
          { p: 'dad', x: 0.88, row: 2, c: '#3f5a7a' },
          { p: 'girl', x: 0.45, row: 3, s: 0.8, c: '#e07aa0' },
          { p: 'boy', x: 0.3, row: 3, c: '#3a6fb0' },
        ],
      },
    },
    {
      text: '今天早上，我在客廳牆上，看見一張我從來沒見過的照片。沒有人掛過它，牆上也從來沒有釘子。\n\n黑白的，舊舊的。\n\n照片裡，一群孩子排排站好，穿著很舊很舊的衣服。光頭的小男生站在最前排。陳伯伯小時候的那個同學，也在裡面。他們每一個人都在笑，眼睛亮亮的。\n\n在照片的最中間，站著一個男生。\n\n是我。\n\n照片背面，寫著今天的日期。\n\n身後傳來輕輕的腳步聲，還有一首我很熟悉的歌。\n\n「睡吧睡吧，閉上眼……」\n\n我全身冰冷，手指不聽使喚。我把照片拿近一點，看清楚站在孩子們後面的那個人——',
      after: '是小芸。她在照片裡對我笑，露出兩顆尖尖的小牙。一隻冰冷的小手搭上我的肩膀：「哥哥，你在看我的孩子嗎？」',
      fx: 'whisper',
      en: {
        text: 'This morning, on the living room wall, I saw a photo I had never seen before. Nobody had hung it up. There had never even been a nail in that wall.\n\nBlack and white. Old.\n\nIn the photo, a group of children stood in neat rows, wearing very old-fashioned clothes. The boy with the shaved head stood in the front row. Mr. Chen\'s childhood friend was in there too. Every one of them was smiling, their eyes shining.\n\nIn the very middle of the photo stood a boy.\n\nIt was me.\n\nOn the back of the photo was today\'s date.\n\nBehind me came soft footsteps, and a song I knew very well.\n\n"Sleep now, sleep now, close your eyes..."\n\nMy whole body went cold. My fingers wouldn\'t work properly. I brought the photo closer to see who was standing behind the children.',
        after: 'It was Yun. She was smiling at me from the photo, showing two sharp little fangs. A small, icy hand came down on my shoulder. "Big brother, are you looking at my children?"',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'window', x: 0.25, row: 0 },
          { p: 'clock', x: 0.85, row: 1 },
          { p: 'portrait', x: 0.55, row: 1, s: 1.3, pop: true },
          { p: 'girl', x: 0.72, row: 2, s: 0.8, c: '#e07aa0' },
          { p: 'boy', x: 0.4, row: 3, c: '#3a6fb0' },
        ],
      },
    },
  ],
};
