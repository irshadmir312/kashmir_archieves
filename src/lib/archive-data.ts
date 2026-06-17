/**
 * Fallback data used when Directus CMS is not configured.
 * This ensures the site always has rich content for demonstration.
 */
import type { Book, Academia, Video, CultureArt } from './directus';

export const FALLBACK_BOOKS: Book[] = [
  { id: '1', title: 'Architect of Kashmir in the Aftermath of Partition', author: 'Shah Alam', year: 2018, category: 'History', language: 'English', slug: 'architect-of-kashmir', pdf_url: '#', cover_url: '/book1.jpg' },
  { id: '2', title: 'Kashmiri Conflict: India, Pakistan and the Unending War', author: 'Victoria Schofield', year: 2010, category: 'Politics', language: 'English', slug: 'kashmiri-conflict', pdf_url: '#', cover_url: '/book2.jpg' },
  { id: '3', title: 'Kashmir: The Untrodden History', author: 'Christopher Snedden', year: 2012, category: 'History', language: 'English', slug: 'kashmir-untrodden', pdf_url: '#', cover_url: '/book3.jpg' },
  { id: '4', title: 'Resist the Disappeared: Military Occupation in Jammu & Kashmir', author: 'Various Authors', year: 2019, category: 'Human Rights', language: 'English', slug: 'resist-disappeared', pdf_url: '#', cover_url: '/book4.jpg' },
  { id: '5', title: 'Poor Growth: A Book of Critical Studies', author: 'Ed. Various', year: 2015, category: 'Politics', language: 'English', slug: 'poor-growth', pdf_url: '#', cover_url: '/book5.jpg' },
  { id: '6', title: 'Colonizing Kashmir: Street Building and Indian Occupation', author: 'Hafsa Kanjwal', year: 2023, category: 'Politics', language: 'English', slug: 'colonizing-kashmir', pdf_url: '#', cover_url: '/book6.jpg' },
  { id: '7', title: 'Belgrave Handbook of New Directions in International Studies', author: 'Ed. Haley et al.', year: 2017, category: 'Politics', language: 'English', slug: 'belgrave-handbook', pdf_url: '#', cover_url: '/book7.jpg' },
  { id: '8', title: 'Kashmir: Exposing the Myth Behind the Narrative', author: 'Khalid Ahmed', year: 2019, category: 'History', language: 'English', slug: 'exposing-myth', pdf_url: '#', cover_url: '/book8.jpg' },
  { id: '9', title: 'The Kashmir Dispute: 1947–2012', author: 'A.G. Noorani', year: 2013, category: 'Politics', language: 'English', slug: 'kashmir-dispute', pdf_url: '#', cover_url: null },
  { id: '10', title: 'Curfewed Night: A Frontline Memoir of Life in Kashmir', author: 'Basharat Peer', year: 2010, category: 'Memoir', language: 'English', slug: 'curfewed-night', pdf_url: '#', cover_url: null },
  { id: '11', title: 'Our Moon Has Blood Clots', author: 'Rahul Pandita', year: 2013, category: 'Memoir', language: 'English', slug: 'moon-blood-clots', pdf_url: '#', cover_url: null },
  { id: '12', title: 'The Meadow: Kashmir 1995 — Where the Past Began', author: 'Adrian Levy & Cathy Scott-Clark', year: 2012, category: 'History', language: 'English', slug: 'the-meadow', pdf_url: '#', cover_url: null },
];

export const FALLBACK_ACADEMIA: Academia[] = [
  { id: '1', title: 'The Kashmir Conflict: A Legal Analysis of Self-Determination', author: 'Dr. Amina Khan', year: 2021, discipline: 'Law', language: 'English', pdf_url: '#' },
  { id: '2', title: 'Ethnographic Perspectives on Kashmiri Identity', author: 'Prof. Rajesh Sharma', year: 2019, discipline: 'Anthropology', language: 'English', pdf_url: '#' },
  { id: '3', title: 'Human Rights Violations in Kashmir: A Documentation Study', author: 'Research Collective', year: 2020, discipline: 'Human Rights', language: 'English', pdf_url: '#' },
  { id: '4', title: 'The Political Economy of Kashmir Under Occupation', author: 'Dr. Yasir Altaf', year: 2022, discipline: 'Political Science', language: 'English', pdf_url: '#' },
  { id: '5', title: 'Memory and Trauma: Oral Histories from the Valley', author: 'Dr. Farah Qadri', year: 2021, discipline: 'Sociology', language: 'English', pdf_url: '#' },
  { id: '6', title: 'Historical Formation of the Kashmir Dispute', author: 'Prof. Irfan Habib', year: 2018, discipline: 'History', language: 'English', pdf_url: '#' },
  { id: '7', title: 'Article 370: Constitutional Analysis and Abrogation', author: 'Legal Scholars Group', year: 2020, discipline: 'Law', language: 'English', pdf_url: '#' },
  { id: '8', title: 'Cultural Heritage and Displacement in Kashmir', author: 'Dr. Saima Bhat', year: 2022, discipline: 'Anthropology', language: 'English', pdf_url: '#' },
  { id: '9', title: 'Media Narratives and the Kashmir Conflict', author: 'Prof. Arvind Rajagopal', year: 2019, discipline: 'Sociology', language: 'English', pdf_url: '#' },
  { id: '10', title: 'The Geopolitics of South Asia: Kashmir as Flashpoint', author: 'Dr. Daniel Jacob', year: 2021, discipline: 'Political Science', language: 'English', pdf_url: '#' },
  { id: '11', title: 'Forced Disappearances: A Human Rights Report', author: 'APDP Research', year: 2020, discipline: 'Human Rights', language: 'English', pdf_url: '#' },
  { id: '12', title: 'The Princely State of Jammu & Kashmir: A Historical Study', author: 'Prof. Chitralekha Zutshi', year: 2017, discipline: 'History', language: 'English', pdf_url: '#' },
];

