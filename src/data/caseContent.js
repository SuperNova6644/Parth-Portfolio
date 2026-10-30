// Long-form case study content (sections, paragraphs, lists and images).
// Written from the resume. Ayur Sutra images are still template placeholders — swap in your own frames.
const im = (n) => `/images/${n}`

export const caseContent = {
  'qr-attendance': [
    { h: 'The Brief' },
    {
      p: 'Schools still run staff attendance on registers and spreadsheets. Teachers sign in by hand, administrators chase missing entries, and nobody has a clear picture of working hours at the end of the month.',
    },
    {
      p: 'The goal was a QR-based attendance system that makes checking in and out a few-second task for teachers, while giving administrators one place to monitor and manage attendance.',
    },
    { h: 'Two Users, Two Jobs' },
    {
      p: 'I started by mapping workflows for the two groups who use the system every day. Their needs overlap, but their goals are very different:',
    },
    {
      list: [
        '<strong>Teachers</strong> want to check in, check out and see their own hours without thinking about it.',
        '<strong>Administrators</strong> need to track attendance, monitor work hours and manage staff records.',
      ],
    },
    { p: 'From those journeys I defined five workflow areas that the whole product is organised around:' },
    {
      list: ['Check-in', 'Check-out', 'Attendance marking', 'Work-hour tracking', 'Staff monitoring'],
    },
    { h: 'From Wireframes to High Fidelity' },
    {
      p: 'I designed the product in two passes. Wireframes came first, to settle the flow and the information grouping before any visual decisions. Then I moved to high-fidelity screens with task-focused navigation, so each screen does one job clearly.',
    },
    {
      p: 'The administrator side is organised around two functions — <strong>attendance monitoring</strong> and <strong>attendance management</strong> — so admins always know whether they are looking at data or changing it.',
    },
    { h: 'What I Learned' },
    {
      p: 'Designing for two user groups taught me to keep shared actions identical and separate everything else. Clear grouping mattered more than visual polish: once the information structure was right, the interface became much simpler to read.',
    },
  ],

  metroflow: [
    { h: 'The Brief' },
    {
      p: 'Mumbai Metro riders juggle tickets, card recharges and route planning across different places. MetroFlow is a concept app that brings the everyday commute into one calm mobile experience.',
    },
    { p: 'The app covers four core features:' },
    { list: ['Ticket booking', 'Card recharge', 'Route planning', 'Live travel updates'] },
    { h: 'Mapping the Commute' },
    { p: 'I outlined four user journeys to make sure every common task had a short, predictable path:' },
    {
      list: [
        '<strong>Ticketing</strong> — buy a ticket in as few steps as possible.',
        '<strong>Navigation</strong> — plan a route and follow it with live updates.',
        '<strong>Profile management</strong> — cards, history and preferences in one place.',
        '<strong>Commuter support</strong> — help when something goes wrong mid-journey.',
      ],
    },
    { h: 'A Reusable Mobile UI System' },
    {
      p: 'To keep dozens of screens consistent, I built a small UI system covering typography, spacing, layouts and interface components. Every new screen was assembled from the same parts, which kept the app feeling familiar from booking to arrival.',
    },
    { h: 'Designing for Everyone on the Platform' },
    { p: 'Three usability considerations shaped the design:' },
    {
      list: [
        '<strong>Accessibility</strong> — readable type and clear contrast for quick glances on a crowded platform.',
        '<strong>Information architecture</strong> — features grouped by what commuters are trying to do.',
        '<strong>Navigation</strong> — the most frequent actions always one tap away.',
      ],
    },
    { h: 'What I Learned' },
    {
      p: 'Commuters use an app like this in short, distracted bursts. Designing for that context pushed me to cut steps, keep layouts predictable and let the UI system do the heavy lifting.',
    },
  ],

  'hackathon-platform': [
    { h: 'The Brief' },
    {
      p: 'Running a hackathon means handling registrations, forming teams and coordinating the event — usually across forms, spreadsheets and group chats. This project combined a management platform with the public event website.',
    },
    { p: 'The platform covers three areas:' },
    { list: ['Participant registration', 'Team management', 'Event coordination'] },
    { img: im('pb/snow-platform.jpg') },
    { h: 'Participants and Organizers' },
    {
      p: 'I documented workflows for both user groups across registration and event-management tasks. Participants need a quick way to sign up and manage their team; organizers need visibility into everything happening across the event.',
    },
    { h: 'The Event Website' },
    { p: 'The website was structured around four information areas, so visitors find what they need and know what to do next:' },
    { list: ['Themes', 'Schedules', 'Event details', 'Calls to action'] },
    { h: 'One Component Set, Two Experiences' },
    {
      p: 'I implemented reusable interface components across both connected experiences — the management platform and the event website — so the brand and interactions feel like one product from the first visit to the final submission.',
    },
    { h: 'What I Learned' },
    {
      p: 'Designing a platform and a marketing site together showed me how much a shared component library saves: decisions made once carried across both, and the two experiences stayed consistent without extra effort.',
    },
  ],

  'ayur-sutra': [
    { h: 'The Brief' },
    {
      p: 'Ayur Sutra is a mobile app for discovering therapy and wellness services. The focus was a calm experience with simple navigation and clear content presentation — nothing that feels rushed or cluttered.',
    },
    { img: im('tx9DgNYJLEpUeivxy4rm5yoATN0.jpg') },
    { h: 'Three Journeys' },
    { p: 'I charted three user journeys that cover how people first meet the app and keep coming back:' },
    {
      list: [
        '<strong>Onboarding</strong> — a gentle introduction to what the app offers.',
        '<strong>Service discovery</strong> — finding the right therapy or wellness service.',
        '<strong>Content exploration</strong> — reading and browsing at a relaxed pace.',
      ],
    },
    { img: im('sRybIAlNPkxYSJ3r5UjWZBQfDI.jpg') },
    { h: 'Wireframes to High Fidelity' },
    {
      p: 'As with my other projects, I worked in two levels: wireframes to settle structure, then high-fidelity screens with an emphasis on navigation, hierarchy and readability.',
    },
    { h: 'A Calm Layout System' },
    {
      p: 'I refined reusable components and layout systems across typography, spacing, layouts and interface elements. Generous spacing and consistent type gave the app the quiet, unhurried feel a wellness product needs.',
    },
    { img: im('47WKuw8cktZWgr6v5RMkUfoBuEI.jpg') },
    { h: 'What I Learned' },
    {
      p: 'For a wellness product, restraint is a feature. Removing elements and giving content room to breathe did more for the experience than adding anything new.',
    },
  ],
}
