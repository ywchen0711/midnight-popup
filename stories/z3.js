export default {
  id: 'z3',
  book: 'zombie',
  title: '玉米田的呼喚',
  sub: 'The Calling in the Corn',
  blurb: '阿嬤說：田裡有人叫你的名字時，千萬不要回答。',
  en: { title: 'The Calling in the Corn', blurb: 'Grandma says: if someone in the field calls your name, never, ever answer.' },
  pages: [
    {
      text: '媽媽說，阿嬤一個人住在雲林鄉下，很寂寞，所以今年暑假，我和表姊小薇要去陪她住一個月。\n\n客運把我們丟在一條沒有人的產業道路旁邊，就開走了。四周安靜得只剩蟬聲，空氣裡有一股甜甜的、快要爛掉的玉米味。阿嬤的紅磚老厝站在路的盡頭，後面是一整片玉米田，一路綠到天邊。\n\n玉米比大人還高。風一吹，葉子互相摩擦，沙沙、沙沙，像有很多人在小聲講話。\n\n「好大喔。」小薇拿下耳機，「阿哲你看，田裡有稻草人。」\n\n我瞇起眼睛。田中間確實站著一個人形，背對著我們，一動也不動。\n\n可是我後來才知道，阿嬤從來沒有立過稻草人。',
      en: {
        text: 'Mom said Grandma lived all alone out in the Yunlin countryside and was very lonely. So this summer, my cousin Wei and I were going to stay with her for a whole month.\n\nThe bus dropped us beside an empty farm road and drove off. It was so quiet there was nothing but the buzz of cicadas, and the air smelled sweet, like corn that was just about to rot. Grandma\'s old red-brick farmhouse stood at the end of the road. Behind it was a cornfield, green all the way to the edge of the sky.\n\nThe corn was taller than a grown-up. When the wind blew, the leaves rubbed together, shhh, shhh, like lots of people whispering.\n\n"It\'s huge," Wei said, pulling out her earbuds. "Zhe, look. There\'s a scarecrow in the field."\n\nI squinted. Sure enough, in the middle of the field stood a human shape, its back to us, not moving at all.\n\nIt was only later that I found out Grandma had never put up a scarecrow.',
      },
      scene: {
        bg: 'day',
        layers: [
          { p: 'cornfield', x: 0.3, row: 0, s: 1.3 },
          { p: 'house', x: 0.8, row: 1 },
          { p: 'shadow', x: 0.25, row: 1, s: 0.6 },
          { p: 'boy', x: 0.45, row: 2, c: '#3a7bd5' },
          { p: 'girl', x: 0.6, row: 2, c: '#e8c33a' },
          { p: 'bushes', x: 0.15, row: 3 },
        ],
      },
    },
    {
      text: '晚餐是地瓜稀飯和菜脯蛋。阿嬤的手很瘦，她用筷子在碗邊敲了三下，然後豎起三根手指。\n\n「住在阿嬤這裡，有三條規矩。」她的聲音很輕，卻一個字一個字咬得很清楚，「第一，天黑以後，不准進玉米田。第二，地下室的門，一定要鎖好。第三——」\n\n她停了很久。窗外的玉米沙沙響了一下，又安靜下來，好像也在等她說完。\n\n「如果聽到有人在田裡叫你的名字，不管聽起來像誰，都不准回答。」\n\n小薇噗哧笑出來：「阿嬤，妳在講鬼故事喔？」\n\n阿嬤沒有笑。她轉頭看著牆上阿公的照片。照片裡的阿公穿著藍色格子襯衫，戴著斗笠。\n\n「你們阿公六年前說要去鎮上買肥料，」她說，「就再也沒有回來了。」',
      en: {
        text: 'Dinner was sweet potato porridge and pickled radish omelette. Grandma\'s hands were very thin. She tapped her chopsticks three times on the edge of her bowl, then held up three fingers.\n\n"While you stay with Grandma, there are three rules." Her voice was soft, but she said every word slowly and clearly. "One: after dark, you do not go into the cornfield. Two: the basement door must always be locked. Three—"\n\nShe stopped for a long time. Outside the window, the corn rustled once, then went quiet, as if it was waiting for her to finish too.\n\n"If you hear someone in the field calling your name, no matter who it sounds like, you do not answer."\n\nWei snorted with laughter. "Grandma, are you telling us a ghost story?"\n\nGrandma didn\'t laugh. She turned to look at the photo of Grandpa on the wall. In it, Grandpa wore a blue checked shirt and a woven straw hat.\n\n"Six years ago, your grandpa said he was going into town to buy fertiliser," she said. "He never came back."',
      },
      scene: {
        bg: 'candle',
        layers: [
          { p: 'portrait', x: 0.25, row: 0 },
          { p: 'window', x: 0.8, row: 0 },
          { p: 'table', x: 0.5, row: 1 },
          { p: 'oldwoman', x: 0.5, row: 2, c: '#6b4f8a' },
          { p: 'boy', x: 0.2, row: 3, c: '#3a7bd5' },
          { p: 'girl', x: 0.8, row: 3, c: '#e8c33a', flip: true },
        ],
      },
    },
    {
      text: '那天晚上很熱，我睡不著。\n\n窗戶外面就是玉米田。月光把每一根玉米都照成銀灰色，整片田安靜得很奇怪——連一隻青蛙都沒有叫。\n\n然後，玉米開始動了。\n\n不是被風吹的那種動。根本沒有風。是一排一排，從田的最深處，一路往房子這邊倒過來，又一路彈回去，好像有什麼東西在底下走路。\n\n沙沙。沙沙。沙沙。\n\n聲音在田邊停住了。\n\n我屏住呼吸，看見玉米田的邊緣，站著三個人影。他們排得很整齊，一個比一個矮，像在排隊。\n\n隔壁房間傳來阿嬤的聲音。她在念經嗎？不是。我把耳朵貼在牆上，才聽清楚她在說什麼。\n\n她在數數。「一、二、三。還差一個。」',
      fx: 'whisper',
      en: {
        text: 'That night was hot, and I couldn\'t sleep.\n\nRight outside my window was the cornfield. The moonlight turned every stalk silver-grey. The whole field was strangely quiet. Not a single frog was croaking.\n\nThen the corn began to move.\n\nNot the way it moves in the wind. There was no wind at all. Row after row, starting from deep inside the field, the stalks bent toward the house and sprang back again, as if something underneath was walking.\n\nShhh. Shhh. Shhh.\n\nThe sound stopped at the edge of the field.\n\nI held my breath. At the edge of the cornfield stood three figures. They were lined up neatly, each one shorter than the last, as if they were waiting in a queue.\n\nFrom the next room came Grandma\'s voice. Was she praying? No. I pressed my ear to the wall until I could make out the words.\n\nShe was counting. "One, two, three. Still one short."',
      },
      scene: {
        bg: 'night',
        layers: [
          { p: 'cornfield', x: 0.5, row: 0, s: 1.4 },
          { p: 'shadow', x: 0.3, row: 1 },
          { p: 'shadow', x: 0.42, row: 1, s: 0.85 },
          { p: 'shadow', x: 0.54, row: 1, s: 0.7 },
          { p: 'boy', x: 0.82, row: 3, c: '#3a7bd5', flip: true },
        ],
      },
    },
    {
      text: '第二天中午，太陽大得發白。小薇說她要去看那個稻草人。\n\n「白天又沒關係。」她已經往田邊走了，「阿嬤說的是天黑以後。」\n\n我只好跟上去。玉米田裡又悶又熱，葉子邊緣把手臂割得好癢。走沒多久，我們就看到它了。\n\n那個稻草人很矮，跟一年級的小孩差不多高。它穿著一件褪色的紅色雨衣，帽子拉得低低的，背對著我們，插在一根竹竿上。\n\n「好醜喔。」小薇撿起一根樹枝，戳了戳它的背。\n\n雨衣底下傳出一個聲音。很輕，像喉嚨裡卡著一團濕掉的稻草。\n\n咯。咯咯。\n\n我想叫小薇住手，可是來不及了。竹竿上那顆頭，開始慢慢地、一格一格地轉過來——',
      after: '紅色雨衣的帽子裡沒有稻草。是一張灰白色的小臉，嘴角裂到耳朵邊，正對著我們笑。',
      fx: 'shake',
      en: {
        text: 'The next day at noon, the sun was so bright everything looked white. Wei said she was going to go look at the scarecrow.\n\n"It\'s daytime. It\'s fine." She was already heading for the field. "Grandma said after dark."\n\nI had no choice but to follow. Inside the cornfield it was hot and stuffy, and the edges of the leaves scratched my arms until they itched. We hadn\'t gone far when we saw it.\n\nThe scarecrow was short, about the size of a first-grader. It wore a faded red raincoat with the hood pulled low. It had its back to us, stuck up on a bamboo pole.\n\n"So ugly," said Wei. She picked up a stick and poked it in the back.\n\nA sound came from under the raincoat. Very soft, like a throat stuffed with a wad of wet straw.\n\nKhh. Khh-khh.\n\nI wanted to tell Wei to stop, but it was too late. The head on the bamboo pole began to turn, slowly, one jerk at a time—',
        after: 'There was no straw inside the red hood. There was a small grey-white face, its mouth split all the way to its ears, grinning right at us.',
      },
      scene: {
        bg: 'day',
        layers: [
          { p: 'cornfield', x: 0.5, row: 0, s: 1.3 },
          { p: 'bushes', x: 0.85, row: 1 },
          { p: 'girl', x: 0.35, row: 2, c: '#e8c33a' },
          { p: 'boy', x: 0.15, row: 3, c: '#3a7bd5' },
          { p: 'zombiekid', x: 0.65, row: 2, c: '#c0302a', pop: true },
        ],
      },
    },
    {
      text: '我們一路尖叫著衝出玉米田。等我敢回頭的時候，竹竿上什麼都沒有了。\n\n下午，我拉著小薇騎腳踏車去鎮上的雜貨店，想打電話給媽媽，可是店裡的電話壞了。\n\n收銀台旁邊的布告欄上，貼滿了尋人啟事。紙都黃了，有些被太陽曬得看不清楚。\n\n我看到了她。照片裡的小女生穿著紅色雨衣，對著鏡頭笑。「二〇二三年八月失蹤，最後出現地點：崙尾村。」\n\n崙尾村，就是阿嬤住的地方。\n\n旁邊還有一張：一個郵差，穿著綠色制服。再旁邊，是兩個背著登山包的大學生。每一張的日期，都是夏天。\n\n老闆娘幫我們結帳，眼睛一直盯著我們看。找錢的時候，她忽然壓低聲音問：\n\n「你們兩個……就是今年的喔？」',
      en: {
        text: 'We ran screaming all the way out of the cornfield. When I finally dared to look back, there was nothing on the bamboo pole.\n\nThat afternoon I dragged Wei onto our bikes and we rode into town to the general store. I wanted to call Mom, but the store\'s phone was broken.\n\nThe noticeboard beside the till was covered in missing-person posters. The paper had gone yellow, and some had faded so badly in the sun you could hardly read them.\n\nAnd there she was. The little girl in the photo wore a red raincoat and smiled at the camera. "Missing since August 2023. Last seen: Lunwei Village."\n\nLunwei Village. Where Grandma lived.\n\nNext to her was another poster: a mailman in a green uniform. Next to that, two university students with hiking backpacks. Every single date was in summer.\n\nThe lady who ran the store rang up our things without taking her eyes off us. As she handed back the change, she suddenly lowered her voice.\n\n"You two... you\'re this year\'s, aren\'t you?"',
      },
      scene: {
        bg: 'day',
        layers: [
          { p: 'townrow', x: 0.5, row: 0 },
          { p: 'lamppost', x: 0.12, row: 1 },
          { p: 'boy', x: 0.38, row: 2, c: '#3a7bd5' },
          { p: 'girl', x: 0.52, row: 2, c: '#e8c33a' },
          { p: 'mom', x: 0.8, row: 2, c: '#7a5a9a', flip: true },
        ],
      },
    },
    {
      text: '那天晚上，田裡開始叫名字了。\n\n「小薇——」\n\n聲音從玉米田深處飄過來，拖得長長的，溫柔得要命。\n\n小薇從床上坐起來，臉一下子變白。「那是我媽。那是我媽的聲音。」\n\n「不是。」我抓住她的手，「阿嬤說，不管聽起來像誰——」\n\n「小薇——媽媽來接妳了——妳在哪裡——」\n\n小薇張開嘴。我一把摀住她的嘴巴，她的眼淚滴在我的手背上，燙燙的。\n\n房門被推開了。阿嬤站在門口，手上提著一盞燈。\n\n就在那一瞬間，田裡的聲音換了。\n\n「阿哲——小薇——來吃飯囉——」\n\n那是阿嬤的聲音。一模一樣。\n\n可是阿嬤就站在我們面前，嘴巴緊緊閉著。她看著窗外，一點都不驚訝，好像早就聽過很多次了。',
      fx: 'whisper',
      en: {
        text: 'That night, the field started calling names.\n\n"Weiii..."\n\nThe voice drifted up from deep in the cornfield, long and drawn out, and so, so gentle.\n\nWei sat bolt upright in bed, her face suddenly white. "That\'s my mom. That\'s my mom\'s voice."\n\n"No, it isn\'t." I grabbed her hand. "Grandma said, no matter who it sounds like—"\n\n"Wei... Mommy\'s come to get you... Where are you..."\n\nWei opened her mouth. I clapped my hand over it. Her tears dripped onto the back of my hand, hot.\n\nThe bedroom door swung open. Grandma stood in the doorway, holding a lamp.\n\nAt that exact moment, the voice in the field changed.\n\n"Zhe... Wei... Dinner\'s ready..."\n\nIt was Grandma\'s voice. Exactly the same.\n\nBut Grandma was standing right in front of us, her lips pressed tight. She looked out the window, not surprised at all. As if she had heard it many, many times before.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'window', x: 0.7, row: 0 },
          { p: 'bed', x: 0.35, row: 1 },
          { p: 'girl', x: 0.28, row: 2, c: '#e8c33a' },
          { p: 'boy', x: 0.45, row: 2, c: '#3a7bd5' },
          { p: 'oldwoman', x: 0.85, row: 3, c: '#6b4f8a', flip: true },
          { p: 'lantern', x: 0.72, row: 3, s: 0.6 },
        ],
      },
    },
    {
      text: '半夜，我聽到樓梯吱嘎響。\n\n我偷偷跟在阿嬤後面。她提著一個鐵桶，打開地下室那道上了三道鎖的門，走了下去。\n\n地下室好冷，有一股濕泥土和爛玉米的味道。我躲在樓梯轉角，看見牆邊堆著一座小山——全是衣服。小孩的上衣、球鞋、登山包，還有一頂綠色的郵差帽。\n\n地下室沒有鋪水泥，是一片黑色的泥土地。\n\n阿嬤把鐵桶裡的東西倒在地上。是一堆生玉米粒，還有一些紅紅的、我不想知道是什麼的東西。\n\n「再忍耐幾天，」她對著泥土說，「就快了。今年的很快就準備好了。」\n\n泥土底下，傳來一聲回應。\n\n咚。咚。咚。\n\n像有人從下面，在敲門。',
      after: '泥土地面裂開，十幾隻灰白的手同時伸出來，抓向阿嬤的腳踝。阿嬤沒有尖叫。她彎下腰，拍了拍其中一隻：「乖。」',
      fx: 'shake',
      en: {
        text: 'In the middle of the night, I heard the stairs creak.\n\nI crept after Grandma. She was carrying a metal bucket. She unlocked the basement door, the one with three locks on it, and went down.\n\nThe basement was freezing, and it smelled of wet earth and rotten corn. I hid at the bend in the stairs. Against the wall was a little mountain of clothes. Children\'s shirts, sneakers, hiking backpacks, and a green mailman\'s cap.\n\nThe basement had no concrete floor. Just black dirt.\n\nGrandma tipped the bucket out onto the ground. A heap of raw corn kernels, and some red stuff I didn\'t want to know about.\n\n"Just a few more days," she said to the dirt. "Nearly there. This year\'s will be ready very soon."\n\nFrom under the dirt came an answer.\n\nThump. Thump. Thump.\n\nLike someone knocking on a door. From underneath.',
        after: 'The dirt floor split open. A dozen grey-white hands shot out at once, grabbing for Grandma\'s ankles. Grandma didn\'t scream. She bent down and patted one of them. "There now. Be good."',
      },
      scene: {
        bg: 'cellar',
        layers: [
          { p: 'web', x: 0.85, row: 0 },
          { p: 'stairs', x: 0.15, row: 1 },
          { p: 'candles', x: 0.75, row: 1, s: 0.8 },
          { p: 'oldwoman', x: 0.55, row: 2, c: '#6b4f8a' },
          { p: 'boy', x: 0.15, row: 3, c: '#3a7bd5' },
          { p: 'hands', x: 0.6, row: 3, pop: true },
        ],
      },
    },
    {
      text: '我一整晚沒睡。天一亮，我就把看到的全部告訴小薇。\n\n她沒有笑我。她只是把膝蓋抱得緊緊的，說：「我們去翻阿嬤的房間。」\n\n趁阿嬤去菜園，我們溜進她房間。衣櫃最下層，有一本褪色的農會筆記本。翻開來，是阿嬤工整的字：\n\n二〇二〇　阿公（他自己走進去的）\n二〇二一　郵差林先生\n二〇二二　登山的兩個學生\n二〇二三　紅雨衣的妹妹\n\n一年一個，一路寫下去。每個名字後面，都畫了一個小小的勾，像是在記帳。後面的字越來越潦草，好像寫的人手在發抖。\n\n最後一行是：二〇二六。後面空著。\n\n空格旁邊，有人用鉛筆輕輕寫了兩個名字，又擦掉一半，還看得出來。\n\n小薇。阿哲。',
      fx: 'heartbeat',
      en: {
        text: 'I didn\'t sleep all night. As soon as it was light, I told Wei everything I had seen.\n\nShe didn\'t laugh at me. She just hugged her knees tight and said, "Let\'s search Grandma\'s room."\n\nWhile Grandma was out in the vegetable patch, we slipped into her room. At the bottom of her wardrobe was a faded notebook from the farmers\' association. Inside, in Grandma\'s neat handwriting:\n\n2020  Grandpa (he walked in himself)\n2021  Mr. Lin, the mailman\n2022  The two hiking students\n2023  The little girl in the red raincoat\n\nOne a year, on and on down the page. After each name was a small tick, as if she was keeping accounts. The writing got messier and messier, like the hand holding the pen was shaking.\n\nThe last line said: 2026. The rest was blank.\n\nNext to the blank space, someone had written two names lightly in pencil, then half rubbed them out. You could still read them.\n\nWei. Zhe.',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'bookshelf', x: 0.2, row: 0 },
          { p: 'portrait', x: 0.7, row: 0 },
          { p: 'bed', x: 0.7, row: 1 },
          { p: 'girl', x: 0.4, row: 2, c: '#e8c33a' },
          { p: 'boy', x: 0.55, row: 2, c: '#3a7bd5' },
          { p: 'cat', x: 0.88, row: 3, flip: true },
        ],
      },
    },
    {
      text: '那天傍晚，颱風前的雲壓得好低，天空變成奇怪的黃綠色。整片玉米朝著房子的方向彎下腰，像在鞠躬。\n\n我們決定了：明天一早就走路去鎮上，搭第一班客運回家，不管阿嬤怎麼說。\n\n可是我們沒等到明天。\n\n晚上九點，停電了。黑暗裡，田裡的聲音又來了。這一次不是叫名字，是哭聲。\n\n「小薇……媽媽好痛……媽媽跌倒了，在田裡站不起來……小薇，救救媽媽……」\n\n「那不是妳媽！」我大喊。\n\n可是小薇已經甩開我的手。她穿上黃色雨衣，拉開後門，一頭衝進大雨裡。\n\n「媽——我在這裡！我來了！」\n\n她回答了。\n\n我抓起手電筒追出去。身後，我好像聽見阿嬤在黑暗的屋子裡，輕輕嘆了一口氣。',
      fx: 'lightning',
      en: {
        text: 'That evening, with a typhoon on the way, the clouds hung low and the sky turned a strange yellow-green. The whole field of corn bent toward the house, as if it was bowing.\n\nWe had decided. First thing tomorrow, we would walk into town and catch the first bus home, no matter what Grandma said.\n\nBut we never got to tomorrow.\n\nAt nine o\'clock, the power went out. In the dark, the voice in the field came back. This time it wasn\'t calling names. It was crying.\n\n"Wei... Mommy\'s hurt... Mommy fell down in the field and can\'t get up... Wei, help Mommy..."\n\n"That\'s not your mom!" I shouted.\n\nBut Wei had already shaken off my hand. She pulled on her yellow raincoat, yanked open the back door, and ran straight out into the pouring rain.\n\n"Mom! I\'m here! I\'m coming!"\n\nShe answered.\n\nI grabbed the flashlight and ran after her. Behind me, in the dark house, I thought I heard Grandma let out a soft sigh.',
      },
      scene: {
        bg: 'storm',
        layers: [
          { p: 'house', x: 0.15, row: 0 },
          { p: 'cornfield', x: 0.62, row: 0, s: 1.3 },
          { p: 'girl', x: 0.62, row: 2, c: '#e8c33a' },
          { p: 'boy', x: 0.28, row: 3, c: '#3a7bd5' },
          { p: 'flashlight', x: 0.38, row: 3 },
        ],
      },
    },
    {
      text: '玉米田裡比外面更黑。雨打在葉子上，啪啦啪啦，蓋過了所有的聲音。\n\n「小薇！」\n\n手電筒的光只照得到前面兩公尺。玉米一排一排，長得一模一樣，我很快就不知道自己是從哪裡進來的了。回頭看，來時的路已經被玉米合起來，像從來沒有人走過。\n\n然後，光照到了一雙腳。\n\n一雙沾滿泥巴的球鞋，站在田壟中間。我把光往上移——登山褲、登山包。是尋人啟事上的那個大學生。他背對著我，一動也不動。\n\n光再往旁邊移。另一排裡，站著一個穿綠色制服的人。再過去，一件紅色雨衣。\n\n他們全都站在雨裡，全都背對著我。\n\n我數了一下。一、二、三、四。\n\n然後，我數到了第五個。',
      fx: 'heartbeat',
      en: {
        text: 'It was even darker inside the cornfield. The rain pounded the leaves, drowning out every other sound.\n\n"Wei!"\n\nThe flashlight only reached two metres ahead. Row after row of corn, all exactly the same. Very soon I had no idea where I\'d come in. When I looked back, the corn had closed over the path behind me, as if no one had ever walked there.\n\nThen the light landed on a pair of feet.\n\nMuddy sneakers, standing between the rows. I moved the beam up. Hiking trousers. A hiking backpack. It was the university student from the missing poster. He had his back to me. He didn\'t move.\n\nI swung the light sideways. In the next row stood someone in a green uniform. Further on, a red raincoat.\n\nAll of them standing in the rain. All of them with their backs to me.\n\nI counted. One, two, three, four.\n\nAnd then I counted a fifth.',
      },
      scene: {
        bg: 'storm',
        layers: [
          { p: 'cornfield', x: 0.5, row: 0, s: 1.4 },
          { p: 'zombie', x: 0.4, row: 1, c: '#8a6a3a', flip: true },
          { p: 'zombie', x: 0.62, row: 1, c: '#2f6b3a', flip: true },
          { p: 'zombiekid', x: 0.78, row: 2, c: '#c0302a', flip: true },
          { p: 'boy', x: 0.15, row: 3, c: '#3a7bd5' },
          { p: 'flashlight', x: 0.27, row: 3 },
        ],
      },
    },
    {
      text: '第五個人比其他人都高。他穿著藍色格子襯衫，頭上戴著一頂破掉的斗笠。\n\n我認得那件襯衫。它在阿嬤家牆上的照片裡，掛了六年。可是照片裡的阿公是笑著的，而眼前這個人，一直低著頭。\n\n「阿公？」我的聲音在發抖。\n\n雨好像突然停了。四周靜得只剩下我的心跳，還有遠遠的、阿嬤家那盞燈，在玉米縫裡一閃一閃。\n\n斗笠下的人慢慢舉起一隻手，手指長得不像人的手指，指向田的更深處——好像在幫我指路，又好像在叫我快逃。\n\n「阿公，你知道小薇在哪裡嗎？」\n\n他沒有回答。可是他身上傳出一種聲音，很細、很多，像幾百根玉米鬚在互相摩擦。\n\n我往前走了一步，把手電筒照向斗笠底下——',
      after: '斗笠底下的臉，眼眶裡長滿了玉米鬚。他張開嘴，用小薇的聲音說：「阿哲，快來呀，大家都在等你。」',
      fx: 'lightning',
      en: {
        text: 'The fifth one was taller than the rest. He wore a blue checked shirt and a torn straw hat.\n\nI knew that shirt. It had hung on Grandma\'s wall in that photo for six years. But Grandpa was smiling in the photo. This one kept his head down.\n\n"Grandpa?" My voice was shaking.\n\nIt was as if the rain had suddenly stopped. Everything was silent except my heartbeat and, far away, the light in Grandma\'s house, flickering between the stalks.\n\nThe figure under the straw hat slowly raised one hand. Its fingers were too long to be human. It pointed deeper into the field. As if it was showing me the way. Or telling me to run.\n\n"Grandpa, do you know where Wei is?"\n\nHe didn\'t answer. But a sound came from him, thin and endless, like hundreds of strands of corn silk rubbing together.\n\nI took one step forward and shone the flashlight under the hat—',
        after: 'Under the hat, his eye sockets were stuffed with corn silk. He opened his mouth and spoke in Wei\'s voice: "Zhe, come on. Everyone\'s waiting for you."',
      },
      scene: {
        bg: 'storm',
        layers: [
          { p: 'cornfield', x: 0.5, row: 0, s: 1.4 },
          { p: 'crow', x: 0.85, row: 1 },
          { p: 'boy', x: 0.2, row: 3, c: '#3a7bd5' },
          { p: 'flashlight', x: 0.32, row: 3 },
          { p: 'zombie', x: 0.62, row: 2, c: '#3a5a9a', s: 1.2, pop: true },
        ],
      },
    },
    {
      text: '我轉身就跑。\n\n玉米葉打在臉上，像一隻一隻的手掌。後面有腳步聲，不是一個人，是很多人，整齊得像在行軍。\n\n沙沙。沙沙。沙沙。\n\n手電筒掉了，光在泥巴裡滾了兩圈，熄了。我在黑暗裡跌倒，手摸到一個軟軟的東西——是一件黃色雨衣。小薇的雨衣。空的，還是溫的。\n\n「小薇？」\n\n旁邊的玉米叢裡，傳來一聲很短的尖叫。然後就斷了，像被誰按掉了開關。\n\n接下來的聲音，我這輩子都不想再聽到。是咀嚼聲。很多張嘴，很慢、很仔細，在黑暗裡嚼著什麼。\n\n我抓著雨衣爬起來，抬起頭。\n\n前面的玉米，一排一排，自己往兩邊分開了——',
      after: '玉米田裡站滿了人。幾十個，穿著這些年來所有失蹤者的衣服，全部在同一秒轉過頭來，看著我。',
      fx: 'shake',
      en: {
        text: 'I turned and ran.\n\nCorn leaves slapped my face like hands. Behind me were footsteps. Not one person. Many people, perfectly in step, like soldiers marching.\n\nShhh. Shhh. Shhh.\n\nI dropped the flashlight. The light rolled twice in the mud and went out. I fell in the dark, and my hand touched something soft. A yellow raincoat. Wei\'s raincoat. Empty. Still warm.\n\n"Wei?"\n\nFrom the corn beside me came a short scream. Then it cut off, as if someone had flicked a switch.\n\nThe next sound is one I never want to hear again for the rest of my life. Chewing. Lots of mouths, very slowly, very carefully, chewing something in the dark.\n\nI clutched the raincoat, got to my feet, and looked up.\n\nAhead of me, row by row, the corn was parting all by itself—',
        after: 'The cornfield was full of people. Dozens of them, wearing the clothes of everyone who had gone missing all these years. And in the same second, every one of them turned to look at me.',
      },
      scene: {
        bg: 'bloodmoon',
        layers: [
          { p: 'cornfield', x: 0.5, row: 0, s: 1.4 },
          { p: 'deadtree', x: 0.1, row: 1 },
          { p: 'boy', x: 0.28, row: 3, c: '#3a7bd5' },
          { p: 'horde', x: 0.6, row: 2, s: 1.2, pop: true },
        ],
      },
    },
    {
      text: '一隻乾瘦的手抓住我的後領，把我往後拖。\n\n是阿嬤。她提著那盞燈站在田邊。那些人停在玉米的影子裡，沒有再往前，好像那裡有一條看不見的線。\n\n「好了。」阿嬤對著田裡說，「今年的，你們已經拿到了。」\n\n田裡的人一個一個，慢慢退回黑暗裡。\n\n我想衝回去找小薇，阿嬤的手卻像鐵鉗一樣，一點都沒有鬆開。\n\n回到屋裡，阿嬤用毛巾幫我擦頭髮，動作好溫柔，就像什麼事都沒發生過。\n\n「它們一年要吃一次。」她輕聲說，「不餵飽，它們就會走出來，走到鎮上，走進每一戶人家。你阿公是第一個，他自願的。之後，就換阿嬤來挑。」\n\n她打開筆記本，在二〇二六後面寫下：小薇。\n\n然後她翻到下一行，在二〇二七後面，慢慢寫下兩個字。\n\n是我的名字。',
      en: {
        text: 'A bony hand grabbed the back of my collar and dragged me backwards.\n\nIt was Grandma. She stood at the edge of the field, holding her lamp. The figures stopped in the shadows of the corn and came no further, as if there was an invisible line there.\n\n"That\'s enough," Grandma said to the field. "You\'ve had this year\'s."\n\nOne by one, the figures in the field slowly drew back into the dark.\n\nI wanted to run back for Wei, but Grandma\'s hand was like an iron clamp. It didn\'t loosen one bit.\n\nBack in the house, Grandma dried my hair with a towel. She was so gentle, as if nothing had happened.\n\n"They have to eat once a year," she said softly. "If they\'re not fed, they\'ll walk out of the field, into town, into every house. Your grandpa was the first. He went willingly. After that, it was Grandma\'s job to choose."\n\nShe opened the notebook, and after 2026 she wrote: Wei.\n\nThen she moved to the next line. After 2027, she slowly wrote one more name.\n\nMine.',
      },
      scene: {
        bg: 'candle',
        layers: [
          { p: 'clock', x: 0.85, row: 0 },
          { p: 'fireplace', x: 0.25, row: 0 },
          { p: 'table', x: 0.55, row: 1 },
          { p: 'oldwoman', x: 0.45, row: 2, c: '#6b4f8a' },
          { p: 'boy', x: 0.68, row: 2, c: '#3a7bd5', flip: true },
          { p: 'lantern', x: 0.3, row: 3, s: 0.7 },
        ],
      },
    },
    {
      text: '那是我在阿嬤家的最後一晚。我打電話給媽媽，只說我想回家，她說明天一早就來接我。我不敢說小薇的事。誰會相信？我把房門鎖上，把椅子頂在門把下，用棉被蒙住頭，一直發抖。\n\n半夜，窗戶傳來敲擊聲。\n\n叩、叩、叩。\n\n「阿哲……是我。」\n\n是小薇的聲音。我從棉被縫裡偷看——窗外站著一個人影，穿著黃色雨衣。\n\n「我逃出來了。外面好冷，快開窗讓我進去。」\n\n我的手已經放在窗鎖上了。然後我想起來——那件黃色雨衣，現在正掛在我的椅背上。\n\n我縮回手。窗外的人影歪了歪頭，脖子彎成一個人類做不到的角度。\n\n「阿哲，」它說，「你不開，也沒關係。」\n\n它把臉貼上玻璃——',
      after: '那不是小薇的臉。是我的臉。它用我的聲音，笑著說：「明年夏天，換我回來陪阿嬤。」',
      fx: 'dark',
      en: {
        text: 'That was my last night at Grandma\'s. I called Mom and only said I wanted to come home. She said she\'d come get me first thing in the morning. I didn\'t dare tell her about Wei. Who would believe me? I locked my door, jammed a chair under the handle, pulled the blanket over my head, and shook.\n\nIn the middle of the night, something tapped on the window.\n\nTap. Tap. Tap.\n\n"Zhe... it\'s me."\n\nIt was Wei\'s voice. I peeked out through a gap in the blanket. A figure stood outside the window, wearing a yellow raincoat.\n\n"I got away. It\'s so cold out here. Open the window and let me in, quick."\n\nMy hand was already on the window latch. Then I remembered. That yellow raincoat was hanging on the back of my chair. Right now.\n\nI pulled my hand back. The figure outside tilted its head. Its neck bent at an angle no human neck could bend.\n\n"Zhe," it said. "It\'s okay if you don\'t open it."\n\nIt pressed its face against the glass—',
        after: 'It wasn\'t Wei\'s face. It was mine. And in my voice, it smiled and said, "Next summer, it\'s my turn to come back and keep Grandma company."',
      },
      scene: {
        bg: 'indoor',
        layers: [
          { p: 'curtains', x: 0.85, row: 0 },
          { p: 'window', x: 0.55, row: 0, s: 1.2 },
          { p: 'bed', x: 0.22, row: 1 },
          { p: 'boy', x: 0.25, row: 3, c: '#3a7bd5' },
          { p: 'zombiekid', x: 0.55, row: 2, c: '#e8c33a', pop: true },
        ],
      },
    },
  ],
};
