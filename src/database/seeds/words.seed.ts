/**
 * 词汇 seed - 雅思高频 + CEFR 分级
 *
 * 含音标、释义、原创例句、词频、分类标签
 */

export interface SeedWord {
  word: string;
  phoneticUs: string;
  phoneticUk: string;
  definitions: Array<{ pos: string; meaning: string }>;
  examples: Array<{ en: string; zh: string }>;
  category: string;
  frequency: number;
}

export const WORDS_SEED: SeedWord[] = [
  // ========== 雅思口语高频形容词 ==========
  {
    word: 'fascinating',
    phoneticUs: '/ˈfæsəneɪtɪŋ/', phoneticUk: '/ˈfæsɪneɪtɪŋ/',
    definitions: [{ pos: 'adj.', meaning: '极有吸引力的,迷人的' }],
    examples: [
      { en: 'I find ancient history absolutely fascinating.', zh: '我觉得古代历史非常吸引人。' },
      { en: 'The documentary was fascinating from start to finish.', zh: '这部纪录片从头到尾都引人入胜。' },
    ],
    category: 'ielts_speaking_adj', frequency: 95,
  },
  {
    word: 'breathtaking',
    phoneticUs: '/ˈbreθteɪkɪŋ/', phoneticUk: '/ˈbreθteɪkɪŋ/',
    definitions: [{ pos: 'adj.', meaning: '令人惊叹的,壮观的' }],
    examples: [
      { en: 'The view from the top of the mountain was breathtaking.', zh: '山顶的景色令人惊叹。' },
    ],
    category: 'ielts_speaking_adj', frequency: 88,
  },
  {
    word: 'overwhelming',
    phoneticUs: '/ˌoʊvərˈwelmɪŋ/', phoneticUk: '/ˌəʊvəˈwelmɪŋ/',
    definitions: [{ pos: 'adj.', meaning: '压倒性的,难以招架的' }],
    examples: [
      { en: 'The amount of information was overwhelming at first.', zh: '一开始信息量大得让人招架不住。' },
    ],
    category: 'ielts_speaking_adj', frequency: 82,
  },
  {
    word: 'rewarding',
    phoneticUs: '/rɪˈwɔːrdɪŋ/', phoneticUk: '/rɪˈwɔːdɪŋ/',
    definitions: [{ pos: 'adj.', meaning: '有回报的,值得的' }],
    examples: [
      { en: 'Teaching can be a very rewarding career.', zh: '教学可以是一份非常有成就感的职业。' },
    ],
    category: 'ielts_speaking_adj', frequency: 80,
  },
  {
    word: 'genuine',
    phoneticUs: '/ˈdʒenjuɪn/', phoneticUk: '/ˈdʒenjuɪn/',
    definitions: [{ pos: 'adj.', meaning: '真诚的,真正的' }],
    examples: [
      { en: 'She has a genuine interest in helping others.', zh: '她真诚地希望帮助别人。' },
    ],
    category: 'ielts_speaking_adj', frequency: 78,
  },
  {
    word: 'mundane',
    phoneticUs: '/mʌnˈdeɪn/', phoneticUk: '/mʌnˈdeɪn/',
    definitions: [{ pos: 'adj.', meaning: '平凡的,单调的' }],
    examples: [
      { en: 'Most of my work is fairly mundane — emails, meetings, paperwork.', zh: '我大部分工作很平淡 —— 邮件、会议、文书。' },
    ],
    category: 'ielts_speaking_adj', frequency: 70,
  },
  {
    word: 'spontaneous',
    phoneticUs: '/spɑːnˈteɪniəs/', phoneticUk: '/spɒnˈteɪniəs/',
    definitions: [{ pos: 'adj.', meaning: '自发的,即兴的' }],
    examples: [
      { en: 'We made a spontaneous decision to take a road trip.', zh: '我们临时决定来一场公路旅行。' },
    ],
    category: 'ielts_speaking_adj', frequency: 72,
  },
  {
    word: 'intriguing',
    phoneticUs: '/ɪnˈtriːɡɪŋ/', phoneticUk: '/ɪnˈtriːɡɪŋ/',
    definitions: [{ pos: 'adj.', meaning: '耐人寻味的,令人感兴趣的' }],
    examples: [
      { en: "That's an intriguing question. I'd need to think about it.", zh: '这是个耐人寻味的问题,我得想想。' },
    ],
    category: 'ielts_speaking_adj', frequency: 75,
  },
  {
    word: 'inevitable',
    phoneticUs: '/ɪnˈevɪtəbl/', phoneticUk: '/ɪnˈevɪtəbl/',
    definitions: [{ pos: 'adj.', meaning: '不可避免的' }],
    examples: [
      { en: 'Some level of disagreement is inevitable in any team.', zh: '任何团队都不可避免地存在分歧。' },
    ],
    category: 'ielts_speaking_adj', frequency: 85,
  },
  {
    word: 'crucial',
    phoneticUs: '/ˈkruːʃl/', phoneticUk: '/ˈkruːʃl/',
    definitions: [{ pos: 'adj.', meaning: '至关重要的' }],
    examples: [
      { en: 'Communication is crucial in long-distance relationships.', zh: '在异地恋中,沟通至关重要。' },
    ],
    category: 'ielts_speaking_adj', frequency: 90,
  },

  // ========== 雅思常用动词 ==========
  {
    word: 'enhance',
    phoneticUs: '/ɪnˈhæns/', phoneticUk: '/ɪnˈhɑːns/',
    definitions: [{ pos: 'v.', meaning: '提高,增强' }],
    examples: [
      { en: 'Regular reading can enhance your vocabulary.', zh: '经常阅读可以增加你的词汇量。' },
    ],
    category: 'ielts_writing_v', frequency: 92,
  },
  {
    word: 'address',
    phoneticUs: '/əˈdres/', phoneticUk: '/əˈdres/',
    definitions: [{ pos: 'v.', meaning: '解决,处理(问题)' }, { pos: 'n.', meaning: '地址' }],
    examples: [
      { en: 'The government must address the issue of unemployment.', zh: '政府必须解决失业问题。' },
    ],
    category: 'ielts_writing_v', frequency: 95,
  },
  {
    word: 'tackle',
    phoneticUs: '/ˈtækl/', phoneticUk: '/ˈtækl/',
    definitions: [{ pos: 'v.', meaning: '应对,处理' }],
    examples: [
      { en: 'We need new strategies to tackle climate change.', zh: '我们需要新策略应对气候变化。' },
    ],
    category: 'ielts_writing_v', frequency: 85,
  },
  {
    word: 'undertake',
    phoneticUs: '/ˌʌndərˈteɪk/', phoneticUk: '/ˌʌndəˈteɪk/',
    definitions: [{ pos: 'v.', meaning: '承担,着手做' }],
    examples: [
      { en: 'She undertook the project despite the tight deadline.', zh: '尽管时间紧迫,她还是承担了这个项目。' },
    ],
    category: 'ielts_writing_v', frequency: 78,
  },
  {
    word: 'attribute',
    phoneticUs: '/əˈtrɪbjuːt/', phoneticUk: '/əˈtrɪbjuːt/',
    definitions: [{ pos: 'v.', meaning: '把……归因于' }],
    examples: [
      { en: 'He attributes his success to hard work and luck.', zh: '他把成功归因于努力和运气。' },
    ],
    category: 'ielts_writing_v', frequency: 80,
  },
  {
    word: 'reveal',
    phoneticUs: '/rɪˈviːl/', phoneticUk: '/rɪˈviːl/',
    definitions: [{ pos: 'v.', meaning: '揭示,显示' }],
    examples: [
      { en: 'The study reveals an interesting pattern.', zh: '这项研究揭示了一个有趣的规律。' },
    ],
    category: 'ielts_writing_v', frequency: 90,
  },
  {
    word: 'demonstrate',
    phoneticUs: '/ˈdemənstreɪt/', phoneticUk: '/ˈdemənstreɪt/',
    definitions: [{ pos: 'v.', meaning: '证明,演示' }],
    examples: [
      { en: 'The data clearly demonstrates a growing trend.', zh: '数据清楚地证明了一个上升的趋势。' },
    ],
    category: 'ielts_writing_v', frequency: 88,
  },
  {
    word: 'highlight',
    phoneticUs: '/ˈhaɪlaɪt/', phoneticUk: '/ˈhaɪlaɪt/',
    definitions: [{ pos: 'v.', meaning: '强调,突出' }],
    examples: [
      { en: 'The report highlights three main concerns.', zh: '报告突出强调了三个主要问题。' },
    ],
    category: 'ielts_writing_v', frequency: 85,
  },
  {
    word: 'mitigate',
    phoneticUs: '/ˈmɪtɪɡeɪt/', phoneticUk: '/ˈmɪtɪɡeɪt/',
    definitions: [{ pos: 'v.', meaning: '缓解,减轻' }],
    examples: [
      { en: 'We need policies to mitigate the impact of inflation.', zh: '我们需要政策来缓解通胀的影响。' },
    ],
    category: 'ielts_writing_v', frequency: 75,
  },
  {
    word: 'foster',
    phoneticUs: '/ˈfɔːstər/', phoneticUk: '/ˈfɒstə/',
    definitions: [{ pos: 'v.', meaning: '促进,培养' }],
    examples: [
      { en: 'Schools should foster creativity, not just memorization.', zh: '学校应该培养创造力,而不只是死记硬背。' },
    ],
    category: 'ielts_writing_v', frequency: 78,
  },

  // ========== 学术写作连接词 ==========
  {
    word: 'consequently',
    phoneticUs: '/ˈkɑːnsəkwentli/', phoneticUk: '/ˈkɒnsɪkwəntli/',
    definitions: [{ pos: 'adv.', meaning: '因此,所以' }],
    examples: [{ en: 'Prices rose; consequently, demand fell.', zh: '价格上涨,因此需求下降。' }],
    category: 'connector', frequency: 88,
  },
  {
    word: 'furthermore',
    phoneticUs: '/ˌfɜːrðərˈmɔːr/', phoneticUk: '/ˌfɜːðəˈmɔː/',
    definitions: [{ pos: 'adv.', meaning: '此外,而且' }],
    examples: [{ en: 'The plan is expensive. Furthermore, it may not work.', zh: '这个计划成本高。而且,可能根本行不通。' }],
    category: 'connector', frequency: 90,
  },
  {
    word: 'nevertheless',
    phoneticUs: '/ˌnevərðəˈles/', phoneticUk: '/ˌnevəðəˈles/',
    definitions: [{ pos: 'adv.', meaning: '然而,尽管如此' }],
    examples: [{ en: 'It was raining heavily. Nevertheless, we went out.', zh: '雨下得很大,尽管如此我们还是出门了。' }],
    category: 'connector', frequency: 85,
  },
  {
    word: 'whereas',
    phoneticUs: '/werˈæz/', phoneticUk: '/weərˈæz/',
    definitions: [{ pos: 'conj.', meaning: '然而,反之' }],
    examples: [{ en: 'Some people enjoy noise, whereas others need silence.', zh: '有些人喜欢热闹,然而有些人需要安静。' }],
    category: 'connector', frequency: 82,
  },
  {
    word: 'moreover',
    phoneticUs: '/mɔːˈroʊvər/', phoneticUk: '/mɔːˈrəʊvə/',
    definitions: [{ pos: 'adv.', meaning: '此外' }],
    examples: [{ en: 'The proposal is risky. Moreover, it lacks funding.', zh: '这个提案有风险。此外,也缺乏资金。' }],
    category: 'connector', frequency: 80,
  },

  // ========== Hometown 话题 ==========
  {
    word: 'hometown',
    phoneticUs: '/ˈhoʊmtaʊn/', phoneticUk: '/ˈhəʊmtaʊn/',
    definitions: [{ pos: 'n.', meaning: '家乡' }],
    examples: [{ en: 'My hometown is a small fishing village.', zh: '我的家乡是一个小渔村。' }],
    category: 'topic_hometown', frequency: 95,
  },
  {
    word: 'metropolitan',
    phoneticUs: '/ˌmetrəˈpɑːlɪtən/', phoneticUk: '/ˌmetrəˈpɒlɪtən/',
    definitions: [{ pos: 'adj.', meaning: '大都市的' }],
    examples: [{ en: 'Tokyo is a major metropolitan area.', zh: '东京是一个重要的大都市区。' }],
    category: 'topic_hometown', frequency: 70,
  },
  {
    word: 'bustling',
    phoneticUs: '/ˈbʌslɪŋ/', phoneticUk: '/ˈbʌslɪŋ/',
    definitions: [{ pos: 'adj.', meaning: '熙攘的,繁忙的' }],
    examples: [{ en: 'The market is always bustling on weekends.', zh: '集市周末总是人来人往。' }],
    category: 'topic_hometown', frequency: 72,
  },
  {
    word: 'tranquil',
    phoneticUs: '/ˈtræŋkwɪl/', phoneticUk: '/ˈtræŋkwɪl/',
    definitions: [{ pos: 'adj.', meaning: '宁静的' }],
    examples: [{ en: 'I love the tranquil countryside near my village.', zh: '我喜欢村庄附近宁静的乡野。' }],
    category: 'topic_hometown', frequency: 68,
  },
  {
    word: 'cosmopolitan',
    phoneticUs: '/ˌkɑːzməˈpɑːlɪtən/', phoneticUk: '/ˌkɒzməˈpɒlɪtən/',
    definitions: [{ pos: 'adj.', meaning: '国际化的,世界性的' }],
    examples: [{ en: 'London is one of the most cosmopolitan cities in the world.', zh: '伦敦是世界上最国际化的城市之一。' }],
    category: 'topic_hometown', frequency: 65,
  },

  // ========== Travel 话题 ==========
  {
    word: 'itinerary',
    phoneticUs: '/aɪˈtɪnəreri/', phoneticUk: '/aɪˈtɪnərəri/',
    definitions: [{ pos: 'n.', meaning: '行程,旅行计划' }],
    examples: [{ en: 'I planned a five-day itinerary for the trip.', zh: '我为这次旅行制定了五天的行程。' }],
    category: 'topic_travel', frequency: 80,
  },
  {
    word: 'accommodation',
    phoneticUs: '/əˌkɑːməˈdeɪʃn/', phoneticUk: '/əˌkɒməˈdeɪʃn/',
    definitions: [{ pos: 'n.', meaning: '住宿' }],
    examples: [{ en: 'The hotel offers excellent accommodation at a fair price.', zh: '这家酒店的住宿条件很好,价格也合理。' }],
    category: 'topic_travel', frequency: 90,
  },
  {
    word: 'sightseeing',
    phoneticUs: '/ˈsaɪtsiːɪŋ/', phoneticUk: '/ˈsaɪtsiːɪŋ/',
    definitions: [{ pos: 'n.', meaning: '观光' }],
    examples: [{ en: 'We spent the whole afternoon sightseeing in the old town.', zh: '我们整个下午都在老城观光。' }],
    category: 'topic_travel', frequency: 85,
  },
  {
    word: 'destination',
    phoneticUs: '/ˌdestɪˈneɪʃn/', phoneticUk: '/ˌdestɪˈneɪʃn/',
    definitions: [{ pos: 'n.', meaning: '目的地' }],
    examples: [{ en: 'Iceland has become a popular tourist destination.', zh: '冰岛已经成为热门旅游目的地。' }],
    category: 'topic_travel', frequency: 88,
  },
  {
    word: 'venture',
    phoneticUs: '/ˈventʃər/', phoneticUk: '/ˈventʃə/',
    definitions: [{ pos: 'v.', meaning: '冒险前往' }, { pos: 'n.', meaning: '冒险的事情' }],
    examples: [{ en: 'We ventured deep into the rainforest.', zh: '我们深入到雨林之中。' }],
    category: 'topic_travel', frequency: 70,
  },
  {
    word: 'embark',
    phoneticUs: '/ɪmˈbɑːrk/', phoneticUk: '/ɪmˈbɑːk/',
    definitions: [{ pos: 'v.', meaning: '开始,着手' }],
    examples: [{ en: "We're about to embark on a new chapter.", zh: '我们即将开启新的一章。' }],
    category: 'topic_travel', frequency: 72,
  },

  // ========== Technology 话题 ==========
  {
    word: 'innovative',
    phoneticUs: '/ˈɪnəveɪtɪv/', phoneticUk: '/ˈɪnəveɪtɪv/',
    definitions: [{ pos: 'adj.', meaning: '创新的' }],
    examples: [{ en: 'The company is known for its innovative products.', zh: '这家公司以创新产品闻名。' }],
    category: 'topic_technology', frequency: 90,
  },
  {
    word: 'cutting-edge',
    phoneticUs: '/ˌkʌtɪŋ ˈedʒ/', phoneticUk: '/ˌkʌtɪŋ ˈedʒ/',
    definitions: [{ pos: 'adj.', meaning: '最前沿的' }],
    examples: [{ en: 'They use cutting-edge technology to develop new drugs.', zh: '他们用最前沿的技术开发新药。' }],
    category: 'topic_technology', frequency: 82,
  },
  {
    word: 'algorithm',
    phoneticUs: '/ˈælɡərɪðəm/', phoneticUk: '/ˈælɡərɪðəm/',
    definitions: [{ pos: 'n.', meaning: '算法' }],
    examples: [{ en: 'The platform uses an algorithm to recommend videos.', zh: '该平台用算法推荐视频。' }],
    category: 'topic_technology', frequency: 80,
  },
  {
    word: 'artificial',
    phoneticUs: '/ˌɑːrtɪˈfɪʃl/', phoneticUk: '/ˌɑːtɪˈfɪʃl/',
    definitions: [{ pos: 'adj.', meaning: '人工的' }],
    examples: [{ en: 'Artificial intelligence is changing many industries.', zh: '人工智能正在改变许多行业。' }],
    category: 'topic_technology', frequency: 95,
  },
  {
    word: 'addiction',
    phoneticUs: '/əˈdɪkʃn/', phoneticUk: '/əˈdɪkʃn/',
    definitions: [{ pos: 'n.', meaning: '成瘾' }],
    examples: [{ en: 'Phone addiction is a growing problem among teenagers.', zh: '手机成瘾在青少年中越来越严重。' }],
    category: 'topic_technology', frequency: 75,
  },

  // ========== Environment 话题 ==========
  {
    word: 'sustainable',
    phoneticUs: '/səˈsteɪnəbl/', phoneticUk: '/səˈsteɪnəbl/',
    definitions: [{ pos: 'adj.', meaning: '可持续的' }],
    examples: [{ en: 'We need sustainable solutions for energy.', zh: '我们需要可持续的能源解决方案。' }],
    category: 'topic_environment', frequency: 95,
  },
  {
    word: 'emission',
    phoneticUs: '/iˈmɪʃn/', phoneticUk: '/iˈmɪʃn/',
    definitions: [{ pos: 'n.', meaning: '排放,排放物' }],
    examples: [{ en: 'Cars are a major source of carbon emissions.', zh: '汽车是碳排放的主要来源之一。' }],
    category: 'topic_environment', frequency: 88,
  },
  {
    word: 'biodiversity',
    phoneticUs: '/ˌbaɪoʊdaɪˈvɜːrsəti/', phoneticUk: '/ˌbaɪəʊdaɪˈvɜːsəti/',
    definitions: [{ pos: 'n.', meaning: '生物多样性' }],
    examples: [{ en: 'Rainforests are home to enormous biodiversity.', zh: '雨林孕育着丰富的生物多样性。' }],
    category: 'topic_environment', frequency: 78,
  },
  {
    word: 'pollution',
    phoneticUs: '/pəˈluːʃn/', phoneticUk: '/pəˈluːʃn/',
    definitions: [{ pos: 'n.', meaning: '污染' }],
    examples: [{ en: 'Air pollution affects millions of city residents.', zh: '空气污染影响着数百万城市居民。' }],
    category: 'topic_environment', frequency: 92,
  },
  {
    word: 'renewable',
    phoneticUs: '/rɪˈnuːəbl/', phoneticUk: '/rɪˈnjuːəbl/',
    definitions: [{ pos: 'adj.', meaning: '可再生的' }],
    examples: [{ en: 'Solar and wind are renewable sources of energy.', zh: '太阳能和风能是可再生能源。' }],
    category: 'topic_environment', frequency: 90,
  },
  {
    word: 'conservation',
    phoneticUs: '/ˌkɑːnsərˈveɪʃn/', phoneticUk: '/ˌkɒnsəˈveɪʃn/',
    definitions: [{ pos: 'n.', meaning: '保护,保育' }],
    examples: [{ en: 'Wildlife conservation requires international cooperation.', zh: '野生动物保护需要国际合作。' }],
    category: 'topic_environment', frequency: 80,
  },

  // ========== Education 话题 ==========
  {
    word: 'curriculum',
    phoneticUs: '/kəˈrɪkjələm/', phoneticUk: '/kəˈrɪkjələm/',
    definitions: [{ pos: 'n.', meaning: '课程,教学大纲' }],
    examples: [{ en: 'The school updated its curriculum last year.', zh: '学校去年更新了课程。' }],
    category: 'topic_education', frequency: 82,
  },
  {
    word: 'tuition',
    phoneticUs: '/tuˈɪʃn/', phoneticUk: '/tjuˈɪʃn/',
    definitions: [{ pos: 'n.', meaning: '学费;教学' }],
    examples: [{ en: 'University tuition has risen sharply in recent years.', zh: '近年来大学学费大幅上涨。' }],
    category: 'topic_education', frequency: 85,
  },
  {
    word: 'extracurricular',
    phoneticUs: '/ˌekstrəkəˈrɪkjələr/', phoneticUk: '/ˌekstrəkəˈrɪkjələ/',
    definitions: [{ pos: 'adj.', meaning: '课外的' }],
    examples: [{ en: 'Extracurricular activities help students develop new skills.', zh: '课外活动帮助学生发展新技能。' }],
    category: 'topic_education', frequency: 75,
  },
  {
    word: 'qualification',
    phoneticUs: '/ˌkwɑːlɪfɪˈkeɪʃn/', phoneticUk: '/ˌkwɒlɪfɪˈkeɪʃn/',
    definitions: [{ pos: 'n.', meaning: '资格,资质' }],
    examples: [{ en: "She has all the right qualifications for the job.", zh: '她完全具备这份工作的资质。' }],
    category: 'topic_education', frequency: 80,
  },

  // ========== Health 话题 ==========
  {
    word: 'wellbeing',
    phoneticUs: '/welˈbiːɪŋ/', phoneticUk: '/welˈbiːɪŋ/',
    definitions: [{ pos: 'n.', meaning: '幸福感,健康状态' }],
    examples: [{ en: 'Exercise contributes to mental wellbeing.', zh: '运动有助于心理健康。' }],
    category: 'topic_health', frequency: 82,
  },
  {
    word: 'immunity',
    phoneticUs: '/ɪˈmjuːnəti/', phoneticUk: '/ɪˈmjuːnəti/',
    definitions: [{ pos: 'n.', meaning: '免疫力' }],
    examples: [{ en: 'A balanced diet helps build immunity.', zh: '均衡饮食有助于增强免疫力。' }],
    category: 'topic_health', frequency: 70,
  },
  {
    word: 'epidemic',
    phoneticUs: '/ˌepɪˈdemɪk/', phoneticUk: '/ˌepɪˈdemɪk/',
    definitions: [{ pos: 'n.', meaning: '流行病' }],
    examples: [{ en: 'The epidemic spread rapidly across the country.', zh: '这种流行病迅速在全国蔓延。' }],
    category: 'topic_health', frequency: 72,
  },
  {
    word: 'sedentary',
    phoneticUs: '/ˈsednteri/', phoneticUk: '/ˈsedntri/',
    definitions: [{ pos: 'adj.', meaning: '久坐的' }],
    examples: [{ en: 'A sedentary lifestyle can lead to many health problems.', zh: '久坐的生活方式会导致很多健康问题。' }],
    category: 'topic_health', frequency: 70,
  },

  // ========== 基础日常 A1-A2 ==========
  { word: 'enjoy', phoneticUs: '/ɪnˈdʒɔɪ/', phoneticUk: '/ɪnˈdʒɔɪ/',
    definitions: [{ pos: 'v.', meaning: '享受,喜爱' }],
    examples: [{ en: 'I enjoy reading in the evening.', zh: '我喜欢晚上读书。' }],
    category: 'basic_a1', frequency: 99 },
  { word: 'usually', phoneticUs: '/ˈjuːʒuəli/', phoneticUk: '/ˈjuːʒuəli/',
    definitions: [{ pos: 'adv.', meaning: '通常' }],
    examples: [{ en: 'I usually wake up at seven.', zh: '我通常七点起床。' }],
    category: 'basic_a1', frequency: 99 },
  { word: 'prefer', phoneticUs: '/prɪˈfɜːr/', phoneticUk: '/prɪˈfɜː/',
    definitions: [{ pos: 'v.', meaning: '更喜欢' }],
    examples: [{ en: 'I prefer tea to coffee.', zh: '比起咖啡我更喜欢茶。' }],
    category: 'basic_a1', frequency: 95 },
  { word: 'recently', phoneticUs: '/ˈriːsntli/', phoneticUk: '/ˈriːsntli/',
    definitions: [{ pos: 'adv.', meaning: '最近' }],
    examples: [{ en: 'I recently moved to a new apartment.', zh: '我最近搬了新家。' }],
    category: 'basic_a2', frequency: 92 },
  { word: 'available', phoneticUs: '/əˈveɪləbl/', phoneticUk: '/əˈveɪləbl/',
    definitions: [{ pos: 'adj.', meaning: '可获得的,可用的' }],
    examples: [{ en: 'Is the room still available?', zh: '房间还有空吗?' }],
    category: 'basic_a2', frequency: 95 },
  { word: 'convenient', phoneticUs: '/kənˈviːniənt/', phoneticUk: '/kənˈviːniənt/',
    definitions: [{ pos: 'adj.', meaning: '方便的' }],
    examples: [{ en: 'The location is very convenient for shopping.', zh: '这个位置购物很方便。' }],
    category: 'basic_a2', frequency: 90 },
  { word: 'experience', phoneticUs: '/ɪkˈspɪriəns/', phoneticUk: '/ɪkˈspɪəriəns/',
    definitions: [{ pos: 'n.', meaning: '经验,经历' }, { pos: 'v.', meaning: '经历' }],
    examples: [{ en: "It was a wonderful experience.", zh: '那是一段美好的经历。' }],
    category: 'basic_a2', frequency: 98 },
  { word: 'environment', phoneticUs: '/ɪnˈvaɪrənmənt/', phoneticUk: '/ɪnˈvaɪrənmənt/',
    definitions: [{ pos: 'n.', meaning: '环境' }],
    examples: [{ en: 'We should protect the environment.', zh: '我们应该保护环境。' }],
    category: 'basic_a2', frequency: 92 },
  { word: 'achievement', phoneticUs: '/əˈtʃiːvmənt/', phoneticUk: '/əˈtʃiːvmənt/',
    definitions: [{ pos: 'n.', meaning: '成就' }],
    examples: [{ en: 'Graduating was a huge achievement for me.', zh: '毕业对我是巨大的成就。' }],
    category: 'basic_b1', frequency: 80 },
  { word: 'challenge', phoneticUs: '/ˈtʃælɪndʒ/', phoneticUk: '/ˈtʃælɪndʒ/',
    definitions: [{ pos: 'n.', meaning: '挑战' }, { pos: 'v.', meaning: '挑战' }],
    examples: [{ en: 'Learning a language is a big challenge.', zh: '学一门语言是个大挑战。' }],
    category: 'basic_b1', frequency: 95 },
];
