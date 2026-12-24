export type Photo = { src: string; caption: string; width: number; height: number };
export type Year = { year: string; line: string; photos: Photo[] };

/**
 * The journey, newest year first, back to where it began. To add a photo, put a compressed image in
 * /public/gallery and add it to its year with its real width and height.
 */
export const journey: Year[] = [
  {
    year: "2026",
    line: "Worked remotely, late into the night. Started Deepfield.",
    photos: [
      { src: "/gallery/deepfield-night.jpg", caption: "Starting Deepfield, outside, after dark.", width: 1200, height: 1600 },
      { src: "/gallery/river-twin.jpg", caption: "One of our first projects: a digital twin of a river.", width: 1600, height: 1200 },
      { src: "/gallery/unknown.jpg", caption: "In search of the unknown. Some of it is already written down.", width: 1086, height: 1448 },
      { src: "/gallery/summit-door.jpg", caption: "German-African Business Summit, Accra.", width: 1205, height: 1600 },
      { src: "/gallery/summit-arch.jpg", caption: "On the way out.", width: 1205, height: 1600 },
      { src: "/gallery/summit-two.jpg", caption: "Good company, same day.", width: 1205, height: 1600 },
      { src: "/gallery/hack-team.jpg", caption: "Helping teams think it through at InnoFemme's Hack for Equity.", width: 1600, height: 1385 },
      { src: "/gallery/hack-talk.jpg", caption: "My talk there: write your own mobile money fraud check.", width: 1600, height: 1066 },
      { src: "/gallery/hack-mentoring.jpg", caption: "Mentoring, same day.", width: 1600, height: 1224 },
      { src: "/gallery/noeud1.jpeg", caption: "Building Noeud after midnight 🦉", width: 1152, height: 2048 },
      { src: "/gallery/enbw5.jpeg", caption: "The desk.", width: 1152, height: 2048 },
      { src: "/gallery/red-desk.jpg", caption: "5:27 in the morning. Do not ask 🫣", width: 1600, height: 1200 },
      { src: "/gallery/mug.jpg", caption: "The mug is doing its best ☕", width: 1600, height: 1200 },
      { src: "/gallery/enbw3.jpeg", caption: "Remote work at EnBW.", width: 1200, height: 1600 },
      { src: "/gallery/indaba2026_1.jpeg", caption: "Building Useful AI Agents, Ghana Data Science Summit.", width: 2000, height: 1333 },
      { src: "/gallery/indaba2026_2.jpeg", caption: "Same workshop, taking questions.", width: 2000, height: 1333 },
      { src: "/gallery/agents-back.jpg", caption: "And from the back row.", width: 1200, height: 1600 },
    ],
  },
  {
    year: "2025",
    line: "Flew drones over farms. Built AI for biology. Taught what I knew.",
    photos: [
      { src: "/gallery/cadi3.jpg", caption: "Landing in the Savannah Region with the team.", width: 800, height: 600 },
      { src: "/gallery/cadi6.jpeg", caption: "Carrying the drone. The fence keeps cattle off the yams 🐄", width: 809, height: 1080 },
      { src: "/gallery/cadi2.jpg", caption: "Field day with the team and an extension officer.", width: 800, height: 600 },
      { src: "/gallery/cadi9.jpg", caption: "With the team and a local farmer.", width: 1178, height: 1600 },
      { src: "/gallery/cadi5.jpg", caption: "Accra from the window, flying home.", width: 960, height: 1280 },
      { src: "/gallery/ind2.jpg", caption: "IndabaX Ghana, Ashesi University.", width: 2048, height: 1536 },
      { src: "/gallery/ind3.jpg", caption: "After the LoRA fine-tuning workshop.", width: 2048, height: 1536 },
      { src: "/gallery/lab-morning.jpg", caption: "MinoHealth AI Labs, twenty past seven in the morning 🫠", width: 1200, height: 1600 },
      { src: "/gallery/plug.jpg", caption: "My debugging partner. Rarely impressed 😐", width: 1200, height: 1600 },
      { src: "/gallery/lab-closer.jpg", caption: "Same morning, up close.", width: 1600, height: 1200 },
      { src: "/gallery/lab-moremi.jpg", caption: "At the Moremi board.", width: 1200, height: 1600 },
      { src: "/gallery/lab-board.jpg", caption: "Same board, further back.", width: 1200, height: 1600 },
      { src: "/gallery/lab-thinking.jpg", caption: "Thinking it through 🤔", width: 960, height: 1280 },
      { src: "/gallery/lab-hood.jpg", caption: "Hood up, head down.", width: 960, height: 1280 },
      { src: "/gallery/lab-couch.jpg", caption: "Working from the couch. Very professional 😌", width: 960, height: 1280 },
      { src: "/gallery/lab-above.jpg", caption: "Two notebooks, two screens, two phones 🙃", width: 1105, height: 1280 },
      { src: "/gallery/lab-hoodie.jpg", caption: "Still going to make it.", width: 1200, height: 1600 },
      { src: "/gallery/lab-desk.jpg", caption: "At my desk.", width: 1200, height: 1600 },
      { src: "/gallery/lab-lights.jpg", caption: "A very serious meeting with Darlington Akogo, CEO of MinoHealth, in the middle 🙃", width: 960, height: 1280 },
      { src: "/gallery/academic-city.jpg", caption: "On stage at Academic City University.", width: 591, height: 788 },
      { src: "/gallery/run2.jpeg", caption: "Teaching students in Montserrat, Grenada and Dominica, online.", width: 1080, height: 810 },
      { src: "/gallery/glb3.jpg", caption: "Debugging together at Global Code, Cape Coast.", width: 2048, height: 1365 },
      { src: "/gallery/glb5.jpeg", caption: "Teaching at Global Code, a year after I was the student.", width: 1080, height: 808 },
      { src: "/gallery/ds1.jpg", caption: "DS-I Africa Consortium Meeting.", width: 3024, height: 4032 },
      { src: "/gallery/1_1.jpeg", caption: "Finishing the portrait, DS-I Africa.", width: 1080, height: 810 },
      { src: "/gallery/3.jpg", caption: "Software engineering in the age of AI, Tech & Beyond Expo.", width: 2400, height: 3600 },
    ],
  },
  {
    year: "2024",
    line: "Finished university. Joined MinoHealth AI Labs.",
    photos: [
      { src: "/gallery/glb2.jpg", caption: "Showing ActiveTrack, an AI fitness tracker, at Global Code.", width: 800, height: 533 },
      { src: "/gallery/glb1.jpg", caption: "Three weeks of Python and Raspberry Pi, done.", width: 800, height: 600 },
    ],
  },
  {
    year: "2023",
    line: "On campus in Cape Coast. It began with a robot.",
    photos: [
      { src: "/gallery/rob2.jpg", caption: "With the robot, at the TransforME exhibition.", width: 960, height: 1179 },
      { src: "/gallery/uni-code.jpg", caption: "University days. The slide was right.", width: 810, height: 1080 },
      { src: "/gallery/uni-lab.jpg", caption: "University friends, outside the ICT lab.", width: 810, height: 1080 },
      { src: "/gallery/rob3.jpeg", caption: "The robot, up close 🤖", width: 1280, height: 720 },
      { src: "/gallery/rob1.jpg", caption: "Best Participant, Robotics and IoT.", width: 607, height: 1080 },
    ],
  },
  {
    year: "Before 2023",
    line: "Started university in 2020. Dabbled in a bit of everything. Asked too many questions.",
    photos: [
      { src: "/gallery/questions.jpg", caption: "No photos of this part. This is roughly how it felt.", width: 2000, height: 1333 },
    ],
  },
];

const pick = (src: string) => {
  const photo = journey.flatMap((y) => y.photos).find((p) => p.src === src);
  if (!photo) throw new Error(`${src} is not in the journey`);
  return photo;
};

/** The four on the home page. */
export const favourites = [
  pick("/gallery/enbw3.jpeg"),
  pick("/gallery/1_1.jpeg"),
  pick("/gallery/cadi6.jpeg"),
  pick("/gallery/cadi2.jpg"),
];

/**
 * Tells the browser how wide a photo will be shown, so it downloads one that size.
 * Takes the photo's rough height on a phone, a tablet and a desktop.
 */
export const widths = (photo: Photo, phone: number, tablet: number, desktop: number) => {
  const wide = (high: number) => Math.round((photo.width / photo.height) * high);
  return `(max-width: 800px) ${Math.min(wide(phone), 335)}px, (max-width: 1100px) ${wide(tablet)}px, ${wide(desktop)}px`;
};

/** A caption without its emoji, for places that read it as text. */
export const plain = (caption: string) =>
  caption.replace(/\s*\p{Extended_Pictographic}\uFE0F?$/u, ".").replace(/\.\.$/, ".");
