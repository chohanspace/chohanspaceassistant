export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  dataAiHint: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: 'Dr. Alistair Chohan',
    role: 'Founder & Chief Visionary',
    bio: 'With a PhD in Aerospace Engineering, Dr. Chohan leads the company with a passion for pushing the boundaries of exploration.',
    avatar: 'https://picsum.photos/seed/alistair/200/200',
    dataAiHint: 'male CEO',
  },
  {
    name: 'Dr. Evelyn Reed',
    role: 'Chief Scientist',
    bio: 'Lead researcher in astrophysics and mission planning. Dr. Reed\'s work is critical to the success of our deep space ventures.',
    avatar: 'https://picsum.photos/seed/evelyn/200/200',
    dataAiHint: 'female scientist',
  },
  {
    name: 'Jax Carter',
    role: 'Head of Engineering',
    bio: 'An expert in spacecraft design and robotics, Jax turns theoretical concepts into functional, mission-ready hardware.',
    avatar: 'https://picsum.photos/seed/jax/200/200',
    dataAiHint: 'male engineer',
  },
  {
    name: 'Lena Petrova',
    role: 'Director of Operations',
    bio: 'Lena oversees all mission operations, ensuring every launch, trajectory, and landing is executed with precision.',
    avatar: 'https://picsum.photos/seed/lena/200/200',
    dataAiHint: 'female director',
  },
];

export type BlogPost = {
  slug: string;
  id: string;
  title: string;
  summary: string;
  content: string;
  author: string;
  date: string;
  image: string;
  dataAiHint: string;
};
