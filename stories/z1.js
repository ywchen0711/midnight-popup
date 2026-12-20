export default {
  id: 'z1',
  book: 'zombie',
  title: '霧谷鎮的鐘聲',
  sub: 'The Bell of Fog Valley',
  blurb: '鐘聲一停，睡在後山的人就會醒來。今晚，阿公不能敲鐘了。',
  en: { title: 'The Bell of Fog Valley', blurb: 'When the bell stops, the ones sleeping on the back hill wake up. Tonight, Grandpa can\'t ring it.' },
  pages: [
    {
      text: '霧谷鎮藏在山坳裡：一條老街，一間安靈宮，宮後是一整面山坡的墓仔埔。\n\n每年農曆七月的最後一晚，霧會從墓仔埔流下來。不是飄，是流，像灰白色的水，一階一階漫過石階，漫過老街，漫進每一道門縫。\n\n那一晚，全鎮的人都要關門、關窗、關燈。只有一個人不睡，就是安靈宮鐘樓上的敲鐘人。他要整夜敲鐘，一下接一下，直到天亮。\n\n大人說，那是為了「讓他們繼續睡」。\n\n我問過阿公，「他們」是誰。阿公正在磨鐘槌，頭也沒抬：「睡在後山的人。」\n\n阿公敲了四十二年的鐘。\n\n今年，他倒下了。',
      en: {
        text: 'Fog Valley is tucked into a fold in the mountains: one old street, one temple called Resting Souls, and behind it a whole hillside of graves.\n\nEvery year, on the last night of Ghost Month, the fog comes down from the graveyard. It doesn\'t drift. It flows, like grey-white water, spilling down the stone steps one by one, over the old street, and in through the crack under every door.\n\nThat night, everyone in town shuts their doors, shuts their windows and turns off their lights. Only one person stays awake: the bell-ringer up in the temple\'s bell tower. He has to ring the bell all night, one stroke after another, until dawn.\n\nThe grown-ups say it\'s to "keep them sleeping."\n\nI once asked Grandpa who "they" were. He was sanding his bell mallet and didn\'t even look up. "The ones sleeping on the back hill."\n\nGrandpa had rung that bell for forty-two years.\n\nThis year, he collapsed.',
      },
      scene: {
        bg: 'fog',
        layers: [
          { p: 'graves', x: 0.5, row: 0 },
          { p: 'temple', x: 0.3, row: 1 },
          { p: 'deadtree', x: 0.8, row: 1 },
          { p: 'lamppost', x: 0.6, row: 2 },
          { p: 'oldman', x: 0.4, row: 3, c: '#7a4a2a' },
        ],
      },
    },
    {
      text: '阿公躺在床上，臉白得像糊紙。他咳一聲，整張床都在抖。\n\n「阿哲，」他抓住我的手，手指冰得嚇人，「今晚你去敲。帶阿珊去，兩個人輪流。」\n\n阿珊是我表姐，十二歲，膽子比我大，這時正站在門口啃指甲。\n\n阿公從枕頭下摸出一把銅鑰匙，又伸出三根手指。\n\n「第一，鐘聲不能停。停了，就在心裡數，數到一百以前一定要再敲。第二，霧裡有人叫你的名字，不要應。第三，天亮以前，誰敲門都不能開。」\n\n「誰都不行？」\n\n「誰都不行。」阿公盯著我，「就算是我。」\n\n他在我手腕綁了一條紅線，也在自己手腕綁了一條。「這樣，阿公就找得到你。」',
      en: {
        text: 'Grandpa lay in bed, his face as white as paper. Every time he coughed, the whole bed shook.\n\n"Zhe," he said, grabbing my hand. His fingers were frighteningly cold. "Tonight, you ring the bell. Take Shan with you. Take turns."\n\nShan is my cousin. She\'s twelve and braver than me, and right then she was standing in the doorway chewing her nails.\n\nGrandpa pulled a brass key from under his pillow. Then he held up three fingers.\n\n"One: the bell must not stop. If it stops, count in your head, and ring it again before you reach one hundred. Two: if someone in the fog calls your name, don\'t answer. Three: until the sun comes up, don\'t open the door, no matter who knocks."\n\n"No matter who?"\n\n"No matter who." Grandpa stared at me. "Not even me."\n\nHe tied a red thread around my wrist, and another around his own. "That way, Grandpa can always find you."',
      },
      scene: {
        bg: 'candle',
        layers: [
          { p: 'window', x: 0.75, row: 0 },
          { p: 'bed', x: 0.35, row: 1 },
          { p: 'oldman', x: 0.35, row: 2, c: '#7a4a2a' },
          { p: 'boy', x: 0.6, row: 2, c: '#3a6ea5' },
          { p: 'girl', x: 0.85, row: 3, c: '#c0392b', flip: true },
          { p: 'candles', x: 0.12, row: 3 },
        ],
      },
    },
    {
      text: '太陽還沒下山，霧已經爬到了墓仔埔的半山腰。\n\n我和阿珊沿著老街走。每一家的鐵門都拉下來了，門上貼著黃色的符。一隻黑狗趴在雜貨店門口，一動也不動。我們經過的時候，牠沒有叫，也沒有轉頭。\n\n牠的眼睛，一直盯著山上。\n\n「你看，」阿珊小聲說，「金紙店的陳伯沒關門。」\n\n陳伯是每年幫阿公顧香火的人。他的店門開著一條縫，裡面黑漆漆的，櫃臺上一碗麵還冒著熱氣，筷子掉在地上。\n\n「陳伯？」我喊。\n\n沒有人回答。只有麵的熱氣，一縷一縷往門外飄，飄向後山的方向，好像被什麼東西吸了過去。',
      en: {
        text: 'The sun hadn\'t even set, but the fog had already crept halfway down the graveyard hill.\n\nShan and I walked along the old street. Every shop had its metal shutter pulled down, with a yellow paper charm stuck on it. A black dog lay in front of the general store, completely still. When we passed, it didn\'t bark. It didn\'t turn its head.\n\nIts eyes stayed fixed on the hill.\n\n"Look," Shan whispered. "Uncle Chen\'s shop is still open."\n\nUncle Chen sold incense and spirit money, and every year he helped Grandpa keep the temple incense burning. His door was open just a crack. Inside it was pitch dark. On the counter, a bowl of noodles was still steaming. The chopsticks lay on the floor.\n\n"Uncle Chen?" I called.\n\nNo one answered. There was only the steam from the noodles, curling out the door in thin wisps, drifting toward the back hill, as if something out there was breathing it in.',
      },
      scene: {
        bg: 'dusk',
        layers: [
          { p: 'townrow', x: 0.5, row: 0 },
          { p: 'lamppost', x: 0.15, row: 1 },
          { p: 'dog', x: 0.8, row: 2, c: '#222' },
          { p: 'boy', x: 0.35, row: 3, c: '#3a6ea5' },
          { p: 'girl', x: 0.5, row: 3, c: '#c0392b' },
        ],
      },
    },
    {
      text: '安靈宮的鐘樓有三層，木頭樓梯踩上去會唉唉叫。最上面掛著一口青銅大鐘，比我還高，表面長滿綠色的鏽。\n\n我用鑰匙鎖好樓下的門，爬上去，拉起綁在鐘槌上的粗麻繩。\n\n噹——\n\n聲音大得我耳朵發麻。整座鐘樓都在震，灰塵從屋頂撒下來。\n\n阿珊在旁邊數著節拍。太陽沉下去了。霧從山坡上漫下來，吞掉了墓碑，吞掉了宮後的龍眼樹，吞掉了老街的路燈，一盞，一盞，又一盞。\n\n最後，整個霧谷鎮只剩下我們這座鐘樓，像一座孤島，浮在白茫茫的海上。\n\n然後，霧裡傳來了聲音。\n\n沙。沙。沙。\n\n是腳步聲。很多很多的腳步聲。',
      fx: 'whisper',
      en: {
        text: 'The bell tower at Resting Souls Temple had three floors, and the wooden stairs groaned with every step. At the very top hung a huge bronze bell, taller than me, crusted with green rust.\n\nI locked the door downstairs with the key, climbed up, and pulled the thick rope tied to the striker.\n\nBONNNG.\n\nIt was so loud my ears went numb. The whole tower shook, and dust rained down from the roof.\n\nShan counted out the beat beside me. The sun sank. The fog poured down the hillside. It swallowed the gravestones. It swallowed the longan trees behind the temple. It swallowed the streetlights on the old street, one, then another, then another.\n\nIn the end, all that was left of Fog Valley was our bell tower, like a tiny island floating on a white sea.\n\nThen, from inside the fog, came a sound.\n\nShff. Shff. Shff.\n\nFootsteps. Lots and lots of footsteps.',
      },
      scene: {
        bg: 'fog',
        layers: [
          { p: 'graves', x: 0.7, row: 0 },
          { p: 'temple', x: 0.4, row: 1, s: 1.3 },
          { p: 'pinetrees', x: 0.85, row: 1 },
          { p: 'boy', x: 0.35, row: 2, c: '#3a6ea5' },
          { p: 'girl', x: 0.55, row: 2, c: '#c0392b' },
          { p: 'lantern', x: 0.2, row: 3 },
        ],
      },
    },
    {
      text: '我拉繩子的手沒有停。\n\n快到半夜的時候，樓下傳來敲門聲。咚、咚、咚。\n\n「阿哲啊！開門！」是陳伯的聲音，喘得很厲害，「霧太大了，我回不了家，讓我進去躲一下！」\n\n我看向阿珊。阿珊用力搖頭。\n\n「阿哲，拜託啦，陳伯的腳好冷……」那聲音越來越近，好像嘴巴貼在門板上，「好冷，好冷喔……」\n\n我想起那碗還冒著熱氣的麵，想起掉在地上的筷子。\n\n我趴到樓板的破洞旁，往下看。門縫透進一線月光，陳伯就站在那裡，背對著我們，低著頭。\n\n「陳伯？」我小聲叫。\n\n他的身體沒有動。\n\n可是他的頭，慢慢地，轉了過來。',
      after: '一直轉，一直轉。他的身體還背對著我，臉卻已經朝上看著我了。兩顆眼珠白得像煮熟的蛋。「找——到——你——了。」',
      fx: 'shake',
      en: {
        text: 'My hands never stopped pulling the rope.\n\nClose to midnight, someone knocked on the door downstairs. Thud. Thud. Thud.\n\n"Zhe! Open up!" It was Uncle Chen, gasping for breath. "The fog\'s too thick, I can\'t get home. Let me in for a bit!"\n\nI looked at Shan. Shan shook her head hard.\n\n"Zhe, please. Uncle Chen\'s feet are so cold..." The voice was getting closer, as if his mouth was pressed right against the door. "So cold. So cold..."\n\nI thought about the bowl of noodles that was still steaming. The chopsticks on the floor.\n\nI crawled to a hole in the floorboards and looked down. A thin line of moonlight came through the gap in the door. Uncle Chen was standing there with his back to us, head bowed.\n\n"Uncle Chen?" I whispered.\n\nHis body didn\'t move.\n\nBut his head, slowly, began to turn.',
        after: 'It kept turning. And turning. His back was still to me, but his face was looking straight up at me. His eyes were as white as boiled eggs. "Found... you..."',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'stairs', x: 0.25, row: 0 },
          { p: 'door', x: 0.65, row: 1 },
          { p: 'boy', x: 0.15, row: 2, c: '#3a6ea5' },
          { p: 'girl', x: 0.35, row: 2, c: '#c0392b' },
          { p: 'zombie', x: 0.65, row: 3, pop: true },
        ],
      },
    },
    {
      text: '我往後一倒，跌坐在地上。樓下的門被撞了一下，兩下，門閂嘎嘎響，還好撐住了。\n\n「繼續敲！」阿珊尖叫。\n\n我爬起來，死命拉繩。噹——噹——\n\n撞門聲停了。\n\n阿珊的臉白得像紙：「陳伯……他不是睡在後山的人。他是今天晚上才……所以鐘聲管不到他。」\n\n我不敢回答，只好往窗外看。霧變薄了一點，薄到看得見老街。\n\n老街上站滿了人。\n\n他們穿著很舊很舊的衣服，有的穿壽衣，有的只剩半邊袖子。他們全都閉著眼睛，臉朝著鐘樓。鐘聲一響，他們就停住，輕輕地搖，像在夢裡聽搖籃曲。\n\n可是每次尾音一散，他們就往前挪一小步。',
      en: {
        text: 'I fell backwards onto the floor. Something slammed into the door downstairs. Once. Twice. The bolt rattled, but it held.\n\n"Keep ringing!" Shan screamed.\n\nI scrambled up and hauled on the rope with everything I had. BONNNG. BONNNG.\n\nThe banging stopped.\n\nShan\'s face was white as paper. "Uncle Chen... he isn\'t one of the ones sleeping on the hill. He only... tonight. So the bell can\'t hold him."\n\nI didn\'t dare answer, so I looked out the window. The fog had thinned a little. Just enough to see the old street.\n\nThe old street was full of people.\n\nThey wore very, very old clothes. Some wore burial robes. Some had only half a sleeve left. All of them had their eyes shut, and all of them faced the bell tower. Each time the bell rang, they stopped and swayed gently, like they were hearing a lullaby in their sleep.\n\nBut every time the sound faded away, they shuffled one small step closer.',
      },
      scene: {
        bg: 'fog',
        layers: [
          { p: 'townrow', x: 0.5, row: 0 },
          { p: 'lamppost', x: 0.85, row: 1 },
          { p: 'horde', x: 0.45, row: 1 },
          { p: 'zombie', x: 0.7, row: 2 },
          { p: 'window', x: 0.2, row: 3 },
        ],
      },
    },
    {
      text: '凌晨一點，我的手臂已經抬不起來了。阿珊接過繩子，換我數節拍。\n\n麻繩被拉了四十二年，早就磨得毛毛的。我看見它在鐘槌那一頭，一根一根地斷開，像頭髮一樣。\n\n「阿珊，繩子——」\n\n啪。\n\n繩子斷了。阿珊跌在地上，手裡抓著半截麻繩。鐘聲的尾音在霧裡慢慢散掉，然後，整個世界好安靜。\n\n一。二。三。我在心裡數。\n\n我撲過去想推鐘槌，可是它掛得太高，我跳了三次都搆不到。\n\n二十。二十一。\n\n阿珊爬到窗邊，突然不動了。\n\n「阿哲，」她的聲音細得像蚊子，「你過來看。」\n\n我慢慢走到窗邊，往下看。',
      after: '老街上，幾百個死人，在同一秒睜開了眼睛。幾百雙白色的眼珠，一起往上翻，盯著我們。',
      fx: 'dark',
      en: {
        text: 'By one in the morning, I couldn\'t lift my arms anymore. Shan took the rope, and I counted the beat.\n\nThat rope had been pulled for forty-two years. It was worn and fuzzy. Up by the striker, I saw it snapping, one strand at a time, like hairs.\n\n"Shan, the rope—"\n\nSNAP.\n\nThe rope broke. Shan fell to the floor, holding half of it. The last of the bell\'s sound faded slowly into the fog. And then the whole world went quiet.\n\nOne. Two. Three. I counted in my head.\n\nI jumped for the striker to push it, but it hung too high. I tried three times and couldn\'t reach.\n\nTwenty. Twenty-one.\n\nShan had crawled to the window. Suddenly she went completely still.\n\n"Zhe," she said, in a voice as thin as a mosquito\'s. "Come and look."\n\nI walked slowly to the window and looked down.',
        after: 'Down on the old street, hundreds of dead people opened their eyes at the same second. Hundreds of white eyes rolled upward. All of them staring at us.',
      },
      scene: {
        bg: 'fog',
        layers: [
          { p: 'townrow', x: 0.5, row: 0 },
          { p: 'horde', x: 0.3, row: 1 },
          { p: 'girl', x: 0.75, row: 2, c: '#c0392b', flip: true },
          { p: 'boy', x: 0.9, row: 2, c: '#3a6ea5', flip: true },
          { p: 'eyes', x: 0.45, row: 3, s: 1.3, pop: true },
        ],
      },
    },
    {
      text: '我抓起半截繩子，踩著阿珊的肩膀往上爬。\n\n樓下傳來指甲刮木門的聲音，好多好多隻手在刮，像一群老鼠在啃。\n\n六十二。六十三。\n\n我的手指一直抖，繩頭穿了兩次都穿不過鐘槌的鐵環。阿珊在下面哭喊：「快點！快點！」\n\n喀啦。樓下的門閂斷了。\n\n八十八。八十九。\n\n樓梯開始響。有東西進來了，正一階一階往上爬。\n\n九十五。\n\n我把繩子打了一個死結，整個人往下一墜——\n\n噹——！\n\n樓梯上的聲音停住了。\n\n我一下一下拉著，拉到手掌磨破皮。過了很久很久，樓下的東西才一步一步，退了出去。\n\n我和阿珊抱在一起，誰都不敢說話。鐘聲繼續響著，像心跳。',
      fx: 'heartbeat',
      en: {
        text: 'I grabbed the broken rope and climbed up onto Shan\'s shoulders.\n\nFrom downstairs came the sound of fingernails scraping the wooden door. So many hands scraping, like a swarm of rats gnawing.\n\nSixty-two. Sixty-three.\n\nMy fingers wouldn\'t stop shaking. Twice I tried to thread the rope through the iron ring on the striker, and twice I missed. Shan was crying underneath me. "Hurry! Hurry!"\n\nCRACK. The bolt on the door downstairs broke.\n\nEighty-eight. Eighty-nine.\n\nThe stairs began to creak. Something was inside. It was climbing, one step at a time.\n\nNinety-five.\n\nI tied the tightest knot I could and dropped my whole weight onto the rope—\n\nBONNNG!\n\nThe sound on the stairs stopped.\n\nI kept pulling, stroke after stroke, until the skin on my palms rubbed raw. A long, long time later, whatever was downstairs backed out, one step at a time.\n\nShan and I held on to each other. Neither of us dared to speak. The bell kept ringing, like a heartbeat.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'stairs', x: 0.7, row: 0 },
          { p: 'web', x: 0.15, row: 0 },
          { p: 'boy', x: 0.35, row: 2, c: '#3a6ea5' },
          { p: 'girl', x: 0.5, row: 2, c: '#c0392b' },
          { p: 'hands', x: 0.8, row: 3 },
        ],
      },
    },
    {
      text: '凌晨三點，阿珊的手機亮了。是我媽。\n\n「阿哲！阿公有沒有去你們那裡？」媽媽的聲音在發抖，「我起來倒水，他的床是空的，大門開著……他的拖鞋還在門口。」\n\n我的背脊一下子變冷。阿公病成那樣，連下床都要人扶。可是他光著腳，自己走進了霧裡。\n\n「他是不是不放心我們，」阿珊小聲說，「想自己來敲？」\n\n我拚命往窗外看。霧又變濃了，老街上的死人一個一個沉回白色裡，只剩下一團一團模糊的影子。\n\n然後，我看到了。\n\n有一個影子跟其他的不一樣。他不是在晃，是在走。一步，一步，穩穩地，從我家的方向，沿著老街走過來。\n\n他穿著咖啡色的毛衣。\n\n那是阿公的毛衣。',
      en: {
        text: 'At three in the morning, Shan\'s phone lit up. It was my mom.\n\n"Zhe! Has Grandpa come to you?" Her voice was shaking. "I got up for some water and his bed was empty. The front door was open... his slippers are still by the door."\n\nA chill ran down my back. Grandpa was so sick he needed help just to get out of bed. But he had walked out into the fog on his own, barefoot.\n\n"Maybe he was worried about us," Shan whispered. "Maybe he wants to ring the bell himself?"\n\nI pressed against the window, staring out. The fog had thickened again. The dead on the old street were sinking back into the white, one by one, until they were only blurry shapes.\n\nThen I saw it.\n\nOne shape wasn\'t like the others. It wasn\'t swaying. It was walking. One step, then another, steady and sure, coming up the old street from the direction of my house.\n\nIt was wearing a brown sweater.\n\nGrandpa\'s sweater.',
      },
      scene: {
        bg: 'fog',
        layers: [
          { p: 'townrow', x: 0.5, row: 0 },
          { p: 'shadow', x: 0.25, row: 1 },
          { p: 'oldman', x: 0.6, row: 2, c: '#7a4a2a' },
          { p: 'girl', x: 0.85, row: 3, c: '#c0392b', flip: true },
          { p: 'phone', x: 0.72, row: 3 },
        ],
      },
    },
    {
      text: '「阿公！」我差一點叫出來，阿珊一把摀住我的嘴。\n\n那個影子走到鐘樓底下，停住了。老街上那些閉著眼睛的死人，竟然一個一個往兩邊讓開，好像在讓路給他。\n\n「阿哲——」\n\n是阿公的聲音。沙沙的，啞啞的，跟每天早上叫我起床的聲音一模一樣。\n\n「阿哲——阿公來了——你應一聲，讓阿公知道你在哪裡——」\n\n第二條規則：霧裡有人叫你的名字，不要應。\n\n我咬著嘴唇，眼淚一直掉。阿珊也在哭，可是她的手沒有放開。\n\n「阿哲——」\n\n那個聲音越來越輕，也越來越近，好像不是從樓下傳來，而是從窗戶外面。\n\n可是窗戶在三樓。\n\n風把霧吹開了一個洞。我看見了窗外的東西。',
      after: '阿公的臉貼在窗玻璃上，眼睛白得沒有一點黑。他的手腕上綁著紅線，跟我手上的一模一樣。',
      fx: 'whisper',
      en: {
        text: '"Grandpa!" I almost shouted it. Shan clapped her hand over my mouth.\n\nThe shape walked right up to the foot of the bell tower and stopped. The dead on the old street, eyes still shut, stepped aside one by one, as if they were making way for him.\n\n"Zhe..."\n\nIt was Grandpa\'s voice. Raspy and hoarse, exactly like the voice that woke me up every morning.\n\n"Zhe... Grandpa\'s here... Answer me, so Grandpa knows where you are..."\n\nRule number two: if someone in the fog calls your name, don\'t answer.\n\nI bit my lip. The tears kept coming. Shan was crying too, but she didn\'t take her hand away.\n\n"Zhe..."\n\nThe voice was getting softer. And closer. It didn\'t seem to come from downstairs anymore. It seemed to come from right outside the window.\n\nBut the window was on the third floor.\n\nThe wind blew a hole in the fog. I saw what was outside the window.',
        after: 'Grandpa\'s face was pressed against the glass. His eyes were white, with no black in them at all. Around his wrist was a red thread, exactly like mine.',
      },
      scene: {
        bg: 'night',
        layers: [
          { p: 'window', x: 0.5, row: 0, s: 1.3 },
          { p: 'boy', x: 0.2, row: 2, c: '#3a6ea5' },
          { p: 'girl', x: 0.32, row: 2, c: '#c0392b' },
          { p: 'zombie', x: 0.6, row: 3, c: '#7a4a2a', pop: true },
        ],
      },
    },
    {
      text: '我尖叫著往後退，撞上了大鐘。\n\n噹——\n\n窗外的臉不見了。\n\n接下來的聲音，是從樓梯傳來的。\n\n叩。叩。叩。\n\n是光腳踩在木頭上的聲音，一階一階往上。鐘聲一響，別的死人都會停住，可是這個腳步沒有停。\n\n阿珊說得對。鐘聲只管得住睡在後山的人，管不住今天晚上才死的人。\n\n腳步聲停在樓板的活門下面。\n\n「阿哲，」阿公的聲音好溫柔，「你手痠了吧？開門，換阿公來敲。你去睏，阿公在這裡。」\n\n我的手放在活門的門栓上。\n\n那真的是阿公的聲音。我好想再聽他叫我一次。\n\n「就算是我。」阿公說過。\n\n就算是我。',
      fx: 'heartbeat',
      en: {
        text: 'I screamed and stumbled backwards, straight into the bell.\n\nBONNNG.\n\nThe face at the window was gone.\n\nThe next sound came from the stairs.\n\nTap. Tap. Tap.\n\nBare feet on wood, coming up one step at a time. When the bell rang, all the other dead stopped. These footsteps didn\'t.\n\nShan was right. The bell could only hold the ones sleeping on the hill. It couldn\'t hold someone who had died tonight.\n\nThe footsteps stopped right under the trapdoor in the floor.\n\n"Zhe," said Grandpa\'s voice, so gently. "Your arms must be tired. Open up and let Grandpa ring it. You go to sleep. Grandpa\'s here."\n\nMy hand was on the trapdoor\'s bolt.\n\nIt really was Grandpa\'s voice. I wanted so badly to hear him say my name one more time.\n\n"Not even me," Grandpa had said.\n\nNot even me.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'stairs', x: 0.3, row: 0 },
          { p: 'candles', x: 0.85, row: 1 },
          { p: 'door', x: 0.55, row: 1 },
          { p: 'boy', x: 0.55, row: 2, c: '#3a6ea5' },
          { p: 'girl', x: 0.2, row: 3, c: '#c0392b' },
        ],
      },
    },
    {
      text: '我把手從門栓上拿開。\n\n「阿公，」我哭著說，「天亮你再來。」\n\n活門下面安靜了很久。久到我以為他走了。久到我聽見阿珊拉繩子的喘氣聲，和我自己的心跳。\n\n然後，活門開始往上拱。一下。兩下。木板中間裂開一條縫，門栓的釘子一根一根被拔出來，掉在地上叮叮響。\n\n「繼續敲！」我對阿珊喊，自己撲上去，用整個身體壓住活門。\n\n噹——噹——噹——\n\n木板在我肚子底下震動。我聞到泥土的味道，香灰的味道，還有阿公身上那種藥膏的味道。\n\n裂縫越來越大。一股冰冷的風從縫裡吹上來，吹在我的臉上。\n\n我低下頭，從縫裡往下看——',
      after: '一隻灰白的手從縫裡伸上來，緊緊抓住我的手腕，抓住那條紅線。樓下的聲音輕輕地說：「找到了。」',
      fx: 'shake',
      en: {
        text: 'I took my hand off the bolt.\n\n"Grandpa," I sobbed, "come back when it\'s light."\n\nUnder the trapdoor, it was quiet for a long time. So long I thought he had gone. So long I could hear Shan panting as she pulled the rope, and my own heart pounding.\n\nThen the trapdoor began to bulge upward. Once. Twice. A crack split the middle of the boards. The nails holding the bolt were pulled out one by one and dropped onto the floor. Clink. Clink.\n\n"Keep ringing!" I yelled at Shan, and threw myself onto the trapdoor, pressing it down with my whole body.\n\nBONNNG. BONNNG. BONNNG.\n\nThe boards shuddered under my stomach. I smelled earth. I smelled incense ash. And I smelled the medicine ointment Grandpa always wore.\n\nThe crack got wider. An icy wind blew up through it, onto my face.\n\nI lowered my head and looked down through the crack—',
        after: 'A grey-white hand shot up through the gap and clamped onto my wrist, right over the red thread. The voice below whispered, "Found you."',
      },
      scene: {
        bg: 'cellar',
        layers: [
          { p: 'candles', x: 0.15, row: 0 },
          { p: 'web', x: 0.85, row: 0 },
          { p: 'girl', x: 0.25, row: 2, c: '#c0392b' },
          { p: 'boy', x: 0.6, row: 2, c: '#3a6ea5' },
          { p: 'hands', x: 0.6, row: 3, s: 1.2, pop: true },
        ],
      },
    },
    {
      text: '我拚命拉，那隻手拚命扯。紅線勒進我的皮膚，好痛，好冰。\n\n阿珊放開麻繩，撲過來抱住我的腰。\n\n鐘聲停了。一。二。三。\n\n我聽見樓下老街上，幾百雙腳同時動了起來。\n\n十。十一。\n\n就在這時候，遠遠的，雞啼了。\n\n第一聲雞啼像一把刀，把霧劃開一道口子。灰藍色的光從東邊的山頭漏下來。\n\n手腕上的力氣忽然鬆了。紅線斷了。\n\n那隻手慢慢縮回裂縫裡。樓梯上的腳步聲，叩，叩，叩，往下走，走出門，走進正在退回山上的霧裡。\n\n我趴在窗邊，看著老街上的影子排成長長一列，慢慢走回墓仔埔。\n\n最後一個，穿著咖啡色的毛衣。他沒有回頭。',
      en: {
        text: 'I pulled with all my strength. The hand pulled harder. The red thread cut into my skin. It hurt. It was freezing.\n\nShan let go of the rope and threw her arms around my waist.\n\nThe bell stopped. One. Two. Three.\n\nDown on the old street, I heard hundreds of feet start moving at once.\n\nTen. Eleven.\n\nAnd just then, far away, a rooster crowed.\n\nThat first crow was like a knife, slicing a gash in the fog. Grey-blue light leaked down over the mountains in the east.\n\nThe grip on my wrist suddenly loosened. The red thread snapped.\n\nThe hand slid slowly back down through the crack. The footsteps on the stairs went tap, tap, tap, down and out the door, into the fog that was drawing back up the hill.\n\nI leaned on the windowsill and watched the shapes on the old street form one long line and walk slowly back to the graveyard.\n\nThe last one wore a brown sweater. He didn\'t look back.',
      },
      scene: {
        bg: 'dusk',
        layers: [
          { p: 'graves', x: 0.5, row: 0 },
          { p: 'pinetrees', x: 0.15, row: 0 },
          { p: 'horde', x: 0.45, row: 1, s: 0.8, flip: true },
          { p: 'oldman', x: 0.7, row: 2, c: '#7a4a2a', flip: true },
          { p: 'boy', x: 0.85, row: 3, c: '#3a6ea5' },
        ],
      },
    },
    {
      text: '早上，大人們在通往安靈宮的田埂上找到了阿公。\n\n他坐在田埂邊，背靠著一棵龍眼樹，光著腳，手裡緊緊握著他的鐘槌，好像只是走累了，坐下來休息一下。醫生說，他半夜就走了，是心臟。\n\n陳伯一直沒有找到。大家只在後山一座新翻開的土堆旁，撿到他的一隻拖鞋。\n\n阿公出殯那天，全鎮的人都來了。鎮長拍拍我的肩膀：「以後，霧谷鎮的鐘就交給你了。」\n\n大家都說，阿公是為了去敲鐘才走的，是英雄。\n\n我沒有告訴任何人樓梯上的腳步聲。也沒有告訴任何人，我手腕上那一圈紫黑色的指印，洗了七天都洗不掉。',
      en: {
        text: 'In the morning, the grown-ups found Grandpa on the narrow path through the fields that led to the temple.\n\nHe was sitting at the edge of the path, leaning against a longan tree, barefoot, gripping his bell mallet tight, as if he had just gotten tired from walking and sat down for a rest. The doctor said he had died in the middle of the night. His heart.\n\nUncle Chen was never found. All anyone found was one of his slippers, next to a freshly dug mound of earth on the back hill.\n\nOn the day of Grandpa\'s funeral, the whole town came. The mayor patted my shoulder. "From now on, Fog Valley\'s bell is yours."\n\nEveryone said Grandpa died trying to get to the bell. That he was a hero.\n\nI never told anyone about the footsteps on the stairs. And I never told anyone about the ring of purple-black finger marks around my wrist, which didn\'t wash off for seven days.',
      },
      scene: {
        bg: 'day',
        layers: [
          { p: 'temple', x: 0.6, row: 0 },
          { p: 'deadtree', x: 0.15, row: 1 },
          { p: 'coffin', x: 0.45, row: 2 },
          { p: 'mom', x: 0.2, row: 3, c: '#eeeeee' },
          { p: 'boy', x: 0.35, row: 3, c: '#eeeeee' },
          { p: 'girl', x: 0.75, row: 3, c: '#eeeeee', flip: true },
        ],
      },
    },
    {
      text: '阿公的頭七，是霧散以後的第七個晚上。\n\n那天晚上沒有霧。月亮很圓，整個鎮都很安靜，連一聲狗叫都沒有。媽媽早早就睡了，我把紅線剪下來的那一截，放在床頭。\n\n半夜，我被鐘聲吵醒。\n\n噹——噹、噹。\n\n我坐起來。那是阿公的節奏。四十二年，只有他會這樣敲：一長，兩短。\n\n可是安靈宮的鑰匙，就壓在我的枕頭底下。\n\n噹——噹、噹。\n\n我抱著棉被聽著，聽著聽著，眼淚掉了下來。也許阿公只是放心不下，回來敲最後一次。\n\n然後，鐘聲停了。\n\n我在心裡數。一。二。三……\n\n數到一百的時候，窗戶響了。\n\n叩。叩。叩。\n\n我的房間在二樓。',
      after: '窗外，阿公白色的眼睛貼著玻璃，笑著說：「阿哲，阿公手痠了。換你了。」他身後的老街上，站滿了人，全都抬著頭。',
      fx: 'dark',
      en: {
        text: 'Grandpa\'s Seventh Night, when the dead are said to come home one last time, fell on the seventh night after the fog lifted.\n\nThat night there was no fog. The moon was full, and the whole town was silent. Not even a dog barked. Mom went to bed early. I put the piece of red thread I\'d cut off my wrist beside my pillow.\n\nIn the middle of the night, the bell woke me.\n\nBONNNG... bong, bong.\n\nI sat up. That was Grandpa\'s rhythm. For forty-two years, only he had rung it that way: one long, two short.\n\nBut the key to the temple was right under my pillow.\n\nBONNNG... bong, bong.\n\nI hugged my blanket and listened. As I listened, the tears came. Maybe Grandpa just couldn\'t rest. Maybe he\'d come back to ring it one last time.\n\nThen the bell stopped.\n\nI counted in my head. One. Two. Three...\n\nWhen I reached one hundred, something tapped on the window.\n\nTap. Tap. Tap.\n\nMy room is on the second floor.',
        after: 'Outside, Grandpa\'s white eyes were pressed against the glass. He smiled. "Zhe, Grandpa\'s arms are tired. Your turn." Behind him, the old street was full of people, all of them looking up.',
      },
      scene: {
        bg: 'night',
        layers: [
          { p: 'curtains', x: 0.5, row: 0 },
          { p: 'window', x: 0.5, row: 1 },
          { p: 'bed', x: 0.2, row: 2 },
          { p: 'boy', x: 0.2, row: 3, c: '#3a6ea5' },
          { p: 'zombie', x: 0.65, row: 3, c: '#7a4a2a', pop: true },
        ],
      },
    },
  ],
};
