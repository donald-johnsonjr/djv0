export interface MoonData {
  id: string;
  name: string;
  semiMajorAxisKm: number;
  orbitalPeriodDays: number;
  radiusKm: number;
  textures: { diffuse: string; normal?: string };
}

export interface PlanetData {
  id: string;
  name: string;
  // Orbital elements (J2000 epoch)
  semiMajorAxisAU: number;
  eccentricity: number;
  inclination: number; // degrees
  longitudeOfAscendingNode: number; // degrees
  argumentOfPerihelion: number; // degrees
  meanAnomalyAtEpoch: number; // degrees
  orbitalPeriodDays: number;
  // Physical
  radiusKm: number;
  rotationPeriodHours: number;
  axialTilt: number; // degrees
  // Rendering
  orbitColor: string;
  atmosphereColor: string | null;
  atmosphereIntensity: number;
  // Textures (relative to /textures/)
  textures: {
    diffuse: string;
    normal?: string;
    specular?: string;
    clouds?: string;
  };
  hasRings: boolean;
  moons: MoonData[];
  // Info panel
  info: {
    distanceFromSun: string;
    diameter: string;
    mass: string;
    dayLength: string;
    yearLength: string;
    meanTemp: string;
    moonsCount: number;
    funFact: string;
  };
}

