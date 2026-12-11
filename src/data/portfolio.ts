/**
 * The portfolio's words, transcribed from the PDF in its order: the guide's
 * prompts and questions and my answers, verbatim. Sections render this data
 * as is, so nothing is left out and nothing is added.
 */
import type { ChapterId } from './chapters';
import type { PhotoId } from './photos';

export type FigureId = 'clq-start' | 'clq-change' | 'ltq' | 'strengths' | 'goleman' | 'belbin';

/** A paragraph of an answer; labelled ones start with a bold lead-in, as in the PDF. */
export type Paragraph = string | { readonly label: string; readonly text: string };

export type Part =
  /** Guide text that asks for no written answer of its own. */
  | { readonly kind: 'prompt'; readonly text?: string; readonly bullets?: readonly string[] }
  | { readonly kind: 'qa'; readonly question: string; readonly answer: readonly Paragraph[] }
  /** An answer that follows the prompt right before it. */
  | { readonly kind: 'answer'; readonly answer: readonly Paragraph[] }
  | { readonly kind: 'figure'; readonly figure: FigureId }
  | { readonly kind: 'leaders' }
  | { readonly kind: 'photo'; readonly photo: PhotoId };

export const portfolioTitle = {
  course: 'Leadership and Team Management',
  title: 'Portfolio: Developing my self-knowledge as a Leader',
} as const;

export const objectives: readonly string[] = [
  'To gain knowledge about your conceptions of leadership and your traits, skills, behaviors and styles as a leader.',
  'To reflect on your development as a leader.',
  'To gain a very important leadership skill: self-knowledge.',
  'To develop and reflect on the acquisition of other leadership skills: conflict management, team management, etc.',
];

export interface LeaderRow {
  readonly leader: string;
  readonly characteristics: string;
  readonly behaviours: string;
}

/** The table in section 1. */
export const leadersTable = {
  columns: [
    { title: 'Characteristics', question: 'What is he/she like?' },
    { title: 'Behaviours', question: 'What does he/she do?' },
  ],
  rows: [
    {
      leader: 'Best (everyday) Leader',
      characteristics: "She's kind, friendly, serious, empathetic and always smiling.",
      behaviours:
        "She doesn't judge, she teaches and helps, she leads without making people afraid, she treats everyone equally, she earns respect, she helps you calm down and she knows what she is doing.",
    },
    {
      leader: 'Worst (everyday) Leader',
      characteristics: "He's absent-minded and too serious",
      behaviours: "He has preferences for some people and he shows it, he yells and he doesn't care about your opinion.",
    },
    {
      leader: 'Leader (not met)',
      characteristics: "She's good, generous and fair.",
      behaviours:
        'She treats everyone equally, she is very empathetic, she makes you feel important, and she cares about your goals and helps you achieve them.',
    },
  ] satisfies readonly LeaderRow[],
} as const;

