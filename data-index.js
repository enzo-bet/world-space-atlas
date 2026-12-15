// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  planet: { n: "Planets, dwarf planets and exoplanets", count: 300, min: 5, person: 0, f: ["Discovered by", "Orbits"] },
  moon: { n: "Moons", count: 305, min: 4, person: 0, f: ["Discovered by", "Orbits"] },
  star: { n: "Stars", count: 176, min: 20, person: 0, f: ["Constellation"] },
  galaxy: { n: "Galaxies", count: 400, min: 20, person: 0, f: ["Constellation"] },
  nebula: { n: "Nebulae and star clusters", count: 400, min: 8, person: 0, f: ["Constellation"] },
  constellation: { n: "Constellations", count: 86, min: 5, person: 0, f: ["Brightest star"] },
  comet: { n: "Comets and asteroids", count: 299, min: 15, person: 0, f: ["Discovered by"] },
  probe: { n: "Space probes and rovers", count: 219, min: 10, person: 0, f: ["Operator", "Made by"] },
  telescope: { n: "Telescopes and observatories", count: 117, min: 10, person: 0, f: ["Operator"] },
  mission: { n: "Crewed spaceflights and stations", count: 474, min: 10, person: 0, f: ["Crew", "Operator"] },
  rocket: { n: "Rockets, launchers and space shuttles", count: 53, min: 8, person: 0, f: ["Made by", "Operator"] },
  agency: { n: "Space agencies", count: 66, min: 5, person: 0, f: ["Headquarters"] }
};