export const PLANETS: PlanetData[] = [
  {
    id: "mercury",
    name: "Mercury",
    semiMajorAxisAU: 0.387,
    eccentricity: 0.206,
    inclination: 7.0,
    longitudeOfAscendingNode: 48.3,
    argumentOfPerihelion: 29.1,
    meanAnomalyAtEpoch: 174.8,
    orbitalPeriodDays: 87.97,
    radiusKm: 2439.7,
    rotationPeriodHours: 1407.6,
    axialTilt: 0.034,
    orbitColor: "#b0b0b0",
    atmosphereColor: null,
    atmosphereIntensity: 0,
    textures: { diffuse: "/textures/mercury/mercury_diffuse_2k.jpg" },
    hasRings: false,
    moons: [],
    info: {
      distanceFromSun: "57.9 million km",
      diameter: "4,879 km",
      mass: "3.30 × 10²³ kg",
      dayLength: "58.6 Earth days",
      yearLength: "88 Earth days",
      meanTemp: "167°C",
      moonsCount: 0,
      funFact:
        "Mercury has the most eccentric orbit of all planets and extreme temperature swings from -180°C to 430°C.",
    },
  },
  {
    id: "venus",
    name: "Venus",
    semiMajorAxisAU: 0.723,
    eccentricity: 0.007,
    inclination: 3.4,
    longitudeOfAscendingNode: 76.7,
    argumentOfPerihelion: 54.9,
    meanAnomalyAtEpoch: 50.4,
    orbitalPeriodDays: 224.7,
    radiusKm: 6051.8,
    rotationPeriodHours: -5832.5, // retrograde
    axialTilt: 177.4,
    orbitColor: "#e8c97a",
    atmosphereColor: "#f5dfa0",
    atmosphereIntensity: 0.9,
    textures: {
      diffuse: "/textures/venus/venus_diffuse_2k.jpg",
      clouds: "/textures/venus/venus_atmosphere_2k.jpg",
    },
    hasRings: false,
    moons: [],
    info: {
      distanceFromSun: "108.2 million km",
      diameter: "12,104 km",
      mass: "4.87 × 10²⁴ kg",
      dayLength: "243 Earth days (retrograde)",
      yearLength: "225 Earth days",
      meanTemp: "464°C",
      moonsCount: 0,
      funFact:
        "Venus is the hottest planet due to a runaway greenhouse effect — hotter than Mercury despite being farther from the Sun.",
    },
  },
  {
    id: "earth",
    name: "Earth",
    semiMajorAxisAU: 1.0,
    eccentricity: 0.017,
    inclination: 0.0,
    longitudeOfAscendingNode: -11.26,
    argumentOfPerihelion: 114.2,
    meanAnomalyAtEpoch: 357.5,
    orbitalPeriodDays: 365.25,
    radiusKm: 6371,
    rotationPeriodHours: 23.93,
    axialTilt: 23.44,
    orbitColor: "#4fa3e0",
    atmosphereColor: "#4fa3e0",
    atmosphereIntensity: 0.7,
    textures: {
      diffuse: "/textures/earth/earth_diffuse_4k.jpg",
      normal: "/textures/earth/earth_normal_2k.jpg",
      specular: "/textures/earth/earth_specular_2k.jpg",
      clouds: "/textures/earth/earth_clouds_2k.jpg",
    },
    hasRings: false,
    moons: [
      {
        id: "moon",
        name: "Moon",
        semiMajorAxisKm: 384400,
        orbitalPeriodDays: 27.3,
        radiusKm: 1737.4,
        textures: {
          diffuse: "/textures/moon/moon_diffuse_2k.jpg",
          normal: "/textures/moon/moon_normal_2k.jpg",
        },
      },
    ],
    info: {
      distanceFromSun: "149.6 million km (1 AU)",
      diameter: "12,742 km",
      mass: "5.97 × 10²⁴ kg",
      dayLength: "24 hours",
      yearLength: "365.25 days",
      meanTemp: "15°C",
      moonsCount: 1,
      funFact:
        "Earth is the only known planet with liquid water on its surface and is home to all known life in the universe.",
    },
  },
  {
    id: "mars",
    name: "Mars",
    semiMajorAxisAU: 1.524,
    eccentricity: 0.093,
    inclination: 1.85,
    longitudeOfAscendingNode: 49.6,
    argumentOfPerihelion: 286.5,
    meanAnomalyAtEpoch: 19.4,
    orbitalPeriodDays: 686.97,
    radiusKm: 3389.5,
    rotationPeriodHours: 24.62,
    axialTilt: 25.19,
    orbitColor: "#c1440e",
    atmosphereColor: "#c1660e",
    atmosphereIntensity: 0.3,
    textures: {
      diffuse: "/textures/mars/mars_diffuse_2k.jpg",
      normal: "/textures/mars/mars_normal_2k.jpg",
    },
    hasRings: false,
    moons: [],
    info: {
      distanceFromSun: "227.9 million km",
      diameter: "6,779 km",
      mass: "6.39 × 10²³ kg",
      dayLength: "24.6 hours",
      yearLength: "687 Earth days",
      meanTemp: "-65°C",
      moonsCount: 2,
      funFact:
        "Mars has Olympus Mons, the tallest volcano in the Solar System at 21.9 km — nearly 3× the height of Everest.",
    },
  },
  {
    id: "jupiter",
    name: "Jupiter",
    semiMajorAxisAU: 5.203,
    eccentricity: 0.049,
    inclination: 1.3,
    longitudeOfAscendingNode: 100.5,
    argumentOfPerihelion: 273.9,
    meanAnomalyAtEpoch: 20.0,
    orbitalPeriodDays: 4332.59,
    radiusKm: 69911,
    rotationPeriodHours: 9.93,
    axialTilt: 3.13,
    orbitColor: "#c88b3a",
    atmosphereColor: "#c88b3a",
    atmosphereIntensity: 0.5,
    textures: { diffuse: "/textures/jupiter/jupiter_diffuse_2k.jpg" },
    hasRings: false,
    moons: [],
    info: {
      distanceFromSun: "778.5 million km",
      diameter: "139,820 km",
      mass: "1.90 × 10²⁷ kg",
      dayLength: "10 hours",
      yearLength: "11.86 Earth years",
      meanTemp: "-110°C",
      moonsCount: 95,
      funFact:
        "Jupiter's Great Red Spot is a storm that has raged for over 350 years and is larger than Earth.",
    },
  },
  {
    id: "saturn",
    name: "Saturn",
    semiMajorAxisAU: 9.537,
    eccentricity: 0.057,
    inclination: 2.49,
    longitudeOfAscendingNode: 113.7,
    argumentOfPerihelion: 339.4,
    meanAnomalyAtEpoch: 317.0,
    orbitalPeriodDays: 10759.22,
    radiusKm: 58232,
    rotationPeriodHours: 10.7,
    axialTilt: 26.73,
    orbitColor: "#e4d191",
    atmosphereColor: "#e4d191",
    atmosphereIntensity: 0.4,
    textures: { diffuse: "/textures/saturn/saturn_diffuse_2k.jpg" },
    hasRings: true,
    moons: [],
    info: {
      distanceFromSun: "1.43 billion km",
      diameter: "116,460 km",
      mass: "5.68 × 10²⁶ kg",
      dayLength: "10.7 hours",
      yearLength: "29.46 Earth years",
      meanTemp: "-140°C",
      moonsCount: 146,
      funFact:
        "Saturn's rings are made of ice and rock, stretching 282,000 km wide but only about 10–100 meters thick.",
    },
  },
  {
    id: "uranus",
    name: "Uranus",
    semiMajorAxisAU: 19.191,
    eccentricity: 0.046,
    inclination: 0.77,
    longitudeOfAscendingNode: 74.0,
    argumentOfPerihelion: 96.5,
    meanAnomalyAtEpoch: 142.3,
    orbitalPeriodDays: 30685.4,
    radiusKm: 25362,
    rotationPeriodHours: -17.24, // retrograde
    axialTilt: 97.77,
    orbitColor: "#7de8e8",
    atmosphereColor: "#7de8e8",
    atmosphereIntensity: 0.5,
    textures: { diffuse: "/textures/uranus/uranus_diffuse_2k.jpg" },
    hasRings: false,
    moons: [],
    info: {
      distanceFromSun: "2.87 billion km",
      diameter: "50,724 km",
      mass: "8.68 × 10²⁵ kg",
      dayLength: "17.2 hours (retrograde)",
      yearLength: "84 Earth years",
      meanTemp: "-195°C",
      moonsCount: 27,
      funFact:
        "Uranus rotates on its side with an axial tilt of 98°, meaning its poles experience 42 years of continuous sunlight followed by 42 years of darkness.",
    },
  },
  {
    id: "neptune",
    name: "Neptune",
    semiMajorAxisAU: 30.069,
    eccentricity: 0.01,
    inclination: 1.77,
    longitudeOfAscendingNode: 131.8,
    argumentOfPerihelion: 265.6,
    meanAnomalyAtEpoch: 267.8,
    orbitalPeriodDays: 60190.03,
    radiusKm: 24622,
    rotationPeriodHours: 16.11,
    axialTilt: 28.32,
    orbitColor: "#4b70dd",
    atmosphereColor: "#4b70dd",
    atmosphereIntensity: 0.6,
    textures: { diffuse: "/textures/neptune/neptune_diffuse_2k.jpg" },
    hasRings: false,
    moons: [],
    info: {
      distanceFromSun: "4.5 billion km",
      diameter: "49,244 km",
      mass: "1.02 × 10²⁶ kg",
      dayLength: "16.1 hours",
      yearLength: "165 Earth years",
      meanTemp: "-200°C",
      moonsCount: 16,
      funFact:
        "Neptune has the fastest winds in the Solar System, reaching 2,100 km/h — faster than the speed of sound on Earth.",
    },
  },
  {
    id: "pluto",
    name: "Pluto",
    semiMajorAxisAU: 39.482,
    eccentricity: 0.249,
    inclination: 17.14,
    longitudeOfAscendingNode: 110.3,
    argumentOfPerihelion: 113.8,
    meanAnomalyAtEpoch: 14.9,
    orbitalPeriodDays: 90560,
    radiusKm: 1188.3,
    rotationPeriodHours: -153.3, // retrograde
    axialTilt: 122.5,
    orbitColor: "#c8a882",
    atmosphereColor: null,
    atmosphereIntensity: 0,
    textures: { diffuse: "/textures/pluto/pluto_diffuse_2k.jpg" },
    hasRings: false,
    moons: [],
    info: {
      distanceFromSun: "5.91 billion km",
      diameter: "2,376 km",
      mass: "1.30 × 10²² kg",
      dayLength: "6.4 Earth days (retrograde)",
      yearLength: "248 Earth years",
      meanTemp: "-225°C",
      moonsCount: 5,
      funFact:
        "Pluto's heart-shaped nitrogen ice plain, Tombaugh Regio, is larger than France and Germany combined.",
    },
  },
];

export const SUN = {
  id: "sun",
  name: "Sun",
  radiusKm: 696340,
  textures: { diffuse: "/textures/sun/sun_diffuse_2k.jpg" },
  info: {
    diameter: "1.39 million km",
    mass: "1.99 × 10³⁰ kg",
    surfaceTemp: "5,778 K",
    coreTemp: "15 million °C",
    age: "4.6 billion years",
    funFact:
      "The Sun contains 99.86% of all mass in the Solar System and could fit 1.3 million Earths inside it.",
  },
};
