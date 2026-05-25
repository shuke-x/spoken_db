/**
 * 听力材料 seed
 *
 * 全部为原创对话/独白脚本,按雅思听力 4 个 section 风格设计:
 * Section 1: 日常对话(2 人)
 * Section 2: 独白(导览、介绍)
 * Section 3: 学术讨论(2-3 人)
 * Section 4: 学术讲座(独白)
 */

export interface SeedListening {
  title: string;
  type: 'intensive' | 'extensive' | 'ielts';
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  audioUrl: string;
  transcript: string;
  durationSec: number;
  questions: Array<{
    id: number;
    type: 'choice' | 'fill_blank' | 'true_false';
    question: string;
    options?: string[];
    answer: string | number;
    explanation?: string;
  }>;
}

export const LISTENING_SEED: SeedListening[] = [
  // ========== Section 1 风格:日常对话 ==========
  {
    title: 'Hotel Reservation by Phone',
    type: 'ielts',
    level: 'A2',
    audioUrl: '/seed-audio/listening/hotel-reservation.mp3',
    durationSec: 180,
    transcript: `
Receptionist: Good morning, Riverside Hotel. How may I help you?
Caller: Hi, I'd like to make a reservation for next weekend.
Receptionist: Of course. What dates exactly?
Caller: From Friday the 15th to Sunday the 17th. Two nights.
Receptionist: Let me check. Would that be for one person or two?
Caller: Two adults, please. A double room, if possible.
Receptionist: We have a double room available for £85 per night. Breakfast is included.
Caller: That sounds good. Can I pay when I arrive?
Receptionist: Yes, but we'll need a credit card to hold the reservation.
Caller: No problem. My card number is 4521 8867 ... oh wait, let me read it again. 4521 8867 3349 2210.
Receptionist: Thank you. And the name for the booking?
Caller: It's Daniel Park. P-A-R-K.
Receptionist: Perfect, Mr. Park. Your reservation is confirmed. Check-in starts at 3 PM.
Caller: Great, thanks!
    `.trim(),
    questions: [
      {
        id: 1, type: 'fill_blank',
        question: 'The reservation is for ___ nights.',
        answer: 'two',
      },
      {
        id: 2, type: 'fill_blank',
        question: 'The price per night is £___.',
        answer: '85',
      },
      {
        id: 3, type: 'choice',
        question: 'What is included in the price?',
        options: ['Lunch', 'Breakfast', 'Dinner', 'Airport pickup'],
        answer: 1,
      },
      {
        id: 4, type: 'fill_blank',
        question: "The caller's surname is ___.",
        answer: 'Park',
      },
      {
        id: 5, type: 'fill_blank',
        question: 'Check-in starts at ___ PM.',
        answer: '3',
      },
    ],
  },
  {
    title: 'Asking for Directions to the Library',
    type: 'intensive',
    level: 'A2',
    audioUrl: '/seed-audio/listening/directions-library.mp3',
    durationSec: 120,
    transcript: `
A: Excuse me, could you tell me how to get to the central library?
B: Sure. Are you walking or driving?
A: Walking.
B: OK. Go straight down this road for about five minutes. You'll pass a bakery on your left and a small park on your right.
A: A park, right.
B: Yes. At the end of the park, turn left onto Elm Street. The library is the third building on the right. It has a big red door.
A: Straight, then left at the park, third building with a red door.
B: Exactly. It should take you about ten minutes from here.
A: Thank you so much!
B: You're welcome. Oh, one more thing - it closes at six on Sundays.
A: Good to know. Thanks again!
    `.trim(),
    questions: [
      {
        id: 1, type: 'choice',
        question: 'How will the speaker get to the library?',
        options: ['By car', 'By bus', 'On foot', 'By bike'],
        answer: 2,
      },
      {
        id: 2, type: 'fill_blank',
        question: 'The library is the ___ building on the right.',
        answer: 'third',
      },
      {
        id: 3, type: 'fill_blank',
        question: 'The library closes at ___ on Sundays.',
        answer: '6',
      },
      {
        id: 4, type: 'true_false',
        question: 'The library has a green door.',
        answer: 'false',
      },
    ],
  },
  {
    title: 'A Restaurant Order',
    type: 'intensive',
    level: 'A2',
    audioUrl: '/seed-audio/listening/restaurant-order.mp3',
    durationSec: 150,
    transcript: `
Waiter: Good evening, are you ready to order?
Customer: Yes, I think so. I'll have the grilled salmon, please.
Waiter: Excellent choice. Would you like it with rice or potatoes?
Customer: Potatoes, please. Mashed if you have them.
Waiter: Of course. And to drink?
Customer: A glass of sparkling water with lemon, please.
Waiter: Still or sparkling, did you say?
Customer: Sparkling. With lemon.
Waiter: Got it. Any starter?
Customer: Hmm, what's the soup of the day?
Waiter: Today it's mushroom and thyme.
Customer: I'll skip it, thanks. But I'd love to see the dessert menu after the main course.
Waiter: Certainly. I'll bring your water right away.
    `.trim(),
    questions: [
      {
        id: 1, type: 'choice',
        question: 'What does the customer order for the main course?',
        options: ['Grilled chicken', 'Grilled salmon', 'Steak', 'Pasta'],
        answer: 1,
      },
      {
        id: 2, type: 'choice',
        question: 'What side dish does the customer choose?',
        options: ['Rice', 'Mashed potatoes', 'Salad', 'Fries'],
        answer: 1,
      },
      {
        id: 3, type: 'fill_blank',
        question: "The customer's drink is ___ water with lemon.",
        answer: 'sparkling',
      },
      {
        id: 4, type: 'true_false',
        question: 'The customer ordered the soup of the day.',
        answer: 'false',
      },
    ],
  },

  // ========== Section 2 风格:介绍/导览(独白) ==========
  {
    title: 'Welcome to the Campus Library (Orientation)',
    type: 'ielts',
    level: 'B1',
    audioUrl: '/seed-audio/listening/campus-orientation.mp3',
    durationSec: 240,
    transcript: `
Hello everyone, and welcome to the campus library. My name is Helena, and I'll be giving you a short tour today. Before we walk around, let me share a few important things you should know.

First, the library has four floors. The ground floor is where you'll find newspapers, magazines, and the cafe — yes, we have a small cafe, and you can eat there, just not in the study areas upstairs. The first floor is dedicated to fiction and language learning. The second floor holds science and technology books. And the third floor is the silent study zone — please switch your phones to silent before going up there.

Second, opening hours. We open at 8 AM on weekdays and close at 10 PM. On Saturdays, we open at 9 and close at 6. We are closed all day on Sundays except during exam periods, when we open from 10 to 4.

Third, borrowing. As a new student, you can borrow up to eight books at a time, for two weeks each. If you need them longer, you can renew online — up to twice. Late returns cost 20 cents per day, so try to bring them back on time.

Finally, we offer free workshops every Thursday on academic writing and research skills. Sign up at the front desk or online. Highly recommended for first-year students.

Now, let's begin the tour. Please follow me.
    `.trim(),
    questions: [
      {
        id: 1, type: 'fill_blank',
        question: 'The library has ___ floors.',
        answer: 'four',
      },
      {
        id: 2, type: 'choice',
        question: 'Which floor is the silent study zone?',
        options: ['Ground floor', 'First floor', 'Second floor', 'Third floor'],
        answer: 3,
      },
      {
        id: 3, type: 'fill_blank',
        question: 'On weekdays, the library closes at ___ PM.',
        answer: '10',
      },
      {
        id: 4, type: 'fill_blank',
        question: 'New students can borrow up to ___ books at a time.',
        answer: '8',
      },
      {
        id: 5, type: 'fill_blank',
        question: 'Late returns cost ___ cents per day.',
        answer: '20',
      },
      {
        id: 6, type: 'fill_blank',
        question: 'Free workshops are held every ___.',
        answer: 'Thursday',
      },
    ],
  },
  {
    title: 'A Tour of the City Museum',
    type: 'extensive',
    level: 'B1',
    audioUrl: '/seed-audio/listening/museum-tour.mp3',
    durationSec: 300,
    transcript: `
Welcome to the City Museum. I'm delighted to show you around today. Our museum is housed in a building that was originally a 19th-century train station, which is why you'll notice the unusually high ceilings and large arched windows.

We'll begin in the East Wing, where we have our permanent collection of local history. You'll see photographs of the city from over a hundred years ago, when the harbor was the main source of employment. Look out for the model ship in the central display — it was donated by a fisherman's family and is over eighty years old.

From there, we'll move to the North Wing, which currently hosts our temporary exhibition on textile art. This exhibition closes at the end of next month, so this is a great chance to see it before it's gone.

Our most popular area is the children's discovery zone on the upper floor. It's interactive, hands-on, and yes, it can get a little noisy — but that's part of the experience.

A few rules before we begin: please don't touch the artifacts unless a sign clearly says you may. Photography is allowed in most areas, but without flash. And if you need a break, our cafe on the ground floor serves drinks and light snacks until five.

Are there any questions before we start? No? Then please, this way.
    `.trim(),
    questions: [
      {
        id: 1, type: 'choice',
        question: 'What was the museum building originally?',
        options: ['A school', 'A train station', 'A factory', 'A church'],
        answer: 1,
      },
      {
        id: 2, type: 'fill_blank',
        question: 'The model ship is over ___ years old.',
        answer: '80',
      },
      {
        id: 3, type: 'choice',
        question: 'What is the topic of the temporary exhibition?',
        options: ['Photography', 'Sculpture', 'Textile art', 'Local food'],
        answer: 2,
      },
      {
        id: 4, type: 'true_false',
        question: 'Visitors can use flash photography in most areas.',
        answer: 'false',
      },
    ],
  },

  // ========== Section 3 风格:学术讨论 ==========
  {
    title: 'Discussing a Group Project',
    type: 'ielts',
    level: 'B2',
    audioUrl: '/seed-audio/listening/group-project.mp3',
    durationSec: 260,
    transcript: `
Tutor: So, you two are working together on the urban planning project, is that right?
Maria: Yes, we've decided to look at how green spaces affect mental health in city residents.
James: Right. We're hoping to combine survey data with some interviews.
Tutor: That sounds promising. How far have you got with the literature review?
Maria: I've read about fifteen papers so far. The strongest findings come from studies in Northern Europe — there's clear evidence that even small parks can reduce stress.
James: I've focused more on the methodology side. Most studies use self-reported surveys, which can be unreliable.
Tutor: A fair concern. Have you thought about how you'll handle that in your own design?
James: We're planning to combine surveys with cortisol level measurements — that's a stress hormone — for a small subset of participants.
Tutor: Ambitious. Will the ethics committee approve that in time?
Maria: That's our biggest worry, actually. The application takes six weeks, and we have to submit results by April.
Tutor: My advice: submit the ethics form this week if you haven't already. If they reject the biological measurement part, you can fall back on surveys alone and still have a solid project.
James: That's a good safety net. We'll do that.
Tutor: Good. Send me your literature summary by Friday and we'll meet again next Tuesday.
    `.trim(),
    questions: [
      {
        id: 1, type: 'fill_blank',
        question: 'The project is about how green spaces affect ___ in city residents.',
        answer: 'mental health',
      },
      {
        id: 2, type: 'fill_blank',
        question: 'Maria has read about ___ papers for the literature review.',
        answer: '15',
      },
      {
        id: 3, type: 'choice',
        question: "What is James's main concern about existing studies?",
        options: [
          'They were too short',
          'They used unreliable self-reported surveys',
          'They had too few participants',
          'They focused on the wrong age group',
        ],
        answer: 1,
      },
      {
        id: 4, type: 'fill_blank',
        question: 'The ethics application takes ___ weeks.',
        answer: '6',
      },
      {
        id: 5, type: 'fill_blank',
        question: 'The literature summary is due by ___.',
        answer: 'Friday',
      },
    ],
  },

  // ========== Section 4 风格:学术讲座 ==========
  {
    title: 'Lecture: Why Bees Are Disappearing',
    type: 'ielts',
    level: 'B2',
    audioUrl: '/seed-audio/listening/bee-lecture.mp3',
    durationSec: 320,
    transcript: `
Good afternoon, everyone. In today's lecture, we're going to look at one of the most worrying ecological trends of recent decades: the global decline in bee populations.

Now, why should we care about bees? The short answer is pollination. Roughly one-third of the food we eat depends on insect pollinators, and bees are by far the most important among them. Without bees, foods like apples, almonds, blueberries, and even coffee would either disappear or become extremely expensive.

So why are they disappearing? Researchers have identified four main factors.

The first is pesticide use, particularly a class of chemicals called neonicotinoids. Even at very low doses, these affect a bee's ability to navigate and return to the hive.

The second is habitat loss. As farmland expands and cities grow, the wildflowers that bees depend on for food disappear. Modern monoculture farming — where large areas are planted with a single crop — also means bees have nothing to eat for most of the year.

The third factor is disease, particularly a parasitic mite called Varroa destructor. As its name suggests, it has been devastating for honeybee colonies worldwide.

The fourth, and increasingly important, is climate change. Warmer winters disrupt the bees' natural cycles, and the timing of flowers and pollinators is becoming misaligned.

The good news is that solutions exist. Banning the most harmful pesticides, planting wildflower strips along farm edges, and supporting small-scale beekeeping have all shown measurable results. But these solutions require coordinated policy, and that, as always, is the difficult part.

In the second half of today's lecture, we'll look more closely at the European Union's 2018 partial ban on neonicotinoids — what worked, what didn't, and what other countries can learn from it.
    `.trim(),
    questions: [
      {
        id: 1, type: 'choice',
        question: 'Approximately what fraction of food depends on insect pollinators?',
        options: ['One-tenth', 'One-fifth', 'One-third', 'Half'],
        answer: 2,
      },
      {
        id: 2, type: 'fill_blank',
        question: 'The class of pesticides mentioned is called ___.',
        answer: 'neonicotinoids',
      },
      {
        id: 3, type: 'fill_blank',
        question: 'The parasitic mite is called Varroa ___.',
        answer: 'destructor',
      },
      {
        id: 4, type: 'choice',
        question: 'Which of the following is NOT mentioned as a cause of bee decline?',
        options: ['Pesticide use', 'Habitat loss', 'Air pollution', 'Climate change'],
        answer: 2,
      },
      {
        id: 5, type: 'fill_blank',
        question: 'The EU announced a partial ban on neonicotinoids in ___.',
        answer: '2018',
      },
    ],
  },
  {
    title: 'Lecture: The History of Tea Trade',
    type: 'ielts',
    level: 'B2',
    audioUrl: '/seed-audio/listening/tea-trade-lecture.mp3',
    durationSec: 280,
    transcript: `
Today I want to take you through one of the most influential trades in modern history: the global tea trade.

Tea, as most of you know, originated in China, where it had been consumed for over two thousand years before it reached Europe. The first significant shipments arrived in the Netherlands in the early seventeenth century, but it was Britain that would transform tea from a luxury into a national habit.

By the eighteenth century, tea drinking had spread across British society. Initially it was expensive and heavily taxed, which made smuggling a serious problem — at one point, smuggled tea may have outweighed legal imports. The government finally cut the tax in 1784, and the price dropped dramatically. Tea became affordable to ordinary households.

But here's where the story takes a darker turn. Britain wanted enormous amounts of tea from China, but China wanted very little in return from Britain. To pay for the tea, Britain began exporting opium grown in India to China — illegally. This eventually led to two devastating wars in the mid-nineteenth century, known as the Opium Wars.

Around the same time, the British were also working hard to grow tea outside China, primarily in India and Ceylon — what is now Sri Lanka. By the late nineteenth century, tea production in these colonies had reached massive scale, and Britain no longer depended on Chinese imports.

The legacy of this trade is still visible today. Sri Lankan and Indian tea remain among the most exported in the world, the architectural style of British tea rooms can be found from Tokyo to Buenos Aires, and a simple drink, once a luxury, became part of how millions of people start their day.
    `.trim(),
    questions: [
      {
        id: 1, type: 'fill_blank',
        question: 'Tea originated in ___.',
        answer: 'China',
      },
      {
        id: 2, type: 'fill_blank',
        question: 'Britain cut the tea tax in ___.',
        answer: '1784',
      },
      {
        id: 3, type: 'choice',
        question: 'What did Britain illegally export to pay for Chinese tea?',
        options: ['Silver', 'Opium', 'Cotton', 'Wool'],
        answer: 1,
      },
      {
        id: 4, type: 'fill_blank',
        question: 'Ceylon is now known as ___.',
        answer: 'Sri Lanka',
      },
    ],
  },
];
