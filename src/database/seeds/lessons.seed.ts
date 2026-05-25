/**
 * 新概念风格短文 seed
 *
 * 完全原创,模仿新概念教材的"短文 + 注释 + 练习"结构,
 * 难度从 A1 到 B2 梯度递增。
 */

export interface SeedLesson {
  title: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  content: string;
  contentZh: string;
  estimatedMinutes: number;
  sortOrder: number;
  keyPoints: {
    vocab: Array<{ word: string; phonetic: string; meaning: string }>;
    grammar: string[];
    expressions: string[];
  };
}

export const LESSONS_SEED: SeedLesson[] = [
  // ========== A1 入门 ==========
  {
    title: 'My Morning at the Cafe',
    level: 'A1',
    content: `Every Saturday morning, I go to a small cafe near my house. The cafe opens at seven. I always order the same thing: a cup of black coffee and a slice of toast. The owner is an old man named Peter. He always smiles and says, "Good morning! The usual?" I say, "Yes, please." Then I sit by the window. I read a book and watch people walk by. It is a quiet and happy hour. I love this little place.`,
    contentZh: '每个周六早上,我都去家附近一家小咖啡馆。咖啡馆七点开门。我总是点同样的东西:一杯黑咖啡和一片吐司。店主是个老人,名叫 Peter。他总是笑着说:"早上好!老样子?"我说:"是的,谢谢。"然后我坐在窗边。我读书,看着人们走过。这是安静而幸福的一个小时。我喜欢这个小地方。',
    estimatedMinutes: 8,
    sortOrder: 1,
    keyPoints: {
      vocab: [
        { word: 'cafe', phonetic: '/kæˈfeɪ/', meaning: 'n. 咖啡馆' },
        { word: 'order', phonetic: '/ˈɔːdə/', meaning: 'v. 点(餐)' },
        { word: 'toast', phonetic: '/təʊst/', meaning: 'n. 烤面包片' },
        { word: 'owner', phonetic: '/ˈəʊnə/', meaning: 'n. 店主,所有者' },
        { word: 'quiet', phonetic: '/ˈkwaɪət/', meaning: 'adj. 安静的' },
      ],
      grammar: ['一般现在时表习惯', '频率副词 always / every'],
      expressions: ['the usual?(老样子吗?)', 'walk by(走过)'],
    },
  },
  {
    title: 'A Lost Umbrella',
    level: 'A1',
    content: `It was raining hard. Lucy ran to the bus stop. She had her umbrella with her. The bus came. She got on quickly. Twenty minutes later, she got off at her stop. The rain had stopped. She walked home. At home, she looked for her umbrella. It was gone! She had left it on the bus. "Oh no," she said. "It was my favorite umbrella." The next day, she called the bus company. A kind man answered. "Yes, we have it," he said. Lucy was very happy.`,
    contentZh: '雨下得很大。Lucy 跑到公交车站。她带着伞。公交车来了。她迅速上了车。二十分钟后,她在自己的站下了车。雨已经停了。她走回家。回到家,她找她的伞。伞不见了!她把伞落在公交车上了。"糟了,"她说,"那是我最喜欢的伞。"第二天,她给公交公司打电话。一个好心的男人接了电话。"在我们这里,"他说。Lucy 非常高兴。',
    estimatedMinutes: 8,
    sortOrder: 2,
    keyPoints: {
      vocab: [
        { word: 'umbrella', phonetic: '/ʌmˈbrelə/', meaning: 'n. 伞' },
        { word: 'quickly', phonetic: '/ˈkwɪkli/', meaning: 'adv. 快速地' },
        { word: 'favorite', phonetic: '/ˈfeɪvərɪt/', meaning: 'adj. 最喜欢的' },
        { word: 'answered', phonetic: '/ˈɑːnsəd/', meaning: 'v. 回答(answer 过去式)' },
      ],
      grammar: ['一般过去时', '过去完成时 had + 过去分词'],
      expressions: ['get on / get off (上车 / 下车)', 'look for(寻找)'],
    },
  },

  // ========== A2 初级 ==========
  {
    title: 'The Stranger at the Door',
    level: 'A2',
    content: `Last Sunday evening, I was reading at home when the doorbell rang. I was not expecting anyone, so I felt a little surprised. I opened the door and saw a tall woman in a grey coat. She smiled politely and asked, "Excuse me, does Mr. Carter live here?" I told her she had the wrong house. Mr. Carter, she explained, was an old friend she had not seen for twenty years. He used to live somewhere on this street, but she could not remember the exact number. I felt sorry for her. I invited her in for a cup of tea and helped her look up his address on my phone. Half an hour later, she left with a big smile, thanking me again and again. Sometimes a small kindness can make someone's whole day.`,
    contentZh: '上周日晚上,我正在家里看书,门铃响了。我没在等任何人,所以有点惊讶。我打开门,看到一位穿灰色外套的高个子女士。她礼貌地笑着问:"请问 Carter 先生住在这里吗?"我告诉她她找错了房子。她解释说,Carter 是她一位二十年没见的老朋友。他以前住在这条街的某个地方,但她不记得确切的门牌号。我替她感到难过。我请她进来喝杯茶,用手机帮她查地址。半小时后,她带着大大的笑容离开,一遍又一遍地道谢。有时一个小小的善意能让一个人的一整天变得不一样。',
    estimatedMinutes: 10,
    sortOrder: 3,
    keyPoints: {
      vocab: [
        { word: 'doorbell', phonetic: '/ˈdɔːbel/', meaning: 'n. 门铃' },
        { word: 'expecting', phonetic: '/ɪkˈspektɪŋ/', meaning: 'v. 期待,等待(expect 进行式)' },
        { word: 'politely', phonetic: '/pəˈlaɪtli/', meaning: 'adv. 礼貌地' },
        { word: 'invite', phonetic: '/ɪnˈvaɪt/', meaning: 'v. 邀请' },
        { word: 'kindness', phonetic: '/ˈkaɪndnəs/', meaning: 'n. 善意' },
      ],
      grammar: ['过去进行时 was/were doing', 'used to do(过去常常)'],
      expressions: ['had the wrong house(找错地方)', 'feel sorry for(为……感到难过)', 'again and again(一次又一次)'],
    },
  },
  {
    title: "A Trip to the Mountains",
    level: 'A2',
    content: `Last summer, my friend Tom and I decided to go hiking in the mountains. We took a train on Friday evening and arrived at a small village before midnight. The next morning, we got up at five o'clock. The air was fresh and cool. We started walking up the path with our backpacks. After three hours, we reached a high point. We could see clouds below us. It looked like a white ocean. Tom took out his camera and took many photos. We had lunch on a flat rock. There was no sound except the wind. I had never felt so peaceful. We stayed there until the sun began to set. That weekend became one of the best memories of my life.`,
    contentZh: '去年夏天,我和朋友 Tom 决定去山里徒步。我们周五傍晚坐火车,午夜前到达一个小村庄。第二天早上,我们五点起床。空气清新凉爽。我们背着背包开始沿小路向上走。三小时后,我们到达一个高点。我们看到云在脚下,像一片白色的海洋。Tom 拿出相机拍了很多照片。我们在一块平坦的石头上吃午餐。除了风声,什么声音都没有。我从没感觉这么平静。我们一直待到太阳开始落山。那个周末成为我人生中最美好的回忆之一。',
    estimatedMinutes: 10,
    sortOrder: 4,
    keyPoints: {
      vocab: [
        { word: 'hiking', phonetic: '/ˈhaɪkɪŋ/', meaning: 'n. 徒步,远足' },
        { word: 'path', phonetic: '/pɑːθ/', meaning: 'n. 小路' },
        { word: 'backpack', phonetic: '/ˈbækpæk/', meaning: 'n. 背包' },
        { word: 'peaceful', phonetic: '/ˈpiːsfəl/', meaning: 'adj. 平静的' },
      ],
      grammar: ['一般过去时叙述', 'except (除了……之外)'],
      expressions: ['decide to do(决定做)', 'become one of the best memories(成为最棒的回忆之一)'],
    },
  },

  // ========== B1 中级 ==========
  {
    title: 'The Power of Small Habits',
    level: 'B1',
    content: `Many people believe that big changes require big efforts. They imagine that to become healthier, more productive, or more skilled, they must completely transform their lives overnight. In reality, however, most lasting improvements come from small, consistent habits. Reading just ten pages a day adds up to several books a year. Doing twenty minutes of exercise three times a week is far more effective than running for two hours once a month. The key is not intensity but repetition. When something becomes part of our daily routine, it no longer requires willpower. It simply becomes who we are. The next time you feel overwhelmed by a big goal, try breaking it down into a tiny daily action. You may be surprised how far you can go.`,
    contentZh: '许多人认为大的改变需要大的努力。他们以为,要变得更健康、更高效、更有能力,就必须在一夜之间彻底改变自己的生活。然而实际上,大多数持久的进步来自小而持续的习惯。每天只读十页,一年下来就是好几本书。每周三次、每次二十分钟的运动,比一个月跑一次两小时有效得多。关键不是强度,而是重复。当一件事变成日常的一部分,它就不再需要意志力。它就变成了我们是谁。下次你被一个大目标压得喘不过气时,试着把它拆成微小的每日动作。你可能会惊讶自己能走多远。',
    estimatedMinutes: 12,
    sortOrder: 5,
    keyPoints: {
      vocab: [
        { word: 'consistent', phonetic: '/kənˈsɪstənt/', meaning: 'adj. 一致的,持续的' },
        { word: 'intensity', phonetic: '/ɪnˈtensəti/', meaning: 'n. 强度' },
        { word: 'willpower', phonetic: '/ˈwɪlpaʊə/', meaning: 'n. 意志力' },
        { word: 'overwhelmed', phonetic: '/ˌəʊvəˈwelmd/', meaning: 'adj. 不堪重负的' },
      ],
      grammar: ['不定式作主语 To become…', '强调结构 not…but…'],
      expressions: ['add up to(累计达到)', 'break it down into(拆解为)'],
    },
  },
  {
    title: 'Why We Procrastinate',
    level: 'B1',
    content: `Almost everyone has experienced procrastination at some point. We tell ourselves we will start a difficult task tomorrow, only to find tomorrow filled with the same excuses. Psychologists suggest that procrastination is rarely about laziness. More often, it is connected to fear: fear of failure, fear of judgement, or even fear that the task will be boring. The bigger or vaguer the task, the more we tend to avoid it. One useful strategy is to commit to working on something for just five minutes. Once we start, the resistance usually fades. Another is to be honest about why we are avoiding a task, since understanding the emotion behind the behavior is often the first step to changing it.`,
    contentZh: '几乎每个人都拖延过。我们告诉自己明天就开始一项困难的任务,结果发现明天充满了同样的借口。心理学家认为,拖延很少是因为懒惰。更多时候,它与恐惧有关:害怕失败,害怕被评判,甚至害怕任务会很无聊。任务越大、越模糊,我们就越想回避。一个有用的策略是承诺只做五分钟。一旦开始,阻力通常就消失了。另一个方法是诚实地面对自己为什么在回避一件事,因为理解行为背后的情绪往往是改变它的第一步。',
    estimatedMinutes: 12,
    sortOrder: 6,
    keyPoints: {
      vocab: [
        { word: 'procrastination', phonetic: '/prəˌkræstɪˈneɪʃn/', meaning: 'n. 拖延' },
        { word: 'laziness', phonetic: '/ˈleɪzinəs/', meaning: 'n. 懒惰' },
        { word: 'judgement', phonetic: '/ˈdʒʌdʒmənt/', meaning: 'n. 评判' },
        { word: 'resistance', phonetic: '/rɪˈzɪstəns/', meaning: 'n. 阻力' },
      ],
      grammar: ['the more… the more… 句型', '动名词作宾语 fear of doing'],
      expressions: ['only to find(结果却发现)', 'commit to doing(承诺做)'],
    },
  },
  {
    title: 'The Quiet Joy of Walking Alone',
    level: 'B1',
    content: `In a world full of notifications, meetings, and constant noise, walking alone has become a rare kind of luxury. There is no goal, no audience, no app counting steps. You simply move through the world, paying attention to whatever catches your eye: the shape of a cloud, a stranger's laugh, a tree you had never noticed before. Many famous thinkers, from Aristotle to Steve Jobs, were known to walk while thinking. There seems to be something about the rhythm of footsteps that frees the mind. The next time you feel stuck on a problem, try leaving your phone at home and walking for half an hour. The answer may already be waiting in the next street.`,
    contentZh: '在一个充满通知、会议和持续噪音的世界里,独自散步成了一种稀有的奢侈。没有目标,没有观众,没有 APP 在数步数。你只是穿过这个世界,留意任何吸引你目光的东西:一片云的形状、陌生人的笑声、一棵你从未注意过的树。从亚里士多德到史蒂夫·乔布斯,许多著名思想家都被发现习惯一边走一边思考。脚步的节奏似乎有某种东西可以让头脑自由。下次你被一个问题困住时,试着把手机留在家里,散步半小时。答案可能已经在下一条街等你。',
    estimatedMinutes: 12,
    sortOrder: 7,
    keyPoints: {
      vocab: [
        { word: 'luxury', phonetic: '/ˈlʌkʃəri/', meaning: 'n. 奢侈,奢侈品' },
        { word: 'audience', phonetic: '/ˈɔːdiəns/', meaning: 'n. 观众,听众' },
        { word: 'rhythm', phonetic: '/ˈrɪðəm/', meaning: 'n. 节奏' },
      ],
      grammar: ['现在分词作伴随状语 paying attention to…', 'whatever 引导从句'],
      expressions: ['catch your eye(吸引目光)', 'feel stuck on(被卡住)'],
    },
  },

  // ========== B2 中高级 ==========
  {
    title: 'The Hidden Cost of Convenience',
    level: 'B2',
    content: `Modern life is built on convenience. We can order dinner with a tap, summon a car within minutes, and have packages delivered to our door overnight. These services have undoubtedly made daily life easier, especially for those with demanding schedules. Yet there is a quieter cost that is rarely discussed. Each layer of convenience tends to reduce the number of small interactions we have with strangers, neighbors, and even our own surroundings. A walk to the local shop, once a chance for chance encounters, becomes a delivery notification. A meal cooked together becomes a meal scrolled through alone. Convenience is not the enemy, but it is worth asking, occasionally, what we are quietly giving up in exchange for it.`,
    contentZh: '现代生活建立在便利之上。我们可以点一下就订晚餐,几分钟内叫到车,包裹一夜之间送到家门口。这些服务无疑让日常生活更轻松,尤其对工作繁忙的人来说。然而有一种很少被谈论的、安静的代价。每一层便利都倾向于减少我们与陌生人、邻居,甚至与周围环境的小互动。一次去附近商店的散步,曾经是偶遇的机会,现在变成一条配送通知。一顿一起做的饭,变成了一个人一边刷手机一边吃的饭。便利不是敌人,但偶尔值得问一问,我们在悄悄地用什么换它。',
    estimatedMinutes: 14,
    sortOrder: 8,
    keyPoints: {
      vocab: [
        { word: 'summon', phonetic: '/ˈsʌmən/', meaning: 'v. 召唤,叫(车)' },
        { word: 'undoubtedly', phonetic: '/ʌnˈdaʊtɪdli/', meaning: 'adv. 毫无疑问地' },
        { word: 'encounter', phonetic: '/ɪnˈkaʊntə/', meaning: 'n. 偶遇' },
        { word: 'in exchange for', phonetic: '', meaning: 'phr. 作为交换' },
      ],
      grammar: ['形式宾语 it is worth doing', '过去分词作后置定语 built on…'],
      expressions: ['be worth asking(值得问)', 'give up in exchange for(用……换……)'],
    },
  },
  {
    title: 'What Makes a City Liveable',
    level: 'B2',
    content: `When people debate which city is the best to live in, they often focus on obvious factors: salary, weather, public transport, or housing prices. These matter, of course, but the deeper sense of liveability often comes from less measurable qualities. A liveable city has streets where you feel safe walking at night. It has parks where strangers smile rather than avoid one another. It has small businesses that survive long enough for their owners to remember your name. Above all, it offers a sense of belonging — the quiet feeling that this place could, in time, become home. Tall buildings and modern infrastructure can be built in a decade. The human texture of a great city, however, takes generations to grow and a single careless policy to destroy.`,
    contentZh: '当人们讨论哪座城市最适合居住时,他们常常聚焦在显而易见的因素上:工资、天气、公共交通或房价。这些当然重要,但更深层的宜居感往往来自一些不那么容易衡量的品质。一座宜居的城市,夜晚走在街上你感到安全。它的公园里陌生人会彼此微笑,而不是互相回避。它有能存活足够长时间的小店,店主能记住你的名字。最重要的是,它给人一种归属感 —— 那种安静的感觉:这个地方有一天可以成为家。高楼和现代化基础设施十年就能建好。而一座伟大城市的人情质地,需要几代人才能长出来,一项粗心的政策就足以毁掉。',
    estimatedMinutes: 14,
    sortOrder: 9,
    keyPoints: {
      vocab: [
        { word: 'liveable', phonetic: '/ˈlɪvəbl/', meaning: 'adj. 宜居的' },
        { word: 'measurable', phonetic: '/ˈmeʒərəbl/', meaning: 'adj. 可衡量的' },
        { word: 'infrastructure', phonetic: '/ˈɪnfrəstrʌktʃə/', meaning: 'n. 基础设施' },
        { word: 'texture', phonetic: '/ˈtekstʃə/', meaning: 'n. 质地,纹理' },
      ],
      grammar: ['强调结构 above all', 'rather than(而非)'],
      expressions: ['a sense of belonging(归属感)', 'take generations to(需要几代人)'],
    },
  },
  {
    title: 'The Art of Listening',
    level: 'B2',
    content: `Most of us think we are good listeners. In truth, while another person is speaking, we are often rehearsing our reply, judging their grammar, or waiting for a pause to insert our own story. True listening, by contrast, asks us to set aside the self for a moment. It means resisting the urge to fix, advise, or compare. It means noticing not only the words but the tone behind them, and the silences that often carry more meaning than sentences. People who feel genuinely heard tend to open up in unexpected ways. They also tend to listen better in return. In an era of constant broadcasting, the willingness to simply listen has become one of the most generous gifts a person can offer.`,
    contentZh: '大多数人觉得自己是好的倾听者。事实上,在别人说话时,我们往往在排练自己的回答,挑剔他们的语法,或者等一个停顿插入自己的故事。真正的倾听则要求我们暂时把自我放在一边。它意味着抵抗想要修正、建议或比较的冲动。它意味着不仅注意词,还要注意词背后的语气,以及那些往往比句子更有意义的沉默。被真正听见的人,往往会以出人意料的方式敞开心扉。他们也更愿意回过头来听别人。在一个不断广播的时代,愿意单纯地倾听,已经成为一个人能给出的最慷慨的礼物之一。',
    estimatedMinutes: 14,
    sortOrder: 10,
    keyPoints: {
      vocab: [
        { word: 'rehearse', phonetic: '/rɪˈhɜːs/', meaning: 'v. 排练' },
        { word: 'resist', phonetic: '/rɪˈzɪst/', meaning: 'v. 抵抗' },
        { word: 'genuinely', phonetic: '/ˈdʒenjuɪnli/', meaning: 'adv. 真诚地' },
        { word: 'generous', phonetic: '/ˈdʒenərəs/', meaning: 'adj. 慷慨的' },
      ],
      grammar: ['现在分词作伴随 noticing not only…but…', 'by contrast(相比之下)'],
      expressions: ['set aside(搁置一旁)', 'open up(敞开心扉)'],
    },
  },
  {
    title: 'Why Languages Shape How We Think',
    level: 'B2',
    content: `For centuries, scholars have debated whether the language we speak influences the way we see the world. Recent research suggests the answer is yes, though in subtler ways than once imagined. Speakers of languages that distinguish between two shades of blue, for instance, are slightly faster at identifying those colors. Languages that mark grammatical gender appear to nudge their speakers toward associating certain objects with masculine or feminine traits. None of this means that language imprisons thought. But it does suggest that learning a new language is not merely acquiring a tool for communication. It is, in a small but real way, learning to inhabit a slightly different mind.`,
    contentZh: '几个世纪以来,学者们一直在争论我们所说的语言是否影响我们看世界的方式。最近的研究表明答案是肯定的,虽然方式比曾经想象的更微妙。比如,把蓝色分成两种不同色调的语言,其使用者识别这些颜色的速度略快。标记语法性别的语言,似乎会推动使用者把某些物体与阳性或阴性特征联系起来。这些都不意味着语言囚禁了思想。但它确实暗示,学一门新语言不仅仅是获得一种沟通工具。在一种小小但真实的意义上,这是在学习栖居于一个略有不同的心智之中。',
    estimatedMinutes: 14,
    sortOrder: 11,
    keyPoints: {
      vocab: [
        { word: 'subtle', phonetic: '/ˈsʌtl/', meaning: 'adj. 微妙的' },
        { word: 'distinguish', phonetic: '/dɪˈstɪŋɡwɪʃ/', meaning: 'v. 区分' },
        { word: 'masculine', phonetic: '/ˈmæskjəlɪn/', meaning: 'adj. 阳性的' },
        { word: 'inhabit', phonetic: '/ɪnˈhæbɪt/', meaning: 'v. 居住,栖居' },
      ],
      grammar: ['让步状语 though…', '现在分词作后置定语 languages that…'],
      expressions: ['nudge sb toward(推动……朝向)', 'in a small but real way(以一种小却真实的方式)'],
    },
  },
  {
    title: "The Wisdom of Doing Less",
    level: 'B2',
    content: `Productivity culture insists that we must always do more. Wake earlier, schedule tighter, optimize every minute. Yet the most accomplished people often describe their secret in the opposite terms: they have learned, sometimes painfully, to do less. They guard their attention as if it were a limited natural resource, because in fact it is. They say no to opportunities that would dilute their focus, even attractive ones. They build in space for boredom, since boredom is where original ideas tend to appear. Doing less is not laziness; it is a quiet form of discipline. It is the discipline of choosing what matters most and protecting it from everything that does not.`,
    contentZh: `效率文化坚持认为我们必须不断做更多。起得更早、排得更满、优化每一分钟。然而最有成就的人,往往用相反的话描述他们的秘诀:他们已经,有时是痛苦地,学会了做更少。他们守护自己的注意力,就像它是一种有限的自然资源,因为它确实是。他们对那些会稀释注意力的机会说不,哪怕是有吸引力的。他们在生活里留出无聊的空间,因为无聊是原创想法常常出现的地方。做更少不是懒惰,而是一种安静的纪律。这是一种"选择最重要的事并保护它免受其他一切影响"的纪律。`,
    estimatedMinutes: 14,
    sortOrder: 12,
    keyPoints: {
      vocab: [
        { word: 'optimize', phonetic: '/ˈɒptɪmaɪz/', meaning: 'v. 优化' },
        { word: 'accomplished', phonetic: '/əˈkʌmplɪʃt/', meaning: 'adj. 有成就的' },
        { word: 'dilute', phonetic: '/daɪˈluːt/', meaning: 'v. 稀释' },
        { word: 'discipline', phonetic: '/ˈdɪsəplɪn/', meaning: 'n. 纪律,自律' },
      ],
      grammar: ['as if 虚拟语气', '现在分词作伴随 protecting it from…'],
      expressions: ['build in space for(留出空间给)', 'guard one\'s attention(守护注意力)'],
    },
  },
];

