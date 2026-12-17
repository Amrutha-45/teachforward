// EDIT ME: program content. Sessions below are SAMPLES until the real plan is confirmed.
import { TBA } from './site';

// "id" is saved in the database with each registration. Do not change an id after registrations arrive.
export const SESSIONS = [
  { id: 'digital-classroom', title: 'Digital Classroom Essentials', level: 'Beginner',
    summary: 'Set up and organise everyday digital tools for lessons and communication.',
    topics: ['Online classroom setup', 'Sharing materials', 'Digital etiquette and safety'] },
  { id: 'ai-for-teachers', title: 'AI Tools for Teachers', level: 'Beginner to intermediate',
    summary: 'Use AI assistants responsibly for lesson planning and resource drafts.',
    topics: ['Writing useful prompts', 'Checking AI output', 'Privacy and academic honesty'] },
  { id: 'interactive-lessons', title: 'Interactive Lesson Design', level: 'Intermediate',
    summary: 'Build lessons that get students responding, discussing and creating.',
    topics: ['Live polls and quizzes', 'Visual presentations', 'Group activities'] },
  { id: 'digital-assessment', title: 'Digital Assessment and Feedback', level: 'Intermediate',
    summary: 'Design quick checks for understanding and give timely feedback.',
    topics: ['Online quizzes', 'Rubrics', 'Reading results to plan teaching'] },
].map((s) => ({ ...s, date: TBA, time: TBA, duration: TBA, mode: TBA }));

export const sessionTitle = (id) => SESSIONS.find((s) => s.id === id)?.title ?? id;

export const BENEFITS = [
  { icon: 'chip', title: 'Technology knowledge', text: 'Understand the tools shaping today’s classrooms and choose the right one for a task.' },
  { icon: 'lesson', title: 'Improved teaching methods', text: 'Try practical approaches that make lessons clearer and more participatory.' },
  { icon: 'screen', title: 'Digital teaching skills', text: 'Grow confidence in creating, sharing and assessing learning online.' },
  { icon: 'growth', title: 'Professional development', text: 'Make steady progress as an educator with focused, relevant sessions.' },
  { icon: 'people', title: 'Collaboration with educators', text: 'Exchange ideas and solve common challenges with fellow teachers.' },
];

export const METHODS = [
  { title: 'Guided demonstrations', text: 'See a tool used on a real teaching task before trying it.' },
  { title: 'Hands-on practice', text: 'Work through short activities on your own device.' },
  { title: 'Peer discussion', text: 'Share what would work in your classroom and what would not.' },
  { title: 'Reflection and planning', text: 'Leave with one idea you can try in your next lesson.' },
];

// Trainer placeholders only. Replace with real, confirmed people.
export const TRAINERS = [1, 2, 3, 4].map((n) => ({
  id: n, name: `Trainer ${n} – ${TBA}`, area: SESSIONS[n - 1].title,
  qualification: '[Qualification placeholder]', experience: '[Experience placeholder]', photo: '',
}));

export const FAQS = [
  { q: 'How do I register?', a: 'Open the Register page, fill in your details, choose a session and submit. A confirmation message appears once your registration has been saved.' },
  { q: 'Does submitting the form guarantee my seat?', a: 'A new registration is marked as pending. The confirmation process and seat limits are To Be Announced.' },
  { q: 'Is there a registration fee?', a: `${TBA}.` },
  { q: 'Who is eligible to attend?', a: 'The program is designed for teachers and educators. Detailed eligibility rules are To Be Announced.' },
  { q: 'When are the sessions held?', a: `${TBA}.` },
  { q: 'Can I register for more than one session?', a: 'You can submit one registration for each session. Any limit on the number of sessions is To Be Announced.' },
  { q: 'Will I receive a certificate?', a: `${TBA}.` },
  { q: 'Will sessions be online or in person?', a: `${TBA}.` },
  { q: 'Do I need to bring a laptop?', a: `${TBA}.` },
];
