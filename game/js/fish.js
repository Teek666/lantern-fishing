// The pond's fish: name, points (what the day log pays), colour, fight.
// fight 0..1 — how hard it pulls the reel marker around while you hold.
export const FISH = [
  { name: 'Minnow',      points: 10,  colour: '#cfd8dc', fight: 0.25, weight: 0.40 },
  { name: 'Bluegill',    points: 25,  colour: '#4aa3c7', fight: 0.40, weight: 0.28 },
  { name: 'Golden Carp', points: 60,  colour: '#f5b921', fight: 0.55, weight: 0.18 },
  { name: 'Lantern Koi', points: 120, colour: '#ff8a5c', fight: 0.70, weight: 0.10 },
  { name: 'Moon Eel',    points: 200, colour: '#9b8cf2', fight: 0.85, weight: 0.04 },
];

// Pick the fish that took the bait, rarer fish worth more and fighting harder.
export function rollFish(random = Math.random) {
  let roll = random();
  for (const fish of FISH) {
    if (roll < fish.weight) return fish;
    roll -= fish.weight;
  }
  return FISH[0];
}