export const FALLBACK_VIDEOS: Video[] = [
  { id: '1', title: 'Kashmir: The Forgotten Conflict', source: 'Al Jazeera English', category: 'Documentary', duration_min: 48, year: 2023, external_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', thumbnail_url: null },
  { id: '2', title: 'Life Under Article 370', source: 'BBC News', category: 'News', duration_min: 22, year: 2019, external_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', thumbnail_url: null },
  { id: '3', title: 'Missing Persons of Kashmir', source: 'DW Documentary', category: 'Documentary', duration_min: 35, year: 2021, external_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', thumbnail_url: null },
  { id: '4', title: 'The Valley: A Film About Kashmir', source: 'Independent Film', category: 'Film', duration_min: 92, year: 2020, external_url: '#', thumbnail_url: null },
  { id: '5', title: 'Kashmir Under Siege', source: 'VICE News', category: 'Documentary', duration_min: 28, year: 2022, external_url: '#', thumbnail_url: null },
  { id: '6', title: 'Inside Srinagar: Life in the Valley', source: 'TRT World', category: 'News', duration_min: 26, year: 2023, external_url: '#', thumbnail_url: null },
  { id: '7', title: 'The Kashmir Files: A Documentary', source: 'Independent', category: 'Documentary', duration_min: 67, year: 2021, external_url: '#', thumbnail_url: null },
  { id: '8', title: 'Voices from Kashmir: Oral Histories', source: 'Al Jazeera', category: 'Documentary', duration_min: 44, year: 2022, external_url: '#', thumbnail_url: null },
  { id: '9', title: 'Kashmir: A Region Divided', source: 'BBC', category: 'News', duration_min: 30, year: 2020, external_url: '#', thumbnail_url: null },
];

export const FALLBACK_CULTURE: CultureArt[] = [
  { id: '1', title: 'The Sufi Traditions of Kashmir', excerpt: 'Exploring the rich Sufi heritage that has shaped Kashmiri spiritual and cultural life for centuries, from the arrival of Sufi saints to their enduring influence on art, music, and poetry.', cover_url: '/hero1.jpg', body: null, year: 2023 },
  { id: '2', title: 'Traditional Kashmiri Handicrafts', excerpt: 'A visual journey through the intricate world of Pashmina, carpets, papier-mâché, and woodwork — crafts that have defined Kashmiri artistry for generations.', cover_url: '/hero2.jpg', body: null, year: 2022 },
  { id: '3', title: 'Wular Lake: Life on the Water', excerpt: 'Documenting the communities, livelihoods, and ecological challenges surrounding one of Asia\'s largest freshwater lakes in the Kashmir Valley.', cover_url: '/hero3.jpg', body: null, year: 2023 },
  { id: '4', title: 'The Architecture of Old Srinagar', excerpt: 'A photographic survey of the traditional wooden architecture, zanaana khana, and lattice work that defines the old city of Srinagar.', cover_url: '/hero4.jpg', body: null, year: 2021 },
  { id: '5', title: 'Kashmiri Cuisine: A Culinary Heritage', excerpt: 'From Wazwan to Noon Chai — the stories, rituals, and recipes behind Kashmir\'s distinctive culinary traditions.', cover_url: '/hero5.jpg', body: null, year: 2022 },
  { id: '6', title: 'The Meshedari: Kashmir\'s Traditional Music', excerpt: 'Preserving the sounds of Sufiana Kalam and the classical music traditions that echo through the Valley\'s shrines and homes.', cover_url: '/hero1.jpg', body: null, year: 2020 },
];
