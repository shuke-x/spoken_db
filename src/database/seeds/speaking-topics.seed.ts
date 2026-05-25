/**
 * 雅思口语题库种子数据
 *
 * 内容说明:以下题目均为按雅思考试常见题型结构自创,题干为原创表述,
 * 不直接复制任何官方真题或题库。仅供学习用途。
 */

export const SPEAKING_TOPICS_SEED = [
  // ============ Part 1: 日常问答(高频话题) ============
  // Hometown
  {
    question: 'Where are you from, and what is your hometown like?',
    questionZh: '你来自哪里?你的家乡是什么样的?',
    category: 'ielts',
    ieltsPart: 'part1',
    scenarioTag: 'hometown',
    hints: { keywords: ['located in', 'famous for', 'population', 'atmosphere'], thinkingPoints: ['位置', '特色', '人口规模', '生活感受'] },
    sampleAnswer: { band7: "I'm from a coastal city in the south. It's known for its seafood and a relaxed pace of life. Although it's not huge, the people there are very friendly." },
    frequency: 95,
  },
  {
    question: 'Has your hometown changed much in recent years?',
    questionZh: '你的家乡最近几年变化大吗?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'hometown',
    hints: { keywords: ['transformed', 'high-rise', 'infrastructure', 'modernized'] },
    frequency: 80,
  },
  {
    question: 'Would you say your hometown is a good place for young people?',
    questionZh: '你觉得你的家乡适合年轻人吗?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'hometown',
    frequency: 70,
  },

  // Work / Study
  {
    question: 'Do you work or are you a student?',
    questionZh: '你在工作还是在读书?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'work_study',
    hints: { keywords: ['currently', 'major in', 'second year', 'graduated'] },
    frequency: 99,
  },
  {
    question: 'What do you enjoy most about your work or study?',
    questionZh: '你最喜欢工作/学习中的哪部分?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'work_study',
    frequency: 85,
  },
  {
    question: 'Is your subject useful for your future career?',
    questionZh: '你的专业对未来职业有用吗?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'work_study',
    frequency: 75,
  },

  // Hobbies
  {
    question: 'What do you usually do in your free time?',
    questionZh: '空闲时间你通常做什么?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'hobbies',
    hints: { keywords: ['unwind', 'pastime', 'into', 'addicted to'] },
    frequency: 95,
  },
  {
    question: 'Have your hobbies changed since you were a child?',
    questionZh: '你的爱好从小时候到现在有变化吗?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'hobbies',
    frequency: 70,
  },
  {
    question: 'Is there a hobby you would like to take up in the future?',
    questionZh: '将来你想培养什么新爱好?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'hobbies',
    frequency: 65,
  },

  // Food
  {
    question: 'What kinds of food do you usually eat?',
    questionZh: '你平时主要吃什么食物?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'food',
    frequency: 80,
  },
  {
    question: 'Do you prefer cooking at home or eating out?',
    questionZh: '你更喜欢在家做饭还是出去吃?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'food',
    frequency: 85,
  },
  {
    question: 'Is there any food from another country that you really like?',
    questionZh: '有什么外国食物是你特别喜欢的?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'food',
    frequency: 70,
  },

  // Travel
  {
    question: 'Do you enjoy traveling?',
    questionZh: '你喜欢旅行吗?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'travel',
    frequency: 90,
  },
  {
    question: 'What is the best place you have ever visited?',
    questionZh: '你去过最棒的地方是哪里?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'travel',
    frequency: 85,
  },
  {
    question: 'Do you prefer traveling alone or with others?',
    questionZh: '你更喜欢独自旅行还是和别人一起?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'travel',
    frequency: 75,
  },

  // Technology
  {
    question: 'How often do you use the internet?',
    questionZh: '你多久上一次网?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'technology',
    frequency: 85,
  },
  {
    question: 'What is your favorite app on your phone?',
    questionZh: '你手机上最喜欢的 APP 是什么?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'technology',
    frequency: 80,
  },
  {
    question: 'Do you think people rely too much on smartphones nowadays?',
    questionZh: '你觉得现在人们对手机太过依赖了吗?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'technology',
    frequency: 78,
  },

  // Weather & Seasons
  {
    question: "What's the weather usually like where you live?",
    questionZh: '你住的地方天气通常怎么样?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'weather',
    frequency: 70,
  },
  {
    question: 'Which season do you like the most?',
    questionZh: '你最喜欢哪个季节?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'weather',
    frequency: 75,
  },

  // Sleep / Daily routine
  {
    question: 'Do you usually get enough sleep?',
    questionZh: '你平时睡眠充足吗?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'daily_routine',
    frequency: 70,
  },
  {
    question: "What's your typical morning routine like?",
    questionZh: '你早上通常的安排是怎样的?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'daily_routine',
    frequency: 68,
  },

  // Music
  {
    question: 'What kind of music do you enjoy listening to?',
    questionZh: '你喜欢听什么类型的音乐?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'music',
    frequency: 80,
  },
  {
    question: 'Have you ever learned to play a musical instrument?',
    questionZh: '你学过乐器吗?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'music',
    frequency: 65,
  },

  // Reading
  {
    question: 'Do you like reading books?',
    questionZh: '你喜欢看书吗?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'reading',
    frequency: 80,
  },
  {
    question: 'Do you prefer paper books or e-books?',
    questionZh: '你更喜欢纸质书还是电子书?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'reading',
    frequency: 75,
  },

  // Shopping
  {
    question: 'Do you enjoy shopping?',
    questionZh: '你喜欢购物吗?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'shopping',
    frequency: 75,
  },
  {
    question: 'Do you prefer shopping online or in physical stores?',
    questionZh: '你更喜欢网购还是去实体店?',
    category: 'ielts', ieltsPart: 'part1', scenarioTag: 'shopping',
    frequency: 78,
  },

  // ============ Part 2: 话题卡(原创话题) ============
  {
    question: 'Describe a city you would like to visit in the future. You should say: where it is; why you want to go there; what you would like to see and do; and explain how you think you would feel when you visit it.',
    questionZh: '描述一座你将来想去的城市',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'place',
    hints: { keywords: ['cultural heritage', 'breathtaking', 'iconic landmark', 'long been fascinated'], thinkingPoints: ['地点+位置', '想去的原因', '想做的事', '感受'] },
    sampleAnswer: { band7: "The city I'd love to visit one day is Edinburgh in Scotland. I've long been fascinated by its medieval architecture and the dark, mysterious atmosphere of its old town..." },
    frequency: 92,
  },
  {
    question: 'Describe a person who has had a positive influence on you. You should say: who this person is; how you know them; what kind of person they are; and explain how they have influenced you.',
    questionZh: '描述一个对你有积极影响的人',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'person',
    hints: { thinkingPoints: ['是谁', '如何认识', '性格特点', '具体影响'] },
    frequency: 95,
  },
  {
    question: 'Describe a skill you would like to learn. You should say: what the skill is; why you want to learn it; how you plan to learn it; and explain why this skill would be useful for you.',
    questionZh: '描述一项你想学的技能',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'skill',
    frequency: 80,
  },
  {
    question: 'Describe a memorable meal you have had. You should say: when and where you had it; who you were with; what you ate; and explain why this meal was memorable.',
    questionZh: '描述一次难忘的用餐经历',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'experience',
    frequency: 78,
  },
  {
    question: 'Describe a book you have read recently. You should say: what the book is about; when and why you read it; what you learned from it; and explain whether you would recommend it.',
    questionZh: '描述一本你最近读过的书',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'object',
    frequency: 75,
  },
  {
    question: 'Describe a time when you helped someone. You should say: who you helped; what the situation was; what you did; and explain how you felt afterwards.',
    questionZh: '描述一次你帮助别人的经历',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'experience',
    frequency: 82,
  },
  {
    question: 'Describe a piece of technology you find useful. You should say: what it is; how often you use it; what you use it for; and explain why you find it so useful.',
    questionZh: '描述一件你觉得有用的科技产品',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'object',
    frequency: 85,
  },
  {
    question: 'Describe a place where you go to relax. You should say: where it is; how often you go there; what you do there; and explain why it helps you relax.',
    questionZh: '描述一个让你放松的地方',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'place',
    frequency: 70,
  },
  {
    question: 'Describe an interesting hobby of yours. You should say: what the hobby is; when you started it; how often you do it; and explain why you enjoy it.',
    questionZh: '描述你的一项有趣爱好',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'hobby',
    frequency: 80,
  },
  {
    question: 'Describe a time you tried something new. You should say: what you tried; when this was; why you decided to try it; and explain how you felt about the experience.',
    questionZh: '描述一次你尝试新事物的经历',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'experience',
    frequency: 72,
  },
  {
    question: 'Describe a goal you would like to achieve in the next few years. You should say: what the goal is; when you set it; what you need to do to achieve it; and explain why this goal is important to you.',
    questionZh: '描述一个你未来几年想实现的目标',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'plan',
    frequency: 76,
  },
  {
    question: 'Describe a childhood memory you remember well. You should say: when this happened; where it took place; who was involved; and explain why it stays in your memory.',
    questionZh: '描述一段你记得清楚的童年回忆',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'memory',
    frequency: 78,
  },
  {
    question: 'Describe a film or TV show you enjoyed watching. You should say: what it was about; when and where you watched it; who else watched it with you; and explain what you liked about it.',
    questionZh: '描述一部你喜欢的电影或电视剧',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'media',
    frequency: 73,
  },
  {
    question: "Describe a teacher who has influenced your life. You should say: who this teacher is; what they taught you; what they were like; and explain why they had such an influence on you.",
    questionZh: '描述一位影响你人生的老师',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'person',
    frequency: 80,
  },
  {
    question: 'Describe a decision that took you a long time to make. You should say: what the decision was; why it was difficult; how long it took; and explain how you finally made the decision.',
    questionZh: '描述一个你做了很久才下的决定',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'experience',
    frequency: 68,
  },
  {
    question: 'Describe a website or app you often use. You should say: what it is; what it does; how often you use it; and explain why you find it valuable.',
    questionZh: '描述一个你常用的网站或 APP',
    category: 'ielts', ieltsPart: 'part2', scenarioTag: 'object',
    frequency: 82,
  },

  // ============ Part 3: 深度讨论 ============
  {
    question: 'How has technology changed the way people communicate compared to the past?',
    questionZh: '与过去相比,科技如何改变了人们的沟通方式?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'technology',
    hints: { keywords: ['instant messaging', 'face-to-face', 'erosion of', 'bridge distances'] },
    frequency: 88,
  },
  {
    question: 'Do you think social media has more positive or negative effects on society?',
    questionZh: '你认为社交媒体对社会的影响是正面多还是负面多?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'technology',
    frequency: 85,
  },
  {
    question: 'Why do many people enjoy traveling to other countries?',
    questionZh: '为什么很多人喜欢出国旅游?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'travel',
    frequency: 80,
  },
  {
    question: 'Do you think tourism brings more benefits or problems to local communities?',
    questionZh: '你认为旅游业给当地社区带来的好处更多还是问题更多?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'travel',
    frequency: 78,
  },
  {
    question: 'What role does education play in shaping a society?',
    questionZh: '教育在塑造社会方面起什么作用?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'education',
    frequency: 82,
  },
  {
    question: 'Should education focus more on practical skills or on academic knowledge?',
    questionZh: '教育应更注重实用技能还是学术知识?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'education',
    frequency: 76,
  },
  {
    question: 'How do you think work-life balance has changed in recent decades?',
    questionZh: '你认为最近几十年工作与生活的平衡发生了什么变化?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'work',
    frequency: 72,
  },
  {
    question: 'Why do some people prefer working from home rather than in an office?',
    questionZh: '为什么有些人更愿意在家工作而不去办公室?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'work',
    frequency: 78,
  },
  {
    question: 'What can governments do to address environmental problems?',
    questionZh: '政府能采取什么措施解决环境问题?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'environment',
    frequency: 80,
  },
  {
    question: 'Do you think individuals or large companies should be more responsible for protecting the environment?',
    questionZh: '你认为个人还是大公司应该对环保承担更多责任?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'environment',
    frequency: 75,
  },
  {
    question: 'How important is it for children to learn about other cultures?',
    questionZh: '让孩子了解其他文化有多重要?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'culture',
    frequency: 70,
  },
  {
    question: 'Are traditional festivals still important in modern life?',
    questionZh: '在现代生活中传统节日还重要吗?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'culture',
    frequency: 72,
  },
  {
    question: 'What kinds of jobs are most respected in your country, and why?',
    questionZh: '在你的国家,哪些职业最受尊重?为什么?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'work',
    frequency: 68,
  },
  {
    question: 'Do you think people today have more stress than in the past?',
    questionZh: '你认为现在的人比过去更有压力吗?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'lifestyle',
    frequency: 74,
  },
  {
    question: 'How can people cope with stress effectively?',
    questionZh: '人们如何有效应对压力?',
    category: 'ielts', ieltsPart: 'part3', scenarioTag: 'lifestyle',
    frequency: 70,
  },

  // ============ 出国场景题(机场/酒店/餐厅/问路) ============
  {
    question: "Excuse me, I'm looking for the immigration counter. Could you point me in the right direction?",
    questionZh: '请问入境柜台在哪里?',
    category: 'scenario', ieltsPart: null, scenarioTag: 'airport',
    sampleAnswer: { reply: "Sure, go straight down this hall and you'll see signs for Immigration on your left." },
    frequency: 90,
  },
  {
    question: "Hi, I'd like to check in. I have a reservation under the name Smith.",
    questionZh: '你好,我想办理入住,预订姓名是 Smith。',
    category: 'scenario', ieltsPart: null, scenarioTag: 'hotel',
    frequency: 92,
  },
  {
    question: "Could I have a table for two, please? Preferably by the window.",
    questionZh: '我们两个人,可以坐窗边的位置吗?',
    category: 'scenario', ieltsPart: null, scenarioTag: 'restaurant',
    frequency: 85,
  },
  {
    question: "Excuse me, how can I get to the nearest subway station from here?",
    questionZh: '请问从这里怎么去最近的地铁站?',
    category: 'scenario', ieltsPart: null, scenarioTag: 'direction',
    frequency: 88,
  },
  {
    question: "I'd like to open a checking account. What documents do I need?",
    questionZh: '我想开一个支票账户,需要哪些证件?',
    category: 'scenario', ieltsPart: null, scenarioTag: 'bank',
    frequency: 70,
  },
  {
    question: "I'm not feeling well. I have a sore throat and a slight fever. Could you recommend something?",
    questionZh: '我有点不舒服,喉咙痛还低烧,能推荐点什么药吗?',
    category: 'scenario', ieltsPart: null, scenarioTag: 'pharmacy',
    frequency: 75,
  },
  {
    question: "Excuse me, does this bus go to Central Station?",
    questionZh: '请问这趟车到中央车站吗?',
    category: 'scenario', ieltsPart: null, scenarioTag: 'transport',
    frequency: 80,
  },
  {
    question: "I'd like to return this item. I bought it yesterday but it doesn't fit.",
    questionZh: '我想退这件商品,昨天买的但是不合身。',
    category: 'scenario', ieltsPart: null, scenarioTag: 'shopping',
    frequency: 72,
  },
  {
    question: "Hi, I have an appointment with Dr. Anderson at 3 PM.",
    questionZh: '你好,我和 Anderson 医生预约了下午 3 点。',
    category: 'scenario', ieltsPart: null, scenarioTag: 'hospital',
    frequency: 70,
  },
  {
    question: "Could you tell me when the next train to Boston leaves?",
    questionZh: '请问下一班去波士顿的火车是什么时候?',
    category: 'scenario', ieltsPart: null, scenarioTag: 'transport',
    frequency: 75,
  },
  {
    question: "I'd like to send this package by express. How much would it cost?",
    questionZh: '我想用快递寄这个包裹,多少钱?',
    category: 'scenario', ieltsPart: null, scenarioTag: 'post_office',
    frequency: 65,
  },
  {
    question: "Hello, I'd like to register for the autumn semester. Where should I start?",
    questionZh: '你好,我想注册秋季学期课程,从哪里开始办理?',
    category: 'scenario', ieltsPart: null, scenarioTag: 'campus',
    frequency: 70,
  },
  {
    question: "I think there's been a mistake with my bill. I never ordered the dessert.",
    questionZh: '我账单好像有问题,我没点甜点。',
    category: 'scenario', ieltsPart: null, scenarioTag: 'restaurant',
    frequency: 68,
  },
  {
    question: "Excuse me, my flight has been delayed. Can you help me rebook?",
    questionZh: '不好意思,我的航班延误了,能帮我改签吗?',
    category: 'scenario', ieltsPart: null, scenarioTag: 'airport',
    frequency: 78,
  },
  {
    question: "I'd like to rent a car for three days. Do you have any compact models available?",
    questionZh: '我想租车三天,有小型车吗?',
    category: 'scenario', ieltsPart: null, scenarioTag: 'transport',
    frequency: 60,
  },

  // ============ 自由对话(Free Talk) ============
  {
    question: "What's something you're looking forward to this year?",
    questionZh: '今年你最期待什么?',
    category: 'free_talk', ieltsPart: null, scenarioTag: 'general',
    frequency: 70,
  },
  {
    question: "If you could meet anyone in history, who would it be and why?",
    questionZh: '如果可以见历史上任何一个人,你想见谁?为什么?',
    category: 'free_talk', ieltsPart: null, scenarioTag: 'general',
    frequency: 65,
  },
  {
    question: "What's the most useful thing you've learned this year?",
    questionZh: '今年你学到的最有用的东西是什么?',
    category: 'free_talk', ieltsPart: null, scenarioTag: 'general',
    frequency: 68,
  },
  {
    question: "If you had a free weekend, how would you spend it?",
    questionZh: '如果有一个空闲的周末,你会怎么过?',
    category: 'free_talk', ieltsPart: null, scenarioTag: 'general',
    frequency: 72,
  },
];