export const chapterParts: Readonly<Record<ChapterId, readonly Part[]>> = {
  understanding: [
    { kind: 'prompt', text: 'After completing the following activities:', bullets: ['Conceptualising Leadership Questionnaire'] },
    { kind: 'figure', figure: 'clq-start' },
    {
      kind: 'prompt',
      bullets: [
        'Who is the best leader you have ever met (everyday leader)? It is not necessary to disclose their identity. Use a label that enables you to recognise who they are, but which is not identifiable to others. It should be someone you know and are in contact with. What is he/she like (characteristics)? What does he/she do to be a leader (behaviours)? How does he/she inspire you to become a leader?',
        'Who is the worst leader you have ever met (everyday leader)? It is not necessary to disclose their identity. Use a label that enables you to recognise who they are, but which is not identifiable to others. It should be someone you know and are in contact with. What is he/she like (characteristics)? What does he/she do to be a leader (behaviours)?',
        'Select a historical or current leader for you (it might be a singer, a political leader, an activist, an influencer, etc.). It should be someone you have not met personally. What was/is he/she like (characteristics)? What did/does he/she do to be a leader (behaviours)? How does he/she inspire you to become a leader?',
      ],
    },
    { kind: 'leaders' },
    { kind: 'prompt', text: 'Reflect on your conception of leadership through these questions:' },
    {
      kind: 'qa',
      question: 'What are your higher scores on the Conceptualising Leadership Questionnaire?',
      answer: ['My highest score was skill emphasis (18), followed by trait emphasis and relationship emphasis (15 each).'],
    },
    {
      kind: 'qa',
      question:
        'What characteristics do your everyday leader and your historical leader share? “They are both……” What characteristic/s seems to be critical in your identification of a leader? How does this knowledge can help you in your future at work?',
      answer: [
        'They are both kind, empathetic and fair, because they treat everyone equally and they help others. I think that the most critical characteristic in my identification of a leader is treating everyone equally, because the worst leader I have met had preferences for some people, and that made me feel very uncomfortable. This knowledge can help me in my future at work, because if I become the manager of a hotel, I will try to treat all my workers equally, be empathetic and help them achieve their goals.',
      ],
    },
    {
      kind: 'qa',
      question:
        'How does this conception affect your relationship as a follower with leaders? How does it influence how you develop yourself as a leader?',
      answer: [
        "Yes, if I don't see someone well prepared, it is hard for me to follow them and I don't trust their judgement. If I notice that someone knows what they are doing, I trust them blindly. To be honest, I have never felt motivated by this as a leader.",
      ],
    },
  ],

  evolution: [
    {
      kind: 'qa',
      question:
        'At the end of this course, complete again the Conceptualising Leadership Questionnaire. How has your conception of leadership/what is a leader evolved (if that is so) throughout this course? Discuss.',
      answer: [
        'At the beginning of the course, my highest score in the Conceptualising Leadership Questionnaire was skill emphasis (18). At the end of the course, my highest score is trait emphasis (20), followed by skill, relationship and process emphasis (17 each).',
        'I think my conception of leadership has evolved during this course. Now I give more importance to the personal traits of the leader, like being empathetic, trustworthy or self-confident. I think that this is because of a film about Steve Jobs that we watched in class and the discussion we had about it.',
        'On the other hand, my ability and behavior emphasis have stayed the same, and they are still my lowest scores. I think that this means that I still think that leadership is not only something that can be learned or a set of actions, but something that is also connected to the personality of the leader.',
      ],
    },
    { kind: 'figure', figure: 'clq-change' },
  ],

  'leader-in-me': [
    {
      kind: 'prompt',
      text: 'After completing the following questionnaires and interpreting their results:',
      bullets: ['Traits: Leadership Traits Questionnaire (on Moodle)'],
    },
    { kind: 'figure', figure: 'ltq' },
    {
      kind: 'prompt',
      bullets: [
        'Strengths: VIA Character Strengths survey (www.viacharacter.org) or High5 Strengths test (HIGH5 - Take The Strengths Test) or just read each of the 34 Clifton strengths and identify your 5 top strengths through self-assessment (What Are the 34 CliftonStrengths Themes? | EN - Gallup).',
        'Style: Goleman Leadership Style Questionnaire (on Moodle)',
      ],
    },
    {
      kind: 'answer',
      answer: [
        "My dominant style according to Goleman's questionnaire is the democratic style, with 18 points, but my scores in the other styles are very close (between 14 and 16)",
      ],
    },
    { kind: 'figure', figure: 'strengths' },
    { kind: 'figure', figure: 'goleman' },
    {
      kind: 'prompt',
      text: 'Reflect on your traits, strengths and your style to develop as an effective leader, by responding to the following questions based on what you know about yourself and the scores you received on the questionnaires you have completed:',
    },
    {
      kind: 'qa',
      question: 'How would you describe yourself as a leader?',
      answer: [
        'I would say that I am a leader who focuses on getting things done. Even though at first that is the only thing I care about, later I stop to think about the people and I try to make them feel good and important.',
      ],
    },
    {
      kind: 'qa',
      question:
        'Self-characterisation exercise (in PL class). Imagine you are tasked with writing a sketch or script of “yourself as a leader”, as if you were the main character in a play, so that someone else could portray you accurately in that role. Write it as though it were composed by an imaginary close friend who knows you deeply and empathetically, someone who understands you better than anyone else. Write it in the third person. For example, begin by saying: “Rosalía (as a leader) is…” i.e. she cares deeply about others and is greatly appreciated by those around her, yet she does not always feel like a leader nor that she has the authority to make decisions in certain moments.',
      answer: [
        'Paula, as a leader, is empathetic, tolerant and effective. She does everything possible to make everyone feel comfortable. She has a serious and clear attitude, but she shows herself as an equal and makes you feel important. She tries not to make you feel inferior. Although she finds it hard to trust herself and doubts her authority, she tries not to let anyone notice.',
      ],
    },
    {
      kind: 'qa',
      question:
        'According to VIA Character Strengths Survey or Clifton’s 34 strengths, what are your strengths? Do they align with the characteristics of your self-characterisation?',
      answer: [
        "My top strengths are love, humor, kindness, judgement and curiosity. I think they align with my self-characterisation, and they also help me see what I don't see in myself. After reading my reflection, the teacher told me that my style is like coaching, more like mentoring.",
      ],
    },
    {
      kind: 'qa',
      question:
        "What have you realised characterises you as a leader? How does it make you feel? For example: 'One of the things that characterises me as a leader is being fair.' What does it mean to you “to be fair”?",
      answer: [
        "One of the things that characterises me as a leader is empathy. For me, being empathetic means putting myself in the other person's place. It makes me feel like a good person, and that people can open up to me.",
      ],
    },
    {
      kind: 'qa',
      question:
        'All of us have problematic traits that inhibit our leadership but are difficult to change. Which single trait/weakness distracts from your leadership? Since you cannot easily change this trait/weakness, what actions can you take to “work around” this trait?',
      answer: [
        "My weakness is decision making. It is hard for me to decide because I don't trust myself. I need more self-confidence and to realise that I know what I am doing.",
      ],
    },
    {
      kind: 'qa',
      question: 'Do you see yourself according to Theory X or Theory Y (McGregor)? Illustrate your view with some examples.',
      answer: [
        "I strongly believe that I am a mix of both, it depends on the situation and the relationship I have with the person. In some group projects I have let people do things their own way even thinking that I would do it better, but on the other hand I have also checked someone else's work because I didn't trust them or I preferred to do it myself. At work, when I see something done wrong or when someone in a group project takes a long time to do their part, I think that the person is lazy instead of thinking that something might have happened to them.",
      ],
    },
    {
      kind: 'qa',
      question:
        'What is your inclination towards tasks and relationships? Are you more work-oriented (goal-oriented) or people-oriented in your personal life? Do you find more rewards in the process of “getting things done” or in the process of “relating to people”? According to the former, where would you situate yourself in Blake and Mouton’s Managerial Grid? What is your style? Illustrate with some examples.',
      answer: [
        'I think that my inclination towards tasks and relationships depends on the context. In group projects or at work I am more task-oriented, because I care more about the work turning out well, but in my personal life I am more people-oriented, because when I make plans with friends I care more about everyone having a good time. Even so, I find more rewards in the process of "getting things done", it gives me more satisfaction to deliver something on time.',
        "According to this, I would situate myself close to the Team Management style (9,9) in Blake and Mouton's Managerial Grid, but with a tendency towards the task when there is a goal or a deadline.",
        "An example of being task-oriented is a group project where one person was taking a long time to do their part and we pressured them. We thought that they didn't care about anything, but actually they had had a personal situation that prevented them from doing it. In the end they did their part and even did more than they had to, to make up for it.",
        "On the other hand, an example of being people-oriented is that there have been days when I didn't feel like doing a plan or I had other plans for myself, and I put them aside to do something that a friend wanted to do.",
        'Even being aware of this, I would like to balance both things in work contexts, having my goal clear but being aware of the situation of the rest.',
      ],
    },
    {
      kind: 'qa',
      question: 'What is your style of Leadership according to Goleman’s questionnaire? Which style dominates in your case?',
      answer: ['The style that dominates in my case is democratic, but, the others are very close, I think that my style is flexible'],
    },
    { kind: 'qa', question: 'Were you surprised?', answer: ['A little'] },
    {
      kind: 'qa',
      question:
        'Reflect on these results. When (in what circumstances) do you think your dominant style is more appropriate?',
      answer: [
        "I think that my dominant style is more appropriate in personal situations, when I have to understand someone's situation, especially if it is someone I care about",
      ],
    },
    {
      kind: 'qa',
      question:
        'One of the most difficult challenges leaders face is to integrate their task and relationship behaviours. Do you see this as a challenge in your own leadership? How do you integrate task and relationship behaviours?',
      answer: [
        "Yes, I see it as a challenge, because for me in that moment I only see my goal and I don't think much about the person who is doing it. To integrate both behaviours, I let them decide what to do, or if I decide it, I ask them how they see it. I also ask them how they are doing, trying not to make them see it as pressure.",
      ],
    },
    {
      kind: 'qa',
      question:
        'If you were to change in an effort to improve your leadership, what aspects of your style would you change? Would you try to be more task-oriented or more relationship-oriented?',
      answer: [
        'I would try to be more relationship-oriented in work contexts, but also improve some things about the task. If I had to change something to improve my leadership, I would try not to judge people without asking, thinking that there has to be a reason and not thinking that it is because of laziness. About the task, I would change trying to keep the energy in what I do and finishing what I start.',
      ],
    },
    {
      kind: 'qa',
      question:
        'How would you describe your leadership skills? Skills are competencies that can be observed through behaviours. Illustrate the leadership skills you have with behaviours you have had in certain situations.',
      answer: [
        "I think that I am good at directing people if I think that they are less creative than me or that they have less interest. I help them to do it better and give them a point of view that I think they don't have. For example, if we have to do a Canva and the other people don't really know how to make it look nice, I do it myself. Also, if a classmate doesn't have time to do their part or finds it difficult, I help them.",
      ],
    },
    {
      kind: 'qa',
      question: 'Which specific skills are your strongest and which are your weakest?',
      answer: [
        "My strongest skills are helping others and giving a different point of view. Also, if someone does something wrong, I try to take it with humor so that they don't see it as a threat. About my weakest skills, I find it hard to control my emotions, especially if I get angry.",
      ],
    },
    {
      kind: 'qa',
      question:
        'What skills do you want/need to improve? Illustrate with examples of behaviours or lack of them, the lack of these skills. What could you do to improve these skills? List and briefly describe three things you could do during this course to improve each skill.',
      answer: [
        'I would like to improve two skills: controlling my emotions and perseverance.',
        'About controlling my emotions, once I saw the part that I had to do in a group project and I got angry thinking that I had to work more than the rest, and I said it in a bad way. To improve this skill, I could think things through and ask before assuming.',
        "About perseverance, I can lose energy at some moments. Sometimes I have wanted to improve something in a project and in the end I didn't do it. To improve this skill, I could give myself a motivation and try to connect the tasks with something I like.",
      ],
    },
    {
      kind: 'qa',
      question: 'How do your emotions help or hinder your role as a leader?',
      answer: [
        "My emotions can help me and also hinder me as a leader. On the one hand, they help me because I am empathetic and I try to take things with humor, so I can understand the situation of others and they don't see me as a threat. On the other hand, they can hinder me when I get angry, because I say things in a bad way, like when I got angry about the part I had to do in a group project because I thought I had to work more than the rest.",
      ],
    },
  ],

  projected: [
    {
      kind: 'prompt',
      text: 'Identify three people (e.g. friends, coworkers, colleagues, family members) from whom you feel comfortable asking for feedback about yourself and you think they know you well. Ask each of these individuals to do the following:',
      bullets: [
        'Think of a time or situation when they saw you at your best',
        'Tell a brief story about what you were doing',
        'Describe why you were performing well in this situation',
        'Identify your weaknesses',
      ],
    },
    {
      kind: 'qa',
      question:
        'From the answers the individuals gave to the thee first points, identify two or three recurring themes. These themes represent your strengths. Are the strengths others identified about you consistent with your perceived strengths as a leader in section 3? In what areas your perceptions about your strengths are similar to or different from those of others? Are the weaknesses others identified about you consistent with your perceived weaknesses as a leader? Reflect on how different is your self-image from the image you project on others.',
      answer: [
        'From the answers that my boyfriend, my sister and my mother gave, I can identify three recurring themes that represent my strengths:',
        {
          label: 'Organization and planning:',
          text: 'My boyfriend and my sister mentioned that I am very good at organizing things. My boyfriend said that when we have to organize a trip I am the best person to do it, because I spend days looking for the best routes, hotels and restaurants. My sister said that I have a great capacity for organization and that I always have everything under control.',
        },
        {
          label: 'Perseverance and high standards:',
          text: 'They said that I always give my best and that I always achieve my goals. My mother said that I am very constant and demanding in all aspects of my life.',
        },
        {
          label: 'Caring about others:',
          text: 'My sister said that I am empathetic and that I care about the people around me having the best experience possible, like when we went to a concert and I took care of her and made sure that everything went well.',
        },
        'My mother also highlighted my initiative, because I decided to go to Madrid alone and I managed well away from my family and friends.',
        "The strengths that others identified are partly consistent with my perceived strengths in section 3. We agree that I care about others and help them, but I didn't mention organization, even though my Belbin (Completer Finisher) and HIGH5 (Time Keeper) results show it. The biggest difference is perseverance: I saw it as something I needed to improve, but others see it as one of my strengths.",
        "The weaknesses that others identified are only partly consistent with mine. In section 3 I said that my main weakness is controlling my emotions when I get angry. However, the three of them agreed on a different weakness: I am too perfectionist and demanding with myself, so I get stressed and overthink before making decisions and even after making them. I hadn't thought about this, but I agree with them, and it also matches my low score in self-assurance in the Leadership Traits Questionnaire.",
        'In general, I think my self-image is more negative than the image I project on others. In the Leadership Traits Questionnaire, my boyfriend and my mother rated me higher than I rated myself in most traits, like communication, self-confidence, determination and trustworthiness. This makes me think that I undervalue myself, and that I should trust more in my own abilities.',
      ],
    },
  ],

  context: [
    {
      kind: 'qa',
      question:
        'What situations/context have favoured your emergence as a leader? If you haven’t emerged yet, what context/situation do you think will favour your emergence as a leader? What characteristics should your followers have? According to the Goleman Leadership Style Questionnaire, in what situations your style work best?',
      answer: [
        'The situations that have favoured my emergence as a leader are when we had a project to do and I saw that nobody was saying anything. In those situations I made a group and proposed to start, divide the tasks and set a deadline.',
        "I think my followers should be creative people, because I work better with people who make me feel that I won't have to give too much of myself. On the other hand, I find it harder to work with people without initiative, because I feel that I will have to do everything myself.",
        "According to the Goleman Leadership Style Questionnaire, my democratic style works best in personal situations, when I have to understand someone's situation, and also when the team is competent and we have to reach an agreement together.",
      ],
    },
  ],

  aspirational: [
    { kind: 'prompt', text: '“My best possible selves as a leader”. Adapted from Laura King (2001)' },
    {
      kind: 'qa',
      question:
        'What kind of leader you want to become? Think of yourself in the future in the workplace. Imagine that everything has gone as well as it could be.',
      answer: ['I would like to be the type of leader that everyone trusts and that is an example for others.'],
    },
    {
      kind: 'qa',
      question: 'How do you visualise in the future? Doing what?',
      answer: [
        'In the future I see myself working as the manager of a hotel, I would like it to be in a paradise place full of nature. My day to day would be controlling that everything goes well and enjoying what I do.',
      ],
    },
    { kind: 'photo', photo: 'island-resort' },
    {
      kind: 'qa',
      question: 'What objectives can you set from this visualisation? How can you achieve them?',
      answer: [
        'From this visualisation, the objectives I can set are to learn more languages, improve my self-confidence, control my emotions and focus on my goal.',
        'To achieve them, I could take language courses or go abroad, take on more responsibility in group projects and at work to gain confidence, take some time before reacting when I get angry, and set small goals with deadlines to stay focused.',
      ],
    },
  ],

  teams: [
    {
      kind: 'prompt',
      text: 'Based on your results on Belbin Self-Perception Inventory, the team roles that other members in your team allocated to you from observation of your behaviours and skills, and the Belbin roles of the other members in your team for the presentation assignment in this course:',
    },
    {
      kind: 'qa',
      question:
        'According to the Self-Perception Inventory, what are your top prominent team roles (2-3), your Manageable team roles and the Least Preferred Roles?',
      answer: [
        'According to the Self-Perception Inventory, my top prominent team roles are Shaper, with 11 points, and Completer Finisher, with 10 points. My manageable team roles are Implementer, Resource Investigator and Specialist, with 9 points each, and Team Worker, with 8 points. Finally, my least preferred roles are Coordinator and Monitor Evaluator, with 7 points each, and Plant, with 0 points.',
      ],
    },
    { kind: 'figure', figure: 'belbin' },
    {
      kind: 'qa',
      question: 'How can you manage the weaknesses that are the flipside of strengths of your prominent team roles?',
      answer: [
        'The weaknesses that are the flipside of my strengths are, as a Shaper, that I can be impatient and say things in a bad way when I feel pressure, like when I got angry because I thought I had to work more than the rest. As a Completer Finisher, I find it hard to delegate and I prefer to do things myself so that they turn out well.',
        'To manage these weaknesses, I would try to take some time before answering when I get angry, and ask people how they are doing before pressuring them, thinking that there has to be a reason and not that it is because of laziness. I would also try to trust others more and let them do their part, instead of doing it myself.',
      ],
    },
    {
      kind: 'qa',
      question:
        'According to the other members in your group, what team roles have you played in this group? Does how you see yourself match how others see you?',
      answer: [
        "I couldn't attend the session where my group assigned the team roles, so they didn't allocate any role to me. However, based on my behaviour in the group, I think they would see me as a Shaper, because I usually take the initiative to start and set deadlines, and as a Completer Finisher, because I care about delivering on time. This would match how I see myself in the Self-Perception Inventory.",
      ],
    },
    {
      kind: 'qa',
      question:
        'Assess the composition of your team. According to Belbin’s Team Theory, What would you change as a leader to make it more effective? What are the strengths and weaknesses of the group in terms of Belbin roles composition?',
      answer: [
        'Our team has five members, but I only know the roles of two of us. I am a Shaper and a Completer Finisher, and the other leader is a Completer Finisher and an Implementer.',
        'I think our strength was that each person did their own part and we helped each other with what we needed. Our weakness was that we lacked more ideas, involvement and feeling more united.',
        'As a leader, what I would change is trying to agree on a common idea and doing the work more together.',
      ],
    },
    {
      kind: 'qa',
      question:
        'How can you as a leader utilize the unique talents of different group members? Have you explored these talents?',
      answer: [
        'As a leader, I can use the unique talents of the different group members by giving each person the tasks that fit their role best. For example, one of my classmates is a Completer Finisher and an Implementer, so he could be in charge of turning our ideas into actions and checking the final details before we deliver the project. As a Shaper, I could take the initiative to start, divide the tasks and set the deadlines, and I could let the others contribute in the areas where they are better than me.',
        "To be honest, I haven't explored these talents much. Before this activity, I knew more or less what each person was good at, but I didn't think about it when we divided the tasks. Now that I know the roles, I would try to ask each person what they prefer to do and divide the work according to their strengths.",
      ],
    },
    { kind: 'prompt', text: 'Based on your reflection on your experience with this group.' },
    {
      kind: 'qa',
      question: 'Did you work as a team or as group? Justify.',
      answer: [
        'I think we worked more as a group than as a team, because each person did their own part separately. However, we talked about it together, so in some moments we also worked as a team.',
      ],
    },
    {
      kind: 'qa',
      question:
        'Who was the leader in this group? What signs have you taken into account to identify him/her? Was a formal or an informal leader? Why?',
      answer: [
        'The leaders in this group were another classmate and I. The signs I took into account were that we organized the work, reviewed the tasks that the others had done and proposed changes. We were informal leaders, because nobody chose us, we just took that role naturally.',
      ],
    },
    {
      kind: 'qa',
      question: 'Did you consider yourself as a leader within this group? Why?',
      answer: [
        'Yes, I considered myself a leader because I felt that the rest of the group was more distracted, and I had to take the reins to be able to finish on time and make sure that everything made sense.',
      ],
    },
    {
      kind: 'qa',
      question: 'What were some of the positive and negative norms of this group?',
      answer: [
        'Some of the positive norms of this group were that we commented on the work together and that everyone knew the topic well. On the other hand, some of the negative norms were that we did some things in a hurry, and that some members were distracted or not very interested.',
      ],
    },
    {
      kind: 'qa',
      question: 'Have you ever experienced cohesiveness in a group? Discuss.',
      answer: [
        "I don't think I have experienced cohesiveness in a group at university, because the way we work is usually always the same: we divide the work and each person does their own part.",
      ],
    },
    {
      kind: 'qa',
      question:
        'How would you evaluate, on a scale from 1 (low) to 5 (high), the cohesiveness of this group? Justify your score.',
      answer: [
        'I would give it a 3. We commented on the work together and we managed to finish it, but each person did their own part separately and some members were distracted or not very interested, so we were not a very united group.',
      ],
    },
    {
      kind: 'qa',
      question: 'How did the leader reward group members for achieving results?',
      answer: ['We congratulated the other members when the work was finished and things went well.'],
    },
    {
      kind: 'qa',
      question: 'Is rewarding or praising others something that would come easily for you as a leader?',
      answer: [
        "It depends on the person. If I don't have much trust with someone, maybe I feel embarrassed, but if I dare to do it, I congratulate them.",
      ],
    },
    {
      kind: 'qa',
      question:
        'Establishing a constructive and trust climate demand that the leader be a role model for how group members should act. What three values are important to you in a group? How would you demonstrate these values to group members?',
      answer: [
        'The three values that are important to me in a group are empathy, justice and respect. I would demonstrate empathy by understanding the situation of each person and helping as much as possible. I would demonstrate justice by dividing the tasks fairly. And I would demonstrate respect by giving my opinion while respecting the opinions of the rest and accepting them.',
      ],
    },
    {
      kind: 'qa',
      question: 'Do you think you hold any stereotype about others? In what way do these affect your leadership?',
      answer: ['Yes, I usually think that people are lazy, and this affects my leadership when I have to delegate tasks.'],
    },
    {
      kind: 'qa',
      question: 'In what ways have you tried to make individuals who are different from the group feel a part of it?',
      answer: ['I have tried to make them feel part of the group by asking for their opinion and defending it.'],
    },
    {
      kind: 'qa',
      question:
        'Did you feel included in your group? How? Using a personal example, discuss a time when you were in a group when you felt excluded. Why did you feel excluded?',
      answer: [
        "I didn't feel completely included in this group. I wasn't very interested in the topic we chose, and the other members are friends with each other and I am not. I felt excluded more because of what I felt than because of what they did. Maybe I didn't do my part either, and I moved away from the group myself.",
      ],
    },
    {
      kind: 'qa',
      question:
        'Did conflict arise in your group? Describe the conflict using the different elements of the conflict definition_struggle, interdependence, feelings and differences. What was the content dimension of the conflict? And the relational dimension?',
      answer: [
        'Yes, a conflict arose in our group. When I saw the part that I had to do, I got angry because I thought that I had to work more than the rest, and I said it in a bad way through WhatsApp, where it could sound even worse than it was.',
        { label: 'Struggle:', text: 'the conflict was expressed when I complained about my part in the WhatsApp group.' },
        {
          label: 'Interdependence:',
          text: "we all depended on each other, because we needed everyone's part to finish the project and we would all get the same grade.",
        },
        { label: 'Feelings:', text: 'I felt angry at first and then bad for getting angry, and the others could feel attacked.' },
        { label: 'Differences:', text: 'I thought that the division of the tasks was unfair, while the others thought it was fair.' },
        "The content dimension of the conflict was the division of the tasks, because I thought that my part was bigger than the others'. The relational dimension was the way I said it, because it sounded like an attack and could affect the relationship and the trust between us, especially because the other members are friends with each other and I am not.",
      ],
    },
    {
      kind: 'qa',
      question: 'How did you manage it?',
      answer: [
        "The others reacted by offering to help me with my part and trying to calm me down. Then I apologized and told them that I didn't want it to sound like that. Later, I realized that my part was fine and I told them that I had been wrong.",
      ],
    },
  ],

  ethics: [
    {
      kind: 'qa',
      question:
        'What core values best explain the ethics of your own leadership? Are your comfortable talking about these values with others?',
      answer: [
        "The core values that best explain the ethics of my leadership are empathy, justice and respect. It is hard for me to talk about these values with people I don't trust, although I usually say what I think.",
      ],
    },
    {
      kind: 'qa',
      question:
        'If you were to try to become a more ethical leader, what specific changes should you make in your leadership?',
      answer: [
        'If I tried to become a more ethical leader, I would try not to judge people without asking, thinking that there has to be a reason and not thinking that it is because of laziness. I would also try to say things in a good way, even when I get angry.',
      ],
    },
    {
      kind: 'qa',
      question:
        'Identify from your experience a destructive leader. Identify one characteristic about this leader that made you feel uncomfortable.',
      answer: [
        "From my experience, I identify a destructive leader who didn't treat everyone the same way and who shouted without listening. What made me feel more uncomfortable was that she didn't treat everyone equally.",
      ],
    },
    {
      kind: 'qa',
      question: 'From your vantage point, how would you describe the way followers responded to this destructive leader?',
      answer: ['From my vantage point, the followers complained behind her back and obeyed out of fear.'],
    },
    {
      kind: 'qa',
      question:
        'The next time you are in a context where a leader is acting destructively toward followers, what will you do to stop the abuse.',
      answer: [
        'It depends on the situation, but if I can afford it, I would tell the leader what I think in a respectful way, and I would talk with the person affected about what I think of the situation.',
      ],
    },
  ],

  'me-as-a-leader': [
    {
      kind: 'qa',
      question:
        'Based on the responses to all the questions and your own reflection, describe yourself as a leader in the physical or online portfolio. For the online portfolio you can use wordpress, blogger or wix supports.',
      answer: [
        'I would say that I am a leader who focuses on getting things done. Even though at first that is the only thing I care about, later I stop to think about the people and I try to make them feel good and important.',
        "I think my biggest strength is moving the work forward no matter how hard it is, and taking all the opinions into account. I know that I don't know everything and that I still have a lot to learn.",
        'My biggest weakness would be my lack of self-confidence. I need to believe that I can do it and trust my own judgement more. Even though I seem confident and decisive, I feel that I do everything wrong, especially when I have to give a presentation.',
        'What surprised me the most is how people see me. In the end, their opinions made me realise that people see me differently from how I see myself.',
        'In the future, I would like to be a leader that people can trust, who knows what they are doing, and with whom you can give your opinion without fear and be listened to.',
      ],
    },
  ],
};
