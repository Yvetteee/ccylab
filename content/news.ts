import type { NewsItem } from "@/types/content";

/**
 * Real lab news (source: Ye Group site index, verified 2026-09-02).
 * Sorted newest-first for the News page and home preview.
 *
 * DATE PRECISION: the legacy source only records month/year for most items,
 * never a specific day. The `date` field below is a TECHNICAL SORT SURROGATE
 * only (newest-first ordering) — it must not be displayed. `displayDate`
 * carries the verified precision shown to visitors (e.g. "Apr 2026"); where a
 * genuine day exists (A New Chapter in NTU) it is kept.
 *
 * HOME VISIBILITY: items marked `showOnHome: false` appear on the News page
 * only and are excluded from the Home Lab News feed.
 *
 * FEATURED DISPLAY: the /news featured story is picked explicitly via
 * `featuredOnNews` (exactly one item) — independent of chronology and of
 * Home visibility.
 */
export const newsItems: NewsItem[] = [
  {
    id: "news-year-end-dinner-2026",
    title: "Ye Group Year-End Dinner",
    date: "2026-12-01",
    displayDate: "Dec 2026",
    summary:
      "We gathered around the hot pot for our year-end dinner. Thank you to everyone who made 2026 such a memorable year for the Ye Group!",
    category: "Team",
    image: "/images/news/year-end-dinner-2026.jpg",
    imageCrop: { aspectRatio: "8 / 5", objectPosition: "center bottom" },
    imageAlt: "Ye Group members sharing hot pot at the 2026 year-end dinner",
    featuredOnNews: true,
  },
  {
    id: "news-pengfei-dong-2026-11",
    title: "Welcome Dr. Pengfei Dong to the group",
    date: "2026-11-01",
    displayDate: "Nov 2026",
    summary:
      "We are delighted to welcome Dr. Pengfei Dong to the Ye Group as a Visiting Researcher, supported by the China Scholarship Council (CSC). We look forward to exchanging ideas and working together during his visit.",
    category: "Team",
    image: "/images/people/pengfei-dong.jpg",
    imageAlt: "Portrait of Dr. Pengfei Dong",
    showOnHome: false,
  },
  {
    id: "news-lora-farewell-2026-09",
    title: "A Warm Farewell to Lora",
    date: "2026-09-01",
    displayDate: "Sep 2026",
    summary:
      "We were delighted to have Lora join the Ye Group from Columbia University through the GCF programme. We hope she leaves Singapore with rewarding research experience, new friendships and many good memories, and we wish her all the best for what comes next.",
    category: "Team",
    image: "/images/news/lora-farewell-group.jpg",
    imageAlt:
      "Ye Group members with Lora at the Global Connect Fellowship poster session",
    gallery: [
      {
        src: "/images/news/lora-farewell-2026.jpg",
        alt: "Lora, pictured during her time with the Ye Group",
      },
    ],
    showOnHome: true,
  },
  {
    id: "news-group-dinner-2026-08-14",
    title: "Ye Group Dinner",
    date: "2026-08-14",
    summary:
      "The group enjoyed an evening together over dinner, taking some time to catch up outside the lab.",
    category: "Team",
    image: "/images/news/group-dinner-2026-08-14.jpg",
    imageAlt: "Ye Group members gathered for the August 2026 group dinner",
  },
  {
    id: "news-phd-cohort-2026-08",
    title: "A Warm Welcome to Our New PhD Students",
    date: "2026-08-01",
    displayDate: "Aug 2026",
    summary:
      "We are delighted to welcome Chunlin Zhai, Yongbin Cho, Wenchang Wang, and Jiayu Zhang, who joined the Ye Group as PhD students in August 2026. We look forward to growing, learning, and exploring new ideas together.",
    category: "Team",
    showOnHome: false,
  },
  {
    id: "news-qian-xu-2026-07",
    title: "A Warm Welcome to Qian Xu",
    date: "2026-07-01",
    displayDate: "Jul 2026",
    summary:
      "We are pleased to welcome Qian Xu, who joined the Ye Group as a visiting student in July 2026. We look forward to a rewarding and inspiring time together.",
    category: "Team",
    showOnHome: false,
  },
  {
    id: "news-icom-2026-nams-award",
    title:
      "Dr. Chunchun Ye Receives the NAMS Young Membrane Scientist Award at ICOM 2026",
    date: "2026-07-01",
    displayDate: "Jul 2026",
    summary:
      "We are delighted to share that Dr. Chunchun Ye received the NAMS Young Membrane Scientist Award at ICOM 2026 in San Antonio, Texas. During the conference, Dr. Ye presented her research and exchanged perspectives with colleagues across the membrane community.",
    category: "Announcement",
    image: "/images/news/icom-2026-nams-award.jpg",
    imageAlt:
      "NAMS Young Membrane Scientist Award presentation at ICOM 2026 in San Antonio",
    gallery: [
      {
        src: "/images/news/icom-2026-presentation.jpg",
        alt: "Research presentation on intrinsic microporosity at ICOM 2026 in San Antonio",
      },
      {
        src: "/images/news/icom-2026-group.jpg",
        alt: "Conference attendees gathered at ICOM 2026 in San Antonio",
      },
    ],
    showOnHome: true,
    homeImage: "/images/news/icom-2026-presentation.jpg",
  },
  {
    id: "news-hiring",
    title: "We Are Hiring — PhD Students and Postdoctoral Researchers",
    date: "2026-05-01",
    displayDate: "May 2026",
    summary:
      "We are hiring PhD students and Postdoctoral Researchers! Join us to explore cutting-edge research in materials, membranes, and sustainable solutions for energy and the environment.",
    category: "Openings",
    image: "/images/news/hiring.png",
  },
  {
    id: "news-kaiping-2026",
    title: "Welcome Dr. Kaiping Zhu to the group",
    date: "2026-04-15",
    displayDate: "Apr 2026",
    summary:
      "We are delighted to welcome Dr. Kaiping Zhu to the group as our first Postdoc researcher. With Kaiping joining us, we are now officially forming the smallest unit of a research group!",
    category: "Team",
    image: "/images/news/welcome-kaiping.jpg",
  },
  {
    id: "news-kim-2026",
    title: "Welcome Kim (Jiayi) Wu to the group",
    date: "2026-02-15",
    displayDate: "Feb 2026",
    summary:
      "Welcome Kim (Jiayi) Wu to the group as a Research Associate!",
    category: "Team",
    image: "/images/news/welcome-kim.jpg",
  },
  {
    id: "news-christine-2026",
    title: "Welcome our first PhD student Christine (Sunho)",
    date: "2026-01-15",
    displayDate: "Jan 2026",
    summary:
      "We are excited to welcome our first PhD student Christine (Sunho) On to the group!",
    category: "Team",
    image: "/images/news/welcome-christine.jpg",
  },
  {
    id: "news-new-chapter",
    title: "A New Chapter in NTU",
    date: "2025-11-01",
    summary:
      "I'm delighted to share that this November I'll be joining NTU Singapore as an Assistant Professor in Civil and Environmental Engineering, and I look forward to beginning this new chapter.",
    category: "Announcement",
    image: "/images/news/new-chapter.png",
  },
];

/** Newest-first copy used across the site. */
export const sortedNews = [...newsItems].sort((a, b) =>
  b.date.localeCompare(a.date)
);

/**
 * The explicit /news featured story. Featured display is independent of
 * chronology (sortedNews) and of Home visibility (showOnHome). Exactly one
 * item must carry `featuredOnNews` — a missing or duplicated flag fails at
 * import time instead of silently falling back to the newest item.
 */
const featuredItems = newsItems.filter((item) => item.featuredOnNews);
if (featuredItems.length !== 1) {
  throw new Error(
    `content/news: exactly one News item must set featuredOnNews (found ${featuredItems.length})`
  );
}
export const featuredNews: NewsItem = featuredItems[0];