export const COURSES_SEED = [
  {
    title: '新概念进阶 · Stage 1 入门起步',
    description: '从最简单的日常表达开始,12 课原创短文,A1 起步,涵盖问候、购物、出行等基础场景。',
    category: 'new_concept',
    level: 'A1',
    lessonCount: 2,  // 将根据 lessons 数量更新
    totalMinutes: 16,
    vipOnly: false,
    sortOrder: 1,
    lessonTitles: ['My Morning at the Cafe', 'A Lost Umbrella'],
  },
  {
    title: '新概念进阶 · Stage 2 日常表达',
    description: 'A2 等级,通过 2 篇生动的小故事,学会描述事件、抒发感受。',
    category: 'new_concept',
    level: 'A2',
    lessonCount: 2,
    totalMinutes: 20,
    vipOnly: false,
    sortOrder: 2,
    lessonTitles: ['The Stranger at the Door', 'A Trip to the Mountains'],
  },
  {
    title: '新概念进阶 · Stage 3 思辨表达',
    description: 'B1 等级,3 篇深度短文,学习如何用英文表达观点、组织论证。',
    category: 'new_concept',
    level: 'B1',
    lessonCount: 3,
    totalMinutes: 36,
    vipOnly: false,
    sortOrder: 3,
    lessonTitles: ['The Power of Small Habits', 'Why We Procrastinate', 'The Quiet Joy of Walking Alone'],
  },
  {
    title: '新概念进阶 · Stage 4 雅思预备',
    description: 'B2 等级,5 篇接近雅思阅读难度的短文,为冲击 6.5+ 打好语料基础。',
    category: 'new_concept',
    level: 'B2',
    lessonCount: 5,
    totalMinutes: 70,
    vipOnly: false,
    sortOrder: 4,
    lessonTitles: [
      'The Hidden Cost of Convenience',
      'What Makes a City Liveable',
      'The Art of Listening',
      'Why Languages Shape How We Think',
      'The Wisdom of Doing Less',
    ],
  },
  {
    title: '出国场景速成 · 14 天',
    description: '机场、酒店、餐厅、问路、就医、银行 —— 出国后立刻能用的高频对话。',
    category: 'travel',
    level: 'A2',
    lessonCount: 0,
    totalMinutes: 280,
    vipOnly: false,
    sortOrder: 5,
    lessonTitles: [],
  },
  {
    title: '雅思口语 Part 2 话题卡 30 篇',
    description: '高频话题分类,每题给出答题思路、关键词、高分范例。',
    category: 'ielts',
    level: 'B1',
    lessonCount: 0,
    totalMinutes: 600,
    vipOnly: false,
    sortOrder: 6,
    lessonTitles: [],
  },
  {
    title: '雅思听力题型专项',
    description: '7 种题型,关键词定位,同义替换训练。',
    category: 'ielts',
    level: 'B1',
    lessonCount: 0,
    totalMinutes: 420,
    vipOnly: false,
    sortOrder: 7,
    lessonTitles: [],
  },
  {
    title: '职场英语沟通',
    description: '会议、邮件、谈判中的英语表达,从入门到自如。',
    category: 'workplace',
    level: 'B1',
    lessonCount: 0,
    totalMinutes: 320,
    vipOnly: false,
    sortOrder: 8,
    lessonTitles: [],
  },
];
