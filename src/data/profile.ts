// Everything the pages say about me. Edit here, not in the pages.
import admissions from '../assets/img/admissions.png';
import hostels from '../assets/img/hostels.png';
import apex from '../assets/img/apex.png';
import esp32 from '../assets/img/esp32.jpg';
import type { ImageMetadata } from 'astro';

export const site = {
  name: 'Ajmal Roshan',
  domain: 'ajmalroshan.dev',
  url: 'https://ajmalroshan.dev',
  email: 'ajuaju0483@gmail.com',
  github: 'ajuroshan',
  linkedin: 'ajuroshan',
  city: 'Kochi',
  country: 'India',
  description:
    'Ajmal Roshan is a backend engineer in Kochi. He builds web systems, small automation tools and the occasional embedded project.',
  tagline: 'Backend engineer in Kochi. Web systems, automation, and some embedded work.',
};


export type Project = {
  slug: string;
  name: string;
  kind: string;
  year: number;
  group: 'University' | 'Hardware' | 'Tools';
  url?: string;
  repo?: string;
  summary: string;
  body: string;
  stack: string[];
  image?: ImageMetadata;
  imageAlt?: string;
  imageCredit?: string;
};

export const groupIcon = (g: Project['group']) => (g === 'University' ? 'globe' : g === 'Hardware' ? 'flag' : 'wrench');

export const projects: Project[] = [
  {
    slug: 'admissions',
    name: 'CUSAT admissions',
    kind: 'University system',
    year: 2024,
    group: 'University',
    url: 'https://fyugp.cusat.ac.in',
    summary: `The admissions portal for CUSAT's four-year undergraduate programmes.`,
    body: `Replaced paper forms across eight departments with a single application flow. Around ten thousand applicants use it each season, with most of the load arriving in the hour after results are published.`,
    stack: ['Django', 'PostgreSQL', 'Docker'],
    image: admissions,
    imageAlt: 'The admissions site with the university crest and an Apply for Admission button',
  },
  {
    slug: 'hostels',
    name: 'Hostel allotment',
    kind: 'University system',
    year: 2024,
    group: 'University',
    url: 'https://hostels.cusat.ac.in',
    summary: `Allocates hostel rooms to around three thousand students.`,
    body: `Rooms are allotted by a ranked rule set, with distance from home as the main criterion, instead of first-come at the office. Wardens see the same ranking students do.`,
    stack: ['Django', 'PostgreSQL'],
    image: hostels,
    imageAlt: 'The Central Office for University Hostels site',
  },
  {
    slug: 'messy',
    name: 'Messy',
    kind: 'Mess billing',
    year: 2024,
    group: 'University',
    repo: 'https://github.com/ajuroshan/messy',
    summary: `Tracks meals in the hostel mess and generates monthly bills.`,
    body: `Started for one hostel and later adopted by others on campus. Still maintained.`,
    stack: ['Django', 'SQLite'],
  },
  {
    slug: 'rideloop',
    name: 'rideloop',
    kind: 'Telemetry logger',
    year: 2026,
    group: 'Hardware',
    repo: 'https://github.com/ajuroshan/rideloop',
    summary: `An ESP32-S3 data logger for GPS and IMU data.`,
    body: `Logs position, speed and orientation to an SD card and streams the same data over WebSocket to a phone. Logging does not depend on the phone staying connected.`,
    stack: ['C++', 'ESP32-S3'],
    image: esp32,
    imageAlt: 'An ESP32 development board, close up',
    imageCredit: '"ESP32 Dev Board" by Edwiyanto, CC BY-SA 4.0, via Wikimedia Commons',
  },
  {
    slug: 'apex',
    name: 'APEX',
    kind: 'Telemetry dashboard',
    year: 2026,
    group: 'Hardware',
    repo: 'https://github.com/ajuroshan/apexdash',
    summary: `An Android dashboard for live telemetry from rideloop.`,
    body: `Shows speed, orientation and a g-force plot, with session maximums. Engine vibration is filtered out of the motion data and reported separately.`,
    stack: ['Android'],
    image: apex,
    imageAlt: 'The APEX dashboard: speed dial, lean angle of 15 degrees left, and a g-force circle',
  },
  {
    slug: 'breaktime',
    name: 'BreakTime',
    kind: 'Windows app',
    year: 2026,
    group: 'Tools',
    repo: 'https://github.com/ajuroshan/breaktime',
    summary: `A Windows tray app for 20-20-20 eye breaks.`,
    body: `A 300 KB Rust binary that sits in the tray and prompts a short break every twenty minutes.`,
    stack: ['Rust'],
  },
];
