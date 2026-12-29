'use strict';
// All the written text about the city. Safe to edit freely: nothing here affects how the map is built.
const LORE={
 groups:{
  RLD:"The beating heart of Blissport — its economic and entertainment center, and the literal physical center of the city too. Five neighborhoods, each with a distinct personality, pull in millions of tourists every year. Without it, Blissport would be nothing.",
  RES:"The second-largest district by volume and the most widely spread — its neighborhoods intercut or completely envelop other districts. They range from middle-class suburbs and tightly packed apartment blocks to massive estates out where farmland would usually be.",
  DOCK:"Naturally, a city named Blissport has a very busy harbour. Dockside is the second most important economic district of the city after the RLD.",
  DOWN:"If the RLD is the beating heart, Downtown is the brains — government blocks and headquarters for larger corporations. Relatively unimpressive for a city this size, and the least important economic hub behind the RLD and Dockside.",
  DEAD:"A much shadier, abandoned edge of the city. Streets bordering other neighborhoods are blocked off by the forever-unfinished construction of long-cancelled development projects. Police rarely bother coming here — anything and anyone is up for grabs."
 },
 districts:{
  coffer:"The busiest, most central and most profitable area of the RLD. The Three Velvets stand at its very center, and the Candyshop is found here too.",
  bottom:"The second-busiest area of the RLD, in direct competition with the Coffer, and known for its sex stores. The Old Playground and Petite Pleasures sit side by side on the same street (the glowing one), with the Cake'd Up Wish and the Vault nearby.",
  greenway:"An almost entirely pedestrian neighborhood known for its green streetlights at night and greenery so abundant it blocks out the sky on some streets. The Menagerie is found here.",
  piers:"A waterside stretch of the RLD running along most of the coast until it meets South-of-Wharf, filled with restaurants and hotels. Sinful Sunday is located here.",
  shambles:"One of the bigger neighborhoods — a wilder part of town whose streets get far busier at night than during the day. The Breeding Ranch is found here.",
  oak:"A rich neighborhood near Downtown where the city's high-class urban residents live. It also has a small airport.",
  narrows:"A lower-income neighborhood named for its constricting streets. It's full of businesses and has a vibrant nightlife, but its more isolated corners can be dangerous places to be caught alone.",
  lr:"One of the three Latin Enclaves, home to a Brazilian diaspora pushed right up against its two neighbors.",
  lv:"One of the three Latin Enclaves. The canal and its residential blocks spill in here from the Canals district.",
  lp:"One of the three Latin Enclaves, pressed right up against Little Rio and Little Venice.",
  sow:"The worst neighborhood to live in outside of Dead-End. Tourists rarely come here, and the police come even less. Locals are afraid to leave their cramped apartments, even in broad daylight. The Little Hearts Orphanage, where Mason and Connor grew up, is here.",
  out:"Beyond the city proper, the homes only get bigger and bigger until they occupy entire fields. The Lion's estate is out here.",
  fingers:"The main area of the port, shaped like a hand worn out of the coastline. Each quay is one of the fingers: the Pinky, the Ring, the Middle, the Index and the Thumb.",
  canals:"A busy district where the ocean flows deeper into the city through canals carrying smaller cargo ships. Factories line either side of the water until they become residential blocks that spill into Little Venice.",
  belle:"The main government block, where the Syndicate runs the city. Many high-end apartment buildings surround it.",
  sky:"Blissport's main financial business zone, full of tall skyscrapers.",
  junction:"A smaller middle-class neighborhood where Downtown, the RLD and the residential zones all converge. The children's hospital is here, and the Dollhouse used to be here as well.",
  tin:"Mostly old abandoned factories from the city's industrial past, surrounded by run-down market areas and the skeletons of dead shopping malls. The Kennels are here, and the Unveiling often takes place in this area.",
  slag:"The most densely populated area of Dead-End. The only laws here are those imposed by local gangs. The Mist Den used to be here.",
  nick:"Blissport's suburbs, spread over the low ground just outside the city above Belle Plaza, Oak-Mount and the Narrows. Curving streets and cul-de-sacs of single-family homes with lawns, two-car garages and backyard pools, with a school and its ball fields, strip malls, a big-box store, parks and a water tower."
 }
};
