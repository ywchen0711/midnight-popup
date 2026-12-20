export default {
  id: 'v2',
  book: 'vampire',
  title: '不可以說請進',
  sub: 'Never Say Come In',
  blurb: '雪夜山屋，有人在敲門。不管聲音多像你愛的人，都不能說那兩個字。',
  en: { title: 'Never Say Come In', blurb: 'A mountain cabin on a snowy night. Someone is knocking. No matter how much they sound like someone you love, never say those two words.' },
  pages: [
    {
      text: '北海道的雪，跟明信片上的一點都不一樣。\n\n它不是飄下來的，是砸下來的。爸爸的租車在山路上打滑了三次，最後一次，車頭撞進雪堆，再也開不動了。導航上的路，變成一片白。\n\n我們拖著行李，踩著到膝蓋的雪，走了二十分鐘，才看到一間木造山屋。屋簷下掛著一盞燈，在風裡晃來晃去，像在跟我們招手。\n\n開門的是一個駝背的老爺爺，叫佐藤。他年輕時在台灣工作過，會說一點中文。他腳邊跟著一隻黑色的大狗，叫小熊。\n\n「路斷了。」佐藤爺爺說，「今晚，你們住這裡。」\n\n我弟弟阿哲七歲，立刻蹲下去摸小熊。小熊舔他的臉，尾巴搖個不停。\n\n那時候，我還覺得這是整趟旅行最幸運的事。',
      en: {
        text: 'The snow in Hokkaido was nothing like the snow on postcards.\n\nIt didn\'t drift down. It slammed down. Dad\'s rental car skidded three times on the mountain road. The third time, it nosed into a snowbank and wouldn\'t move again. On the GPS, the road had turned into a blank white screen.\n\nWe dragged our suitcases through knee-deep snow for twenty minutes before we saw a wooden cabin. A lamp hung under the eaves, swinging in the wind, like it was waving us over.\n\nThe door was opened by a hunched old man named Mr. Sato. He had worked in Taiwan when he was young, so he spoke a little Chinese. A big black dog called Bear padded along at his feet.\n\n"The road is closed," Mr. Sato said. "Tonight, you stay here."\n\nMy little brother Zhe, who was seven, crouched down to pet Bear right away. Bear licked his face, tail wagging like crazy.\n\nBack then, I still thought it was the luckiest thing that happened on the whole trip.',
      },
      scene: {
        bg: 'snow',
        layers: [
          { p: 'pinetrees', x: 0.82, row: 0 },
          { p: 'cabin', x: 0.55, row: 0 },
          { p: 'car', x: 0.18, row: 1 },
          { p: 'oldman', x: 0.62, row: 2, c: '#8a6a3a' },
          { p: 'girl', x: 0.35, row: 2, c: '#3a7bd5' },
          { p: 'smallkid', x: 0.48, row: 3, c: '#e8c33a' },
          { p: 'dog', x: 0.7, row: 3 },
        ],
      },
    },
    {
      text: '晚餐是熱騰騰的味噌鍋。壁爐裡的火劈啪作響，牆角有一座老爺鐘，指針停在三點十七分，不會動。\n\n吃到一半，佐藤爺爺放下筷子，看著我們每一個人。\n\n「今晚，會有人敲門。」\n\n爸爸笑了：「這種天氣，誰會來？」\n\n佐藤爺爺沒有笑。「不管是誰。不管聲音多像你認識的人。不要開門，不要回答。最重要的——」他一個字一個字地說，「絕對不可以說『請進』。」\n\n「為什麼？」阿哲問。\n\n「因為牠們進不來。」佐藤爺爺說，「除非，有人請牠們進來。」\n\n窗外的風突然停了。整間屋子安靜得只剩下火的聲音。\n\n小熊趴在門邊，耳朵豎得直直的，對著門外，低低地吼。',
      en: {
        text: 'Dinner was a steaming pot of miso stew. The fire crackled in the fireplace. In the corner stood an old grandfather clock, its hands stuck at 3:17. It didn\'t tick.\n\nHalfway through dinner, Mr. Sato put down his chopsticks and looked at each of us in turn.\n\n"Tonight, someone will knock on the door."\n\nDad laughed. "In this weather? Who\'d come out here?"\n\nMr. Sato didn\'t laugh. "It doesn\'t matter who. It doesn\'t matter how much they sound like someone you know. Do not open the door. Do not answer. And most important of all"—he said it slowly, one word at a time—"never, ever say \'come in.\'"\n\n"Why not?" Zhe asked.\n\n"Because they cannot get in," Mr. Sato said. "Unless someone invites them."\n\nOutside, the wind suddenly stopped. The whole cabin went so quiet that all we could hear was the fire.\n\nBear lay by the door, ears straight up, facing outside. Growling low.',
      },
      scene: {
        bg: 'candle',
        layers: [
          { p: 'fireplace', x: 0.22, row: 0 },
          { p: 'clock', x: 0.82, row: 0 },
          { p: 'table', x: 0.5, row: 1 },
          { p: 'oldman', x: 0.5, row: 2, c: '#8a6a3a' },
          { p: 'dog', x: 0.2, row: 3 },
          { p: 'smallkid', x: 0.75, row: 3, c: '#e8c33a' },
        ],
      },
    },
    {
      text: '半夜，我被尿意叫醒。\n\n走廊很冷，地板一踩就嘎吱響。我經過玄關的時候，聽見了。\n\n叩、叩、叩。\n\n很輕，很有禮貌，像怕吵醒誰一樣。\n\n「不好意思。」門外是一個男人的聲音，溫柔又低沉，「我的車拋錨了，外面好冷。可以讓我進去取暖一下嗎？」\n\n我屏住呼吸。不要回答。\n\n「小妹妹，」那聲音說，「我知道你在門後面。」\n\n我全身的寒毛都豎起來了。他怎麼知道？\n\n玄關旁邊有一扇小窗，蓋著厚厚的窗簾。我告訴自己，只看一眼就好。只要確定他是普通人，就好。\n\n我的手指勾住窗簾的邊，慢慢地，拉開一條縫——',
      after: '一張慘白的臉就貼在玻璃上，近得只隔一公分。他在笑。玻璃上，沒有一點呼吸的霧氣。',
      fx: 'heartbeat',
      en: {
        text: 'In the middle of the night, I woke up needing the bathroom.\n\nThe hallway was freezing, and the floorboards creaked with every step. As I passed the front door, I heard it.\n\nKnock. Knock. Knock.\n\nSoft. Polite. Like they didn\'t want to wake anyone.\n\n"Excuse me." It was a man\'s voice outside, deep and gentle. "My car broke down, and it\'s so cold out here. Could I come inside and warm up for a minute?"\n\nI held my breath. Don\'t answer.\n\n"Little girl," the voice said. "I know you\'re behind the door."\n\nEvery hair on my body stood up. How did he know?\n\nBeside the door was a small window covered by a thick curtain. I told myself, just one look. Just to make sure he was a normal person. That\'s all.\n\nI hooked my finger around the edge of the curtain and slowly, slowly pulled it open a crack.',
        after: 'A pale white face was pressed against the glass, one centimeter away. He was smiling. And on the glass, there was no fog from his breath at all.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'door', x: 0.28, row: 0 },
          { p: 'window', x: 0.7, row: 0 },
          { p: 'curtains', x: 0.7, row: 1 },
          { p: 'girl', x: 0.4, row: 2, c: '#3a7bd5' },
          { p: 'vampire', x: 0.7, row: 3, pop: true },
        ],
      },
    },
    {
      text: '我的尖叫把全家都吵醒了。\n\n等爸爸衝過來，窗外已經什麼都沒有。雪地上平平整整，連一個腳印都沒有。\n\n「你一定是做夢——」爸爸話還沒說完，門又響了。\n\n這次的聲音，很小，很細。\n\n「阿姨……好冷喔……」\n\n是一個小女孩。媽媽衝到窗邊，倒抽一口氣。門外站著一個大概六歲的女孩，光著腳，穿著一件薄薄的白色洋裝，頭髮上結滿了冰。\n\n「天啊，她會凍死的！」媽媽去轉門把，「請——」\n\n佐藤爺爺一把抓住她的手腕，力氣大得嚇人。\n\n「看她的腳。」他說。\n\n我們都看了。女孩光著腳站在雪上，可是她的腳，一點都沒有陷進雪裡。\n\n門外的小女孩歪著頭，聲音突然變得好低、好老。\n\n「差一點點。」',
      en: {
        text: 'My scream woke up the whole family.\n\nBy the time Dad came running, there was nothing outside. The snow was smooth and flat. Not a single footprint.\n\n"You must have been dream—" Dad didn\'t get to finish. The door was knocking again.\n\nThis time the voice was tiny and thin.\n\n"Auntie... I\'m so cold..."\n\nIt was a little girl. Mom rushed to the window and gasped. Outside stood a girl of about six, barefoot, in a thin white dress, her hair stiff with ice.\n\n"Oh my god, she\'ll freeze to death!" Mom grabbed the doorknob. "Come—"\n\nMr. Sato seized her wrist. He was frighteningly strong.\n\n"Look at her feet," he said.\n\nWe all looked. The girl was standing barefoot on the snow. But her feet hadn\'t sunk into it. Not even a little.\n\nOutside the door, the little girl tilted her head. Her voice suddenly turned very low, and very old.\n\n"So close."',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'window', x: 0.2, row: 0 },
          { p: 'door', x: 0.55, row: 0 },
          { p: 'mom', x: 0.32, row: 2, c: '#b8343a' },
          { p: 'oldman', x: 0.55, row: 2, c: '#8a6a3a' },
          { p: 'vampkid', x: 0.82, row: 3, c: '#f2f2f2' },
        ],
      },
    },
    {
      text: '後來，大家都不敢睡了。我們全擠在壁爐前面，阿哲窩在我懷裡發抖。只有小熊一直走來走去，鼻子貼著地板聞。\n\n凌晨兩點，廚房那邊傳來一個聲音。很甜，很軟，是那個小女孩。\n\n「小熊——小熊乖——過來，我有肉肉給你吃喔。」\n\n小熊的耳朵抖了一下。\n\n「小熊，不要去！」佐藤爺爺大喊。\n\n太遲了。廚房後門下面有一扇狗狗專用的小門，佐藤爺爺忘了把它封起來。我們只看見黑色的尾巴一閃，啪嗒一聲，小門晃了兩下。\n\n外面傳來小熊瘋狂的吠叫。然後是一聲尖銳的哀嚎。\n\n然後，什麼聲音都沒有了。\n\n我們盯著那扇小小的狗門，誰都不敢動。過了好久好久，小門，慢慢地，被推開了——',
      after: '一隻蒼白的小手伸了進來，把小熊的紅色項圈，輕輕放在地板上。門外，那個甜甜的聲音說：「下一個。」',
      fx: 'dark',
      en: {
        text: 'After that, nobody dared to sleep. We all squeezed in front of the fireplace. Zhe curled up in my arms, shaking. Only Bear kept pacing back and forth, nose to the floor, sniffing.\n\nAt two in the morning, a voice came from the kitchen. Sweet and soft. It was the little girl.\n\n"Bear... good boy, Bear... come here, I\'ve got some yummy meat for you."\n\nBear\'s ears twitched.\n\n"Bear, NO!" Mr. Sato shouted.\n\nToo late. Under the kitchen\'s back door was a little dog flap, and Mr. Sato had forgotten to seal it. All we saw was a flash of black tail. Flap. The little door swung twice.\n\nOutside, Bear started barking like mad. Then came one sharp, terrible yelp.\n\nThen nothing at all.\n\nWe stared at that little dog flap. No one dared to move. After a long, long time, the flap slowly began to push open.',
        after: 'A small, pale hand reached in and gently set Bear\'s red collar on the floor. Outside, the sweet little voice said, "Next."',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'fridge', x: 0.18, row: 0 },
          { p: 'door', x: 0.68, row: 0 },
          { p: 'table', x: 0.38, row: 1 },
          { p: 'smallkid', x: 0.25, row: 2, c: '#e8c33a' },
          { p: 'vampkid', x: 0.65, row: 3, c: '#f2f2f2', pop: true },
        ],
      },
    },
    {
      text: '爸爸拿鐵鎚把狗門釘死了。釘子敲下去的每一聲，都像敲在我心上。\n\n佐藤爺爺坐在項圈旁邊，很久都沒有說話。火光讓他臉上的皺紋看起來好深。\n\n「四十年前，也是這樣的大雪。」他終於開口，「我太太出去找走丟的羊，再也沒有回來。從那年開始，每次下大雪，她都會回來敲門。」\n\n阿哲小聲問：「那……那是真的奶奶嗎？」\n\n佐藤爺爺搖搖頭。「牠們會學。學你最想念的人的聲音，說你最想聽的話。」他摸著那個紅色項圈，手在發抖，「四十年了，我一次都沒有開門。」\n\n「天亮就沒事了嗎？」我問。\n\n「天亮，牠們就會走。」他看了一眼那座停住的老爺鐘。\n\n「可是今晚，特別長。」',
      en: {
        text: 'Dad nailed the dog flap shut with a hammer. Every bang of the nails felt like it was hitting my heart.\n\nMr. Sato sat beside the collar and didn\'t speak for a long time. In the firelight, the wrinkles on his face looked very deep.\n\n"Forty years ago, there was a snowstorm just like this," he said at last. "My wife went out to look for a lost sheep. She never came back. Ever since that year, every time there\'s a big snow, she comes back and knocks on the door."\n\nZhe whispered, "Is... is it really her?"\n\nMr. Sato shook his head. "They learn. They copy the voice of the person you miss most, and say the words you most want to hear." He stroked the red collar. His hand was trembling. "Forty years. I have never opened the door. Not once."\n\n"Will it be okay once the sun comes up?" I asked.\n\n"At dawn, they leave." He glanced at the stopped grandfather clock.\n\n"But tonight is a very long night."',
      },
      scene: {
        bg: 'candle',
        layers: [
          { p: 'fireplace', x: 0.5, row: 0 },
          { p: 'clock', x: 0.85, row: 0 },
          { p: 'candles', x: 0.18, row: 1 },
          { p: 'oldman', x: 0.5, row: 2, c: '#8a6a3a' },
          { p: 'girl', x: 0.3, row: 3, c: '#3a7bd5' },
          { p: 'smallkid', x: 0.72, row: 3, c: '#e8c33a' },
        ],
      },
    },
    {
      text: '三點鐘，敲門聲又來了。這一次，是一個我做夢都想再聽見的聲音。\n\n「宥晴啊，阿嬤啦。」\n\n是台語。是阿嬤的台語，尾音會往上飄，就像她每次在電話裡叫我一樣。可是阿嬤去年冬天就過世了。我在醫院裡握著她的手，看著她閉上眼睛的。\n\n「阿嬤煮了你愛吃的鹹粥喔，」那個聲音說，「外面好冷，阿嬤的腳好痛。乖孫，你讓阿嬤進去好不好？」\n\n我的眼淚掉下來。我好想回答。我好想說：阿嬤，我好想你。\n\n媽媽緊緊抱住我，她也在哭。\n\n「你不是她。」我咬著牙說。我知道不能回答，可是我忍不住。\n\n門外安靜了一秒。然後那個聲音笑了，笑聲不是阿嬤的，是好多人的聲音疊在一起。\n\n「可是你剛剛，跟我說話了喔。」',
      fx: 'whisper',
      en: {
        text: 'At three o\'clock, the knocking came again. And this time it was a voice I would have given anything to hear one more time.\n\n"Youqing, it\'s Grandma."\n\nIt was Taiwanese. It was Grandma\'s Taiwanese, her voice going up at the end, exactly the way it did every time she called me on the phone. But Grandma died last winter. I was there in the hospital, holding her hand, when she closed her eyes.\n\n"Grandma made your favorite rice porridge," the voice said. "It\'s so cold out here, and Grandma\'s feet hurt so much. Sweetheart, won\'t you let Grandma in?"\n\nTears ran down my face. I wanted to answer so badly. I wanted to say, Grandma, I miss you so much.\n\nMom held me tight. She was crying too.\n\n"You\'re not her," I said through my teeth. I knew I shouldn\'t answer. But I couldn\'t help it.\n\nOutside, there was one second of silence. Then the voice laughed. It wasn\'t Grandma\'s laugh. It was lots of voices, all piled on top of each other.\n\n"But you just talked to me."',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'window', x: 0.15, row: 0 },
          { p: 'door', x: 0.55, row: 0 },
          { p: 'candles', x: 0.85, row: 1 },
          { p: 'shadow', x: 0.72, row: 2 },
          { p: 'mom', x: 0.32, row: 2, c: '#b8343a' },
          { p: 'girl', x: 0.45, row: 3, c: '#3a7bd5' },
        ],
      },
    },
    {
      text: '我不知道自己什麼時候睡著的。\n\n醒來的時候，壁爐的火變得好小。佐藤爺爺一個人站在玄關，背對著我們。\n\n門外有一個女人在哭，哭得好輕、好傷心。\n\n「老公……我找到羊了……我好冷……我走了四十年，才走回家……」\n\n佐藤爺爺的肩膀在抖。他把額頭靠在門板上。\n\n我想大叫，可是喉嚨乾得發不出聲音。\n\n「對不起。」他小聲地說，不知道是對門外，還是對我們，「我等得太久了。」\n\n他的手放到門鎖上。\n\n喀。\n\n「不要——」\n\n門打開了，風雪呼地一聲灌進來，所有的蠟燭同時熄滅。在一片黑暗裡，我聽見他溫柔地說：\n\n「歡迎回家。請進。」',
      after: '一個長髮女人從風雪裡撲進來，緊緊抱住他。她轉頭看我，嘴角一路裂到耳朵。門砰地關上——玄關，空了。',
      fx: 'dark',
      en: {
        text: 'I don\'t know when I fell asleep.\n\nWhen I woke up, the fire had burned down very low. Mr. Sato was standing alone at the front door, his back to us.\n\nOutside, a woman was crying. Softly. Sadly.\n\n"Darling... I found the sheep... I\'m so cold... I\'ve been walking for forty years to get home..."\n\nMr. Sato\'s shoulders were shaking. He leaned his forehead against the door.\n\nI wanted to scream, but my throat was too dry to make a sound.\n\n"I\'m sorry," he whispered. I didn\'t know if he was saying it to her, or to us. "I\'ve waited too long."\n\nHis hand went to the lock.\n\nClick.\n\n"Don\'t—"\n\nThe door swung open. Wind and snow came roaring in, and every candle went out at once. In the darkness, I heard him say, very gently:\n\n"Welcome home. Come in."',
        after: 'A long-haired woman flew in out of the storm and wrapped her arms around him. She turned to look at me. Her mouth split open all the way to her ears. The door slammed. The doorway was empty.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'door', x: 0.55, row: 0 },
          { p: 'candles', x: 0.2, row: 1 },
          { p: 'oldman', x: 0.42, row: 2, c: '#8a6a3a', flip: true },
          { p: 'girl', x: 0.15, row: 3, c: '#3a7bd5' },
          { p: 'vampiress', x: 0.62, row: 3, pop: true },
        ],
      },
    },
    {
      text: '爸爸點亮手電筒的時候，玄關只剩下一雙拖鞋，整整齊齊地擺在門口，好像佐藤爺爺只是出門一下下。他的眼鏡掉在地上，鏡片上結了一層冰。\n\n媽媽摀著嘴，阿哲把臉埋在我的外套裡。\n\n我從窗簾縫往外看。雪地上有兩行腳印，一大一小，並排著，往森林走去。走到一半，就不見了。像兩個人，一起飛走了一樣。\n\n「他請的是她，」爸爸聲音沙啞，「只有她。其他的……應該還是進不來。」\n\n應該。\n\n我看著牆上的老爺鐘。指針停在三點十七分。\n\n我突然懂了。它不是壞了。四十年前，佐藤奶奶就是在這個時間，走出這扇門的。\n\n現在，佐藤爺爺也是。',
      en: {
        text: 'When Dad switched on the flashlight, all that was left by the door was a pair of slippers, set neatly side by side, as if Mr. Sato had just popped out for a minute. His glasses lay on the floor, the lenses crusted with ice.\n\nMom had her hand over her mouth. Zhe buried his face in my coat.\n\nI peeked through the gap in the curtains. In the snow were two lines of footprints, one big and one small, side by side, heading toward the forest. Halfway there, they stopped. Just stopped. As if two people had flown away together.\n\n"He invited her," Dad said, his voice hoarse. "Only her. The others... they still shouldn\'t be able to get in."\n\nShouldn\'t.\n\nI looked at the grandfather clock on the wall. Its hands were stuck at 3:17.\n\nSuddenly I understood. It wasn\'t broken. Forty years ago, that was the exact moment Mrs. Sato walked out that door.\n\nAnd now, so had Mr. Sato.',
      },
      scene: {
        bg: 'snow',
        layers: [
          { p: 'cabin', x: 0.2, row: 0 },
          { p: 'pinetrees', x: 0.72, row: 0 },
          { p: 'deadtree', x: 0.5, row: 1 },
          { p: 'crow', x: 0.55, row: 2 },
          { p: 'flashlight', x: 0.3, row: 3 },
        ],
      },
    },
    {
      text: '離天亮還有兩個小時。\n\n敲門聲變多了。不只是門，是每一扇窗戶，前面、後面、屋頂上。叩、叩、叩，叩、叩、叩，好像整座山的東西都來了。\n\n然後，我聽見一個不可能的聲音。\n\n「宥晴！快開門！是爸爸！」\n\n我轉頭。爸爸就坐在我旁邊，手裡握著手電筒。可是門外的聲音也是爸爸，一模一樣，連咳嗽的方式都一樣。\n\n「宥晴，屋子裡那個不是我！」門外的爸爸拚命拍門，「我剛剛出去拿柴，牠就變成我的樣子進去了！你看他的眼睛！」\n\n我慢慢轉頭，看著身邊的爸爸。他也在看我。手電筒的光從下面照著他的臉。\n\n「宥晴，」他輕輕地說，「我一直都在這裡，對不對？」\n\n對。他一直都在。他沒有出去過。\n\n可是那一秒，我真的不確定。',
      fx: 'heartbeat',
      en: {
        text: 'Two more hours until dawn.\n\nThe knocking got louder. More of it. Not just on the door, but on every window. Front, back, on the roof. Knock, knock, knock. Knock, knock, knock. Like everything on the whole mountain had come.\n\nThen I heard a voice that couldn\'t be real.\n\n"Youqing! Open the door! It\'s Dad!"\n\nI turned around. Dad was sitting right next to me, holding the flashlight. But the voice outside was Dad\'s too. Exactly the same. He even coughed the same way.\n\n"Youqing, that\'s not me in there!" The Dad outside pounded on the door. "I went out to get firewood, and it turned into me and walked right in! Look at his eyes!"\n\nSlowly, I turned to look at the Dad beside me. He was looking at me too. The flashlight lit his face from below.\n\n"Youqing," he said quietly. "I\'ve been here the whole time. Right?"\n\nRight. He\'d been here the whole time. He never went out.\n\nBut for one second, I really wasn\'t sure.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'window', x: 0.15, row: 0 },
          { p: 'door', x: 0.5, row: 0 },
          { p: 'window', x: 0.85, row: 0 },
          { p: 'eyes', x: 0.82, row: 1 },
          { p: 'dad', x: 0.38, row: 2, c: '#3d6b4a' },
          { p: 'girl', x: 0.6, row: 3, c: '#3a7bd5' },
        ],
      },
    },
    {
      text: '天快亮的時候，敲門聲突然全部停了。安靜得好可怕。\n\n然後，廚房那邊傳來一聲狗叫。\n\n汪！汪汪！\n\n阿哲整個人跳起來。「是小熊！小熊回來了！」\n\n那叫聲跟小熊一模一樣，還有爪子抓門的聲音，還有那種撒嬌的嗚嗚聲。\n\n「阿哲，那不是——」\n\n可是阿哲已經衝進廚房了。他才七歲，他好愛小熊。他趴在被釘死的狗門前面，對著門縫大喊：\n\n「小熊！進來！快進來！」\n\n我衝過去摀住他的嘴，可是太遲了。\n\n廚房的空氣一下子冷得像冰窖。狗門上的釘子，一根一根，自己往外退了出來。\n\n叮。叮。叮。\n\n狗門，緩緩打開——',
      after: '一隻比小熊大三倍的黑色東西擠了進來，眼睛像燒紅的炭。牠開心地搖著尾巴，就跟小熊一模一樣。',
      fx: 'shake',
      en: {
        text: 'Just before dawn, all the knocking stopped at once. The silence was terrible.\n\nThen, from the kitchen, came a bark.\n\nWoof! Woof-woof!\n\nZhe jumped up. "It\'s Bear! Bear came back!"\n\nIt sounded exactly like Bear. There was the scratching of claws on the door too, and that whiny little whimper Bear made when he wanted a cuddle.\n\n"Zhe, that\'s not—"\n\nBut Zhe had already run into the kitchen. He was only seven. He loved Bear so much. He knelt in front of the nailed-up dog flap and shouted through the crack:\n\n"Bear! Come in! Come in, quick!"\n\nI ran over and clapped my hand over his mouth. Too late.\n\nThe kitchen went as cold as a freezer. One by one, the nails in the dog flap began to slide back out on their own.\n\nPing. Ping. Ping.\n\nThe dog flap slowly swung open.',
        after: 'Something black, three times bigger than Bear, squeezed through. Its eyes glowed like red-hot coals. And it wagged its tail happily, just like Bear used to.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'fridge', x: 0.15, row: 0 },
          { p: 'door', x: 0.62, row: 0 },
          { p: 'table', x: 0.35, row: 1 },
          { p: 'smallkid', x: 0.32, row: 2, c: '#e8c33a' },
          { p: 'girl', x: 0.15, row: 3, c: '#3a7bd5' },
          { p: 'wolf', x: 0.65, row: 3, pop: true },
        ],
      },
    },
    {
      text: '手電筒的燈泡啪地爆掉了。\n\n黑暗裡，我只聽得見聲音。媽媽的尖叫、桌子翻倒、爸爸在吼。還有一種濕濕的喘氣聲，在地板上繞著我們打轉。\n\n我緊緊抓著阿哲的手。\n\n「姊姊，」他在黑暗裡說，「好冷。」\n\n一陣冰冷的風從我身邊刷過去。我手裡一空。\n\n「阿哲！」\n\n我在地上亂摸，摸到桌腳，摸到碎掉的碗，摸到——一隻小手。冰冰的。\n\n「姊姊，我在這裡。」\n\n窗外，第一道灰白的光照進來了。天亮了。\n\n那個黑色的東西不見了，雪地上有一串大大的腳印往森林跑去。爸爸的手臂受了傷，媽媽在發抖，可是我們四個人，都還在。\n\n阿哲站在窗邊，背對著我，看著森林。\n\n「小熊說，」他輕輕地說，「牠下次還會再來玩。」',
      en: {
        text: 'The flashlight bulb burst with a pop.\n\nIn the dark, all I had were sounds. Mom screaming. A table crashing over. Dad roaring. And a wet, panting sound circling us across the floor.\n\nI held on tight to Zhe\'s hand.\n\n"Sis," he said in the dark. "I\'m so cold."\n\nAn icy wind swept past me. My hand was suddenly empty.\n\n"ZHE!"\n\nI groped wildly across the floor. I felt a table leg. Broken bowls. And then... a small hand. An icy one.\n\n"Sis, I\'m right here."\n\nOutside the window, the first grey light came in. It was dawn.\n\nThe black thing was gone. A line of huge paw prints ran across the snow into the forest. Dad\'s arm was hurt and Mom was shaking, but all four of us were still here.\n\nZhe stood at the window with his back to me, looking out at the forest.\n\n"Bear says," he said softly, "he\'ll come back and play again next time."',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'window', x: 0.65, row: 0 },
          { p: 'table', x: 0.3, row: 1 },
          { p: 'dad', x: 0.18, row: 2, c: '#3d6b4a' },
          { p: 'mom', x: 0.36, row: 2, c: '#b8343a' },
          { p: 'girl', x: 0.45, row: 3, c: '#3a7bd5' },
          { p: 'smallkid', x: 0.68, row: 3, c: '#e8c33a', flip: true },
        ],
      },
    },
    {
      text: '早上九點，除雪車開上山了。警察來了，救護車也來了。他們在森林裡找了一整天，沒有找到佐藤爺爺。\n\n我們什麼都說了，可是大人們只是互相看一眼，在本子上寫：失溫，迷失方向。\n\n下午，我們終於坐上車，往機場出發。\n\n阿哲一路上都好安靜。他把外套的帽子拉得低低的，說太陽好刺眼。他把媽媽給的飯糰推開，說他不餓。\n\n「嚇壞了吧。」媽媽摸摸他的臉，「手怎麼這麼冰。」\n\n我坐在他旁邊，一直偷偷看他。黃色的圍巾，鼻子上的小雀斑，缺了一顆的門牙，都是阿哲。\n\n車窗起霧了。我呼出來的氣，在玻璃上留下一片白。\n\n阿哲那一邊的玻璃，乾乾淨淨的。\n\n我告訴自己：是我想太多了。都結束了。',
      en: {
        text: 'At nine in the morning, the snowplow came up the mountain. The police came, and an ambulance too. They searched the forest all day, but they never found Mr. Sato.\n\nWe told them everything. The grown-ups just glanced at each other and wrote in their notebooks: hypothermia, got lost.\n\nThat afternoon, we finally got in a car and headed for the airport.\n\nZhe was very quiet the whole way. He pulled his hood down low and said the sun hurt his eyes. He pushed away the rice ball Mom gave him and said he wasn\'t hungry.\n\n"Poor thing, he\'s had a fright," Mom said, touching his cheek. "Why are your hands so cold?"\n\nI sat next to him, sneaking looks. Yellow scarf. Little freckles on his nose. One missing front tooth. It was Zhe. All of it was Zhe.\n\nThe car windows were fogging up. My breath left a patch of white on the glass.\n\nOn Zhe\'s side, the glass was perfectly clear.\n\nI told myself I was imagining things. It was over. It was all over.',
      },
      scene: {
        bg: 'day',
        layers: [
          { p: 'cabin', x: 0.25, row: 0 },
          { p: 'pinetrees', x: 0.78, row: 0 },
          { p: 'car', x: 0.55, row: 1 },
          { p: 'mom', x: 0.2, row: 2, c: '#b8343a' },
          { p: 'girl', x: 0.42, row: 3, c: '#3a7bd5' },
          { p: 'smallkid', x: 0.62, row: 3, c: '#e8c33a' },
        ],
      },
    },
    {
      text: '高速公路上，爸爸開到時速八十公里。天色又暗了，窗外的雪一片一片往後飛。\n\n我靠著車窗，眼睛快閉上了。旁邊的阿哲一直盯著前方，一句話也沒說。\n\n叩、叩、叩。\n\n我整個人僵住。\n\n很輕。很有禮貌。就在我耳朵旁邊的玻璃上。\n\n爸爸和媽媽在前座聊天，好像什麼都沒聽見。\n\n叩、叩、叩。\n\n「姊姊。」外面有一個聲音，被風吹得斷斷續續，可是我聽得出來，那是阿哲。\n\n「姊姊，好冷喔……我找了你們一整晚……你讓我進去，好不好？」\n\n我的心臟幾乎停了。\n\n外面是阿哲。那坐在我旁邊的，是誰？\n\n我慢慢地、慢慢地轉頭，看向車窗——',
      after: '阿哲貼在窗外，臉白得像雪，眼睛紅得像炭。時速八十公里的風裡，他的頭髮一動也不動。',
      fx: 'shake',
      en: {
        text: 'On the highway, Dad drove at eighty kilometers an hour. It was getting dark again, and the snow outside streamed past the windows.\n\nI leaned against the window, my eyes almost closing. Beside me, Zhe stared straight ahead. He didn\'t say a word.\n\nKnock. Knock. Knock.\n\nI froze.\n\nSoft. Polite. On the glass, right next to my ear.\n\nMom and Dad were chatting in the front seat. They didn\'t seem to hear a thing.\n\nKnock. Knock. Knock.\n\n"Sis." A voice outside, broken up by the wind. But I knew that voice. It was Zhe.\n\n"Sis, it\'s so cold... I\'ve been looking for you all night... Let me in, okay?"\n\nMy heart almost stopped.\n\nIf Zhe was outside, then who was sitting next to me?\n\nSlowly, slowly, I turned my head toward the window.',
        after: 'Zhe was pressed against the glass, his face white as snow, his eyes red as burning coals. In the eighty-kilometer-an-hour wind, not one hair on his head was moving.',
      },
      scene: {
        bg: 'snow',
        layers: [
          { p: 'pinetrees', x: 0.25, row: 0 },
          { p: 'lamppost', x: 0.75, row: 0 },
          { p: 'car', x: 0.45, row: 1, s: 1.3 },
          { p: 'girl', x: 0.35, row: 2, c: '#3a7bd5' },
          { p: 'vampkid', x: 0.68, row: 3, c: '#e8c33a', pop: true },
        ],
      },
    },
    {
      text: '我轉回來。\n\n坐在我旁邊的阿哲，圍著黃色的圍巾，正看著我。他沒有看窗外，好像早就知道外面有什麼。\n\n「姊姊。」他把一根冰冰的手指，輕輕放在我的嘴唇上。\n\n「不可以說請進喔。」\n\n他笑了，露出缺了一顆的門牙。我發現，門牙旁邊的那兩顆牙齒，比昨天尖了一點點。\n\n窗外，另一個阿哲還在敲。叩、叩、叩。\n\n前座的媽媽轉過頭來，笑著問：「你們兩個在玩什麼？」\n\n我張開嘴，卻說不出話。\n\n因為我不知道。我不知道哪一個，才是我真正的弟弟。也許，兩個都不是。\n\n我只知道，回家還有很遠很遠的路。\n\n而天，已經完全黑了。',
      fx: 'whisper',
      en: {
        text: 'I turned back.\n\nThe Zhe sitting beside me, in his yellow scarf, was looking at me. He wasn\'t looking at the window. It was like he already knew what was out there.\n\n"Sis." He laid one icy finger gently on my lips.\n\n"You can\'t say come in, okay?"\n\nHe smiled, showing the gap where his front tooth was missing. And I saw that the two teeth next to the gap were a tiny bit sharper than yesterday.\n\nOutside, the other Zhe kept knocking. Knock, knock, knock.\n\nMom turned around in the front seat and smiled. "What are you two playing?"\n\nI opened my mouth, but nothing came out.\n\nBecause I didn\'t know. I didn\'t know which one was my real brother. Maybe neither of them was.\n\nAll I knew was that home was still a long, long way away.\n\nAnd the sky had gone completely dark.',
      },
      scene: {
        bg: 'night',
        layers: [
          { p: 'pinetrees', x: 0.5, row: 0 },
          { p: 'car', x: 0.5, row: 1 },
          { p: 'eyes', x: 0.85, row: 1 },
          { p: 'girl', x: 0.38, row: 3, c: '#3a7bd5' },
          { p: 'smallkid', x: 0.58, row: 3, c: '#e8c33a' },
        ],
      },
    },
  ],
};
