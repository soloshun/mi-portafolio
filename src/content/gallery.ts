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
      { src: "/gallery/enbw3.jpeg", caption: "Remote work at EnBW.", width: 1200, height: 1600 },
      { src: "/gallery/noeud1.jpeg", caption: "Building Noeud after midnight.", width: 1152, height: 2048 },
      { src: "/gallery/enbw5.jpeg", caption: "The desk.", width: 1152, height: 2048 },
      { src: "/gallery/indaba2026_1.jpeg", caption: "Building Useful AI Agents, Ghana Data Science Summit.", width: 2000, height: 1333 },
      { src: "/gallery/indaba2026_2.jpeg", caption: "Same workshop, taking questions.", width: 2000, height: 1333 },
    ],
  },
  {
    year: "2025",
    line: "Flew drones over farms. Taught what I knew.",
    photos: [
      { src: "/gallery/cadi3.jpg", caption: "Landing in the Savannah Region with the team.", width: 800, height: 600 },
      { src: "/gallery/cadi6.jpeg", caption: "Carrying the drone. The fence keeps cattle off the yams.", width: 809, height: 1080 },
      { src: "/gallery/cadi2.jpg", caption: "Field day with the team and an extension officer.", width: 800, height: 600 },
      { src: "/gallery/cadi9.jpg", caption: "With the team and a local farmer.", width: 1178, height: 1600 },
      { src: "/gallery/cadi5.jpg", caption: "Accra from the window, flying home.", width: 960, height: 1280 },
      { src: "/gallery/ind2.jpg", caption: "IndabaX Ghana, Ashesi University.", width: 2048, height: 1536 },
      { src: "/gallery/ind3.jpg", caption: "After the LoRA fine-tuning workshop.", width: 2048, height: 1536 },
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
    line: "Finished university. Joined an AI lab.",
    photos: [
      { src: "/gallery/glb2.jpg", caption: "Showing ActiveTrack, an AI fitness tracker, at Global Code.", width: 800, height: 533 },
      { src: "/gallery/glb1.jpg", caption: "Three weeks of Python and Raspberry Pi, done.", width: 800, height: 600 },
    ],
  },
  {
    year: "2023",
    line: "It began with a robot.",
    photos: [
      { src: "/gallery/rob2.jpg", caption: "With the robot, at the TransforME exhibition.", width: 960, height: 1179 },
      { src: "/gallery/rob1.jpg", caption: "Best Participant, Robotics and IoT.", width: 607, height: 1080 },
      { src: "/gallery/rob3.jpeg", caption: "The robot, up close.", width: 1280, height: 720 },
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
