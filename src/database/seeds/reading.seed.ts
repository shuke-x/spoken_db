/**
 * 阅读文章 seed - 全部原创,雅思风格
 *
 * 题型覆盖:多选、判断、填空、段落匹配
 */

export interface SeedReading {
  title: string;
  type: 'graded' | 'ielts' | 'article';
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  content: string;
  wordCount: number;
  questions: Array<{
    id: number;
    type: 'choice' | 'true_false' | 'fill_blank';
    question: string;
    options?: string[];
    answer: string | number;
    explanation?: string;
  }>;
  glossary: Array<{ word: string; meaning: string }>;
}

export const READING_SEED: SeedReading[] = [
  // ========== A2-B1 分级阅读 ==========
  {
    title: 'The Old Bookshop on Maple Street',
    type: 'graded',
    level: 'A2',
    wordCount: 215,
    content: `
There is an old bookshop on Maple Street. It has been there for over fifty years. The owner, Mrs. Lee, opened it when she was thirty. Now she is eighty-two, but she still works every day.

The shop is small and a little dusty. The wooden shelves go from the floor to the ceiling. There are books everywhere — on the shelves, on the tables, even on the floor near the window. Most of them are second-hand, and many are very old.

Mrs. Lee knows every book in her shop. If you ask her about a book, she can tell you where it is and what it is about. She loves talking with her customers. Some come every week. Some come every year, when they visit the city.

Last month, a young man came in. He was looking for a book his grandfather used to read. He could not remember the title or the author, only that the cover was dark green. Mrs. Lee thought for a moment, walked to a back shelf, and pulled out exactly that book. The young man almost cried.

"How did you know?" he asked.

"After fifty years," she smiled, "you start to feel the books."
`.trim(),
    glossary: [
      { word: 'dusty', meaning: 'adj. 满是灰尘的' },
      { word: 'second-hand', meaning: 'adj. 二手的' },
      { word: 'customer', meaning: 'n. 顾客' },
      { word: 'pull out', meaning: 'v. 抽出,拿出' },
    ],
    questions: [
      {
        id: 1, type: 'choice',
        question: 'How long has the bookshop been there?',
        options: ['Over 20 years', 'Over 50 years', 'Exactly 30 years', 'Less than 10 years'],
        answer: 1,
      },
      {
        id: 2, type: 'true_false',
        question: 'Most books in the shop are new.',
        answer: 'false',
      },
      {
        id: 3, type: 'choice',
        question: "What did the young man remember about the book?",
        options: ['The title', 'The author', 'The color of the cover', 'The price'],
        answer: 2,
      },
      {
        id: 4, type: 'fill_blank',
        question: 'Mrs. Lee opened the shop when she was ___ years old.',
        answer: '30',
      },
    ],
  },

  // ========== B1 ==========
  {
    title: 'Why Some Animals Sleep More Than Others',
    type: 'graded',
    level: 'B1',
    wordCount: 290,
    content: `
If you have ever watched a cat sleep for sixteen hours in a single day, you may have wondered why some animals sleep so much while others seem to need very little. Scientists have studied this question for decades, and the answers are surprisingly varied.

Generally, the size of an animal does not directly determine how long it sleeps. Elephants, despite being among the largest land animals, sleep only two to four hours a day. Brown bats, on the other hand, sleep nearly twenty hours. So what really matters?

Three factors seem to be most important. The first is diet. Animals that eat low-nutrition food, like grass, need to spend most of the day eating, which leaves little time for sleep. Cows and horses, both grass-eaters, sleep only three or four hours daily.

The second factor is predator risk. Animals that are likely to be hunted, such as deer and rabbits, sleep in short bursts and rarely fall into deep sleep. They must stay alert. Predators themselves, like lions, can afford to sleep up to twenty hours because little threatens them.

The third factor is brain complexity. Animals with more complex brains, such as primates, dolphins, and birds, often have longer or more advanced sleep patterns. Some scientists believe sleep helps the brain process information from the day. The more an animal needs to learn and remember, the more sleep it may require.

Sleep, in other words, is not simply rest. It reflects how an animal eats, where it lives, and how it thinks. Understanding animal sleep is also helping researchers understand our own.
`.trim(),
    glossary: [
      { word: 'determine', meaning: 'v. 决定' },
      { word: 'nutrition', meaning: 'n. 营养' },
      { word: 'predator', meaning: 'n. 捕食者' },
      { word: 'alert', meaning: 'adj. 警觉的' },
      { word: 'complexity', meaning: 'n. 复杂性' },
    ],
    questions: [
      {
        id: 1, type: 'choice',
        question: "According to the text, what does NOT directly determine how long an animal sleeps?",
        options: ['Diet', 'Body size', 'Predator risk', 'Brain complexity'],
        answer: 1,
      },
      {
        id: 2, type: 'true_false',
        question: 'Elephants sleep more than 10 hours a day.',
        answer: 'false',
      },
      {
        id: 3, type: 'true_false',
        question: 'Animals that are often hunted sleep in short bursts.',
        answer: 'true',
      },
      {
        id: 4, type: 'fill_blank',
        question: 'Brown bats sleep nearly ___ hours a day.',
        answer: '20',
      },
      {
        id: 5, type: 'choice',
        question: "What is the main idea of the passage?",
        options: [
          'Big animals sleep less than small animals.',
          'Sleep is more than rest — it reflects how an animal lives.',
          'All predators sleep more than 15 hours.',
          'Humans need less sleep than animals.',
        ],
        answer: 1,
      },
    ],
  },

  // ========== B2 雅思风格 ==========
  {
    title: 'The Quiet Revolution of Remote Work',
    type: 'ielts',
    level: 'B2',
    wordCount: 480,
    content: `
For most of the twentieth century, the office was the unquestioned center of professional life. Workers commuted, often for hours, to gather in shared buildings where they would spend the majority of their waking hours. The pandemic that began in 2020 disrupted this pattern almost overnight, but the deeper shift had been quietly building for years.

Even before the pandemic, a growing number of companies were experimenting with flexible work. The rise of cloud-based tools, fast home internet, and reliable video conferencing had already made remote work technically possible. What was missing was the cultural permission. Managers, in particular, often resisted the idea, assuming that productivity required physical supervision. The pandemic forced an experiment that no company would have voluntarily run, and the results surprised almost everyone. Productivity, in most studies, either remained stable or improved.

Yet remote work is not a uniform success. Its benefits and costs depend heavily on the type of work, the personality of the worker, and the design of the company itself. Tasks that require deep focus — writing, coding, design — often flourish in quiet home environments. Tasks that require rapid creative exchange or trust-building between strangers tend to suffer. New employees, in particular, can struggle to feel integrated when most of their colleagues are merely faces on a screen.

There are also less visible costs. Some research suggests that purely remote workers are less likely to receive promotions and informal mentorship. Casual conversations near the coffee machine, however trivial they seem, often play a role in career progression that is hard to replicate online. Companies that have moved fully remote sometimes find that their corporate culture begins to thin out, replaced by a series of transactional video calls.

The current consensus, if there is one, points toward hybrid arrangements: a few days in the office, a few days at home. This model attempts to capture the focus benefits of remote work while preserving the social glue of shared space. Whether such hybrid models will stabilize or eventually drift back toward either extreme remains to be seen.

What seems clear is that the assumption of the daily commute, once nearly universal among office workers, will not return to its previous strength. Younger workers especially treat flexibility not as a perk but as a baseline expectation. Companies that ignore this shift may find that their hiring becomes more difficult, regardless of the salaries they offer.

The office is not disappearing. But its role is changing, from a place where work must happen to a place where certain kinds of work happen best. Adapting to this distinction will be one of the defining management challenges of the next decade.
`.trim(),
    glossary: [
      { word: 'unquestioned', meaning: 'adj. 不容置疑的' },
      { word: 'commute', meaning: 'v. 通勤' },
      { word: 'supervision', meaning: 'n. 监管' },
      { word: 'flourish', meaning: 'v. 茁壮发展' },
      { word: 'integrated', meaning: 'adj. 融入的' },
      { word: 'mentorship', meaning: 'n. 指导' },
      { word: 'transactional', meaning: 'adj. 交易性的' },
      { word: 'hybrid', meaning: 'adj. 混合的' },
    ],
    questions: [
      {
        id: 1, type: 'true_false',
        question: 'Remote work only became technically possible after the 2020 pandemic.',
        answer: 'false',
      },
      {
        id: 2, type: 'true_false',
        question: 'Most studies during the pandemic found that productivity collapsed.',
        answer: 'false',
      },
      {
        id: 3, type: 'choice',
        question: 'According to the passage, which task type benefits most from working at home?',
        options: [
          'Creative exchange',
          'Building trust with new colleagues',
          'Deep focus work like writing or coding',
          'Onboarding new employees',
        ],
        answer: 2,
      },
      {
        id: 4, type: 'choice',
        question: 'What is one hidden cost of fully remote work mentioned in the text?',
        options: [
          'Higher electricity bills',
          'Fewer promotions and less informal mentorship',
          'Worse internet connection',
          'Less salary growth',
        ],
        answer: 1,
      },
      {
        id: 5, type: 'fill_blank',
        question: 'The current consensus points toward ___ arrangements (a few days office, a few days home).',
        answer: 'hybrid',
      },
      {
        id: 6, type: 'true_false',
        question: 'Younger workers see workplace flexibility as a luxury rather than a baseline.',
        answer: 'false',
      },
      {
        id: 7, type: 'choice',
        question: 'What is the main argument of the final paragraph?',
        options: [
          'Offices will completely disappear in the next decade.',
          'The role of the office is changing, not vanishing.',
          'Salaries are more important than flexibility.',
          'Remote work has no future.',
        ],
        answer: 1,
      },
    ],
  },
  {
    title: 'Coral Reefs: An Underwater Crisis',
    type: 'ielts',
    level: 'B2',
    wordCount: 510,
    content: `
Coral reefs occupy less than one percent of the ocean floor, yet they support roughly a quarter of all marine species. From the smallest invertebrates to large predatory fish, an extraordinary range of life depends on these structures. Beyond their biological importance, reefs also protect coastlines from storms, support tourism economies worth billions of dollars, and provide food security for hundreds of millions of people.

For all their significance, coral reefs are in serious trouble. Scientific assessments indicate that around half of the world's coral reefs have been lost in the past several decades, and the remaining half are under increasing pressure. The causes are multiple and interconnected.

The most well-known threat is rising sea temperatures, driven by climate change. Corals form a partnership with microscopic algae that live inside their tissues, providing the corals with both nutrients and their distinctive colors. When ocean temperatures rise even slightly above normal for a sustained period, this partnership breaks down. The corals expel the algae, lose their color, and turn white — a process known as bleaching. If conditions return to normal quickly, corals can recover. If high temperatures persist, the corals starve and die.

Ocean acidification is a second, slower-acting threat. As the ocean absorbs more carbon dioxide from the atmosphere, its chemistry shifts toward greater acidity. This makes it harder for corals to build the calcium carbonate skeletons that form reef structures. The result is weaker, more brittle reefs that grow more slowly and recover from damage less effectively.

Local pressures add to the global ones. Pollution from agricultural runoff carries fertilizers into coastal waters, encouraging the growth of algae that smother young corals. Overfishing removes the herbivorous fish that normally keep this algae in check. Coastal development can destroy reef habitats directly, and unsustainable tourism — including careless diving and the use of certain sunscreens — adds further stress.

There are, however, reasons for cautious hope. Researchers have identified coral populations that appear unusually resilient to heat, and efforts are underway to breed and transplant these into damaged reefs. Marine protected areas, when properly enforced, have been shown to allow significant recovery within years rather than decades. Some communities have shifted to reef-friendly fishing practices and seen tangible benefits.

What these solutions share is a recognition that no single intervention is enough. Saving coral reefs requires action at every scale — from international agreements on emissions to individual decisions about which sunscreen to buy. It also requires patience: even in the most optimistic scenarios, recovery will be measured in generations, not years.

The story of coral reefs is, in miniature, the story of the global environmental challenge. They illustrate both the fragility of complex ecosystems and the surprising resilience of life when given the chance to recover. Whether that chance will be given in time depends less on what we know — the science is largely clear — and more on what we are willing to do.
`.trim(),
    glossary: [
      { word: 'invertebrate', meaning: 'n. 无脊椎动物' },
      { word: 'bleaching', meaning: 'n. 白化' },
      { word: 'acidification', meaning: 'n. 酸化' },
      { word: 'brittle', meaning: 'adj. 脆弱的' },
      { word: 'herbivorous', meaning: 'adj. 食草的' },
      { word: 'resilient', meaning: 'adj. 有韧性的' },
      { word: 'intervention', meaning: 'n. 干预' },
    ],
    questions: [
      {
        id: 1, type: 'fill_blank',
        question: 'Coral reefs support roughly a ___ of all marine species.',
        answer: 'quarter',
      },
      {
        id: 2, type: 'true_false',
        question: 'About half of the world\'s coral reefs have been lost in recent decades.',
        answer: 'true',
      },
      {
        id: 3, type: 'choice',
        question: 'What happens during coral bleaching?',
        options: [
          'Corals turn black and die immediately',
          'Corals expel their algae partners and turn white',
          'Corals grow extra layers for protection',
          'Corals migrate to deeper waters',
        ],
        answer: 1,
      },
      {
        id: 4, type: 'choice',
        question: 'Why does ocean acidification harm corals?',
        options: [
          'It kills the fish corals eat',
          'It makes it harder to build their calcium skeletons',
          'It causes corals to grow too fast',
          'It changes their color permanently',
        ],
        answer: 1,
      },
      {
        id: 5, type: 'true_false',
        question: 'According to the text, no solutions for protecting reefs have been found.',
        answer: 'false',
      },
      {
        id: 6, type: 'fill_blank',
        question: 'Marine protected ___ have allowed significant recovery within years.',
        answer: 'areas',
      },
      {
        id: 7, type: 'choice',
        question: "What is the author's overall tone in the final paragraph?",
        options: [
          'Despairing — there is no hope',
          'Triumphant — the problem is solved',
          'Cautiously hopeful — recovery is possible if we act',
          'Indifferent — coral reefs are not important',
        ],
        answer: 2,
      },
    ],
  },
  {
    title: 'The Science of First Impressions',
    type: 'article',
    level: 'B2',
    wordCount: 420,
    content: `
We are often told not to judge a book by its cover, and yet the human brain, evolved over millions of years, does little else when meeting strangers. Within the first few seconds of an encounter, we form impressions about a person's trustworthiness, competence, and even their likely social status. These judgments happen so quickly that they feel automatic, because in a sense they are.

Psychologists have long studied this phenomenon. In a series of well-known experiments, participants were shown photographs of unfamiliar faces for as little as one-tenth of a second and asked to rate them on various traits. Remarkably, ratings made under such time pressure were nearly identical to ratings made with no time limit at all. We are not slow when we judge; we are simply not aware of how fast we are.

The accuracy of these snap judgments is another question. In some areas, our quick impressions do contain useful information. We are reasonably good at detecting hostility, for instance, or extreme exhaustion. But in most other areas, including assessments of intelligence and trustworthiness, our intuitions are heavily influenced by surface features that have little to do with reality. People with symmetrical faces tend to be rated as more trustworthy. Taller candidates are more likely to be perceived as competent leaders. Those who happen to resemble figures we already know and like receive an unearned boost.

These biases have measurable consequences. Studies of hiring decisions, court cases, and even medical diagnoses have shown that first impressions can subtly tilt outcomes in directions that have nothing to do with the actual question being asked. Awareness of this tendency does not eliminate it, but it can soften its grip.

What can we do about it? In professional settings, structured processes help. Standardized interview questions, blind reviews of work, and decision-making committees rather than single judges all reduce the influence of any individual's snap reactions. Personally, the most useful habit may be to delay our judgments deliberately — to remind ourselves, when forming a strong opinion about someone we have just met, that we may be reacting to something far more superficial than we realize.

First impressions are not going away. They are wired too deeply into how we read the social world. But we can learn to hold them lightly, to test them against evidence, and to revise them when they prove wrong. That, more than the impressions themselves, is what marks careful thinking.
`.trim(),
    glossary: [
      { word: 'phenomenon', meaning: 'n. 现象' },
      { word: 'identical', meaning: 'adj. 相同的' },
      { word: 'intuition', meaning: 'n. 直觉' },
      { word: 'symmetrical', meaning: 'adj. 对称的' },
      { word: 'unearned', meaning: 'adj. 不应得的' },
      { word: 'superficial', meaning: 'adj. 表面的' },
    ],
    questions: [
      {
        id: 1, type: 'choice',
        question: 'According to the text, how quickly do we form impressions of strangers?',
        options: ['Within minutes', 'Within a few seconds', 'After conversation', 'After several meetings'],
        answer: 1,
      },
      {
        id: 2, type: 'true_false',
        question: 'Snap judgments are accurate in most areas, including intelligence.',
        answer: 'false',
      },
      {
        id: 3, type: 'choice',
        question: 'Which factor is mentioned as influencing perceived trustworthiness?',
        options: ['Voice tone', 'Facial symmetry', 'Hand gestures', 'Eye color'],
        answer: 1,
      },
      {
        id: 4, type: 'true_false',
        question: 'Simply being aware of bias completely removes it.',
        answer: 'false',
      },
      {
        id: 5, type: 'choice',
        question: 'What does the author suggest about first impressions?',
        options: [
          'They should always be trusted.',
          'They can be eliminated through training.',
          'They are unavoidable but can be held lightly and revised.',
          'They have no effect on real decisions.',
        ],
        answer: 2,
      },
    ],
  },

  // ========== C1 高级 ==========
  {
    title: 'The Loneliness of Constant Connection',
    type: 'article',
    level: 'C1',
    wordCount: 540,
    content: `
There is a peculiar paradox at the heart of modern social life: never before have we been so constantly in contact with one another, and never before, by many measures, have we felt so lonely. Surveys conducted across multiple wealthy nations consistently show that reported loneliness has been rising for at least two decades, and the trend appears most pronounced among the young — the very generation that has grown up most fluent in digital communication.

It would be too simple to blame social media alone. Loneliness has complex roots: longer working hours, declining membership in community institutions, the migration of young adults far from their families of origin, and the gradual erosion of the local "third places" — cafes, libraries, neighborhood pubs — where chance encounters used to occur. Digital platforms have not single-handedly caused this shift, but they have intersected with it in ways that often amplify rather than relieve it.

Part of the problem lies in what digital connection substitutes for. A message exchange, however warm, cannot fully replace the slower textures of physical presence: the comfortable silences, the unguarded laughter, the small acts of co-presence that signal "I am with you" without needing to say so. When digital interactions begin to displace these, even a busy social calendar can leave a person feeling strangely unmoored.

There is also the curious effect of curated comparison. Most of what we see of others online is a selected, polished version of their lives. We compare our messy interiors to their edited exteriors, and predictably we come up short. This is not a new phenomenon — humans have always compared themselves to neighbors — but the sheer scale and frequency of the comparison is historically novel. Earlier generations might have measured themselves against a few dozen acquaintances; today's measurements are taken against thousands of strangers' best moments, scrolled past in idle minutes.

Researchers have begun to distinguish between different forms of loneliness: emotional loneliness, which arises from the absence of close intimate ties, and social loneliness, which arises from a thinner sense of belonging to a broader community. Digital tools, paradoxically, may be more useful for the first than the second. A daily voice message from a faraway parent or partner can sustain emotional closeness across continents. But the sense of belonging to a community of strangers who recognize one's face — this is harder to manufacture through any screen.

Solutions, if they can be called that, are unlikely to come from technology alone. The interventions that researchers find most consistently effective are stubbornly low-tech: regular face-to-face meetings with a small group, volunteering, joining clubs or classes, walking in shared public spaces. These activities work not because they are deep, but because they are repeated. Belonging, it turns out, is built more from accumulation than from intensity.

The challenge is not to disconnect, which is neither realistic nor desirable, but to recognize what each form of connection can and cannot do. Used wisely, digital tools can supplement a rich social life. Used as a substitute for one, they tend to deepen the very loneliness they appear to relieve.
`.trim(),
    glossary: [
      { word: 'paradox', meaning: 'n. 悖论' },
      { word: 'pronounced', meaning: 'adj. 显著的' },
      { word: 'erosion', meaning: 'n. 侵蚀,衰退' },
      { word: 'amplify', meaning: 'v. 放大' },
      { word: 'unmoored', meaning: 'adj. 漂泊的,无依的' },
      { word: 'curated', meaning: 'adj. 精心挑选的' },
      { word: 'stubbornly', meaning: 'adv. 固执地' },
    ],
    questions: [
      {
        id: 1, type: 'choice',
        question: 'What is the central paradox the article identifies?',
        options: [
          'Older people are lonelier than younger people.',
          'We are more connected than ever, yet often lonelier.',
          'Digital tools have eliminated all loneliness.',
          'Loneliness only affects people without smartphones.',
        ],
        answer: 1,
      },
      {
        id: 2, type: 'true_false',
        question: 'The author blames social media as the single cause of rising loneliness.',
        answer: 'false',
      },
      {
        id: 3, type: 'choice',
        question: 'What does the term "third places" refer to?',
        options: [
          'Online forums',
          'Workplaces',
          'Cafes, libraries, neighborhood pubs',
          'Family homes',
        ],
        answer: 2,
      },
      {
        id: 4, type: 'choice',
        question: 'According to the article, which form of loneliness can digital tools partly address?',
        options: ['Social loneliness only', 'Emotional loneliness', 'Both equally well', 'Neither'],
        answer: 1,
      },
      {
        id: 5, type: 'true_false',
        question: "The interventions researchers find most effective rely heavily on advanced technology.",
        answer: 'false',
      },
      {
        id: 6, type: 'fill_blank',
        question: 'Belonging is built more from ___ than from intensity.',
        answer: 'accumulation',
      },
      {
        id: 7, type: 'choice',
        question: "What is the author's recommendation regarding digital tools?",
        options: [
          'Disconnect completely',
          'Use them as a substitute for offline life',
          'Use them wisely as a supplement, not a substitute',
          'Avoid all forms of online communication',
        ],
        answer: 2,
      },
    ],
  },
];
