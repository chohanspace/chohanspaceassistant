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
  title: string;
  summary: string;
  content: string;
  author: string;
  date: string;
  image: string;
  dataAiHint: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'future-of-space-travel',
    title: 'The Future of Interstellar Travel',
    summary: 'Exploring the theoretical physics and engineering challenges behind reaching for the stars.',
    content: 'The dream of interstellar travel has captivated humanity for generations. While we have sent probes beyond our solar system, the challenges of sending humans to other stars are immense. This article delves into the potential propulsion systems, such as fusion rockets and solar sails, and the life support systems required for multi-generational voyages. We also discuss the profound philosophical and ethical questions that arise when we consider becoming a multi-planetary species.',
    author: 'Dr. Evelyn Reed',
    date: '2024-07-15',
    image: 'https://picsum.photos/seed/interstellar/800/400',
    dataAiHint: 'galaxy stars',
  },
  {
    slug: 'building-on-mars',
    title: 'Building on Mars: Materials and Methods',
    summary: 'How can we use Martian resources to build sustainable habitats? We explore the science of in-situ resource utilization.',
    content: 'Establishing a permanent human presence on Mars will require us to "live off the land." This concept, known as In-Situ Resource Utilization (ISRU), is at the core of our research. We are developing techniques to extract water from Martian soil, produce oxygen from the thin atmosphere, and create building materials from regolith. This post details our latest experiments in creating "Martian concrete" and 3D-printing habitat structures.',
    author: 'Jax Carter',
    date: '2024-06-28',
    image: 'https://picsum.photos/seed/mars-habitat/800/400',
    dataAiHint: 'mars colony',
  },
  {
    slug: 'ai-in-space-exploration',
    title: 'The Role of AI in Autonomous Space Exploration',
    summary: 'AI is not just a tool; it\'s our partner in discovery. Learn how AI is piloting rovers and analyzing data from distant worlds.',
    content: 'As our missions venture farther from Earth, real-time human control becomes impossible due to communication delays. This is where Artificial Intelligence becomes essential. Our AI systems pilot rovers across hazardous terrain, make autonomous decisions about which scientific targets to investigate, and sift through mountains of data to identify phenomena that human eyes might miss. This article explores the symbiotic relationship between human scientists and their AI explorer partners.',
    author: 'Lena Petrova',
    date: '2024-05-19',
    image: 'https://picsum.photos/seed/ai-space/800/400',
    dataAiHint: 'robot arm',
  },
];
