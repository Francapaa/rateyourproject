export const SYSTEM_DESIGN_LIMIT = 2

export const SYSTEM_DESIGN_DIMENSIONS = [
  { key: 'requirements', label: 'Requirements' },
  { key: 'scalability', label: 'Scalability' },
  { key: 'reliability', label: 'Reliability' },
  { key: 'data_modeling', label: 'Data modeling' },
  { key: 'tradeoffs', label: 'Tradeoffs' },
  { key: 'communication', label: 'Communication' },
] as const

export const DESIGN_PROMPTS = [
  {
    id: 'url-shortener',
    title: 'URL shortener',
    brief:
      'Design a URL shortener like bit.ly. Users create short links from long URLs and visitors are redirected. Support 100M new links per month, 10K redirects per second at peak, click analytics, custom aliases, and link expiration.',
  },
  {
    id: 'social-feed',
    title: 'Social feed',
    brief:
      'Design a home feed for a Twitter-like product. Users follow others, publish posts, and see a reverse-chronological and ranked timeline. Support 50M daily active users, fan-out on write/read tradeoffs, media attachments, and low-latency feed reads.',
  },
  {
    id: 'realtime-chat',
    title: 'Real-time chat',
    brief:
      'Design a 1:1 and group chat system like WhatsApp. Support online presence, message delivery and read receipts, offline delivery, media uploads, and message ordering across devices for 20M concurrent connections.',
  },
  {
    id: 'ride-dispatch',
    title: 'Ride-sharing dispatch',
    brief:
      'Design the dispatch system for a ride-sharing app. Riders request trips, nearby drivers receive offers, and the system matches them in real time. Support 100K active drivers, location updates every few seconds, surge pricing, and trip state transitions.',
  },
] as const
