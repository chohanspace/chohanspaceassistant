export type Project = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  dataAiHint: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: 'orbital-station-alpha',
    title: 'Orbital Station Alpha',
    description: 'A cutting-edge orbital station for advanced scientific research.',
    longDescription: 'Orbital Station Alpha is a modular space station in Low Earth Orbit. It serves as a microgravity research laboratory where an international crew of six conducts experiments in biology, human biology, physics, astronomy, and meteorology.',
    image: 'https://picsum.photos/seed/space-station/600/400',
    dataAiHint: 'space station',
    tags: ['Space Stations', 'Research', 'Engineering'],
  },
  {
    slug: 'mars-rover-curiosity-ii',
    title: 'Mars Rover "Curiosity II"',
    description: 'An autonomous rover exploring the Martian surface.',
    longDescription: 'Curiosity II is our most advanced Mars rover yet. It is designed to explore Gale Crater on Mars as part of NASA\'s Mars Science Laboratory mission (MSL). The rover\'s goals include an investigation of the Martian climate and geology; assessment of whether the selected field site inside Gale has ever offered environmental conditions favorable for microbial life, including investigation of the role of water; and planetary habitability studies in preparation for human exploration.',
    image: 'https://picsum.photos/seed/mars-rover/600/400',
    dataAiHint: 'mars rover',
    tags: ['Robotics', 'Exploration', 'Mars'],
  },
  {
    slug: 'exoplanet-hunter-satellite',
    title: 'Exoplanet Hunter Satellite',
    description: 'A space telescope designed to discover Earth-sized exoplanets.',
    longDescription: 'The Exoplanet Hunter is a space telescope designed to discover Earth-sized exoplanets orbiting other stars. The mission will survey 200,000 of the brightest stars near the sun to search for transiting exoplanets. It will be able to study the mass, size, density and orbit of a large cohort of small planets, including a sample of rocky planets in the habitable zones of their host stars.',
    image: 'https://picsum.photos/seed/satellite/600/400',
    dataAiHint: 'satellite space',
    tags: ['Telescopes', 'Astronomy', 'Exoplanets'],
  },
  {
    slug: 'deep-space-comms-array',
    title: 'Deep Space Comms Array',
    description: 'Next-gen communication network for interplanetary missions.',
    longDescription: 'The Deep Space Communications Array is a network of giant radio antennas that supports interplanetary spacecraft missions, plus a few that orbit Earth. The network also provides radar and radio astronomy observations that improve our understanding of the solar system and the larger universe.',
    image: 'https://picsum.photos/seed/comms-array/600/400',
    dataAiHint: 'radio telescope',
    tags: ['Communication', 'Infrastructure', 'Deep Space'],
  },
    {
    slug: 'asteroid-mining-prototype',
    title: 'Asteroid Mining Prototype',
    description: 'A prototype craft for testing resource extraction from near-earth asteroids.',
    longDescription: 'The Asteroid Mining Prototype is a small, autonomous spacecraft designed to test the feasibility of extracting water and precious metals from asteroids. This mission is a crucial first step towards building an in-space economy and enabling long-duration human presence beyond Earth.',
    image: 'https://picsum.photos/seed/asteroid-mining/600/400',
    dataAiHint: 'asteroid mining',
    tags: ['Mining', 'Robotics', 'Resources'],
  },
  {
    slug: 'lunar-gateway-module',
    title: 'Lunar Gateway Module',
    description: 'A habitable module for the upcoming Lunar Gateway station.',
    longDescription: 'As a key partner in the international Artemis program, Chohan Space is developing a critical habitat module for the Lunar Gateway. This module will provide living quarters, life support, and a research lab for astronauts orbiting the Moon, serving as a stepping stone for missions to the lunar surface and Mars.',
    image: 'https://picsum.photos/seed/lunar-gateway/600/400',
    dataAiHint: 'moon base',
    tags: ['Lunar', 'Habitat', 'Artemis Program'],
  },
];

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
