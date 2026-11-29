// Per-category Jev (TypeSafe System One) scoring rubrics for the playground.
// These mirror the judged dimensions used on the site's own leaderboards
// (jev-score*.mjs): same task framing, same weighted Score questions, same
// 0..1-per-dimension → weighted 0..100 total. "把评审规则发给 typesafe" means
// this rubric (task + instructions + ordered criteria) is sent as the System
// One `questions`, and the model's output depiction (vision caption) + source
// code go into `state`. Slugs match the preset prompts in build.mjs.

export const RUBRICS = {
  "pelican-bicycle": {
    task: "Create 'a pelican riding a bicycle' as a self-contained web page.",
    dimLabels: { pelican: "鹈鹕还原", bicycle: "单车结构", riding: "骑行姿态", scene: "场景构图" },
    dims: {
      pelican: {
        weight: 30,
        instructions:
          "Judging ONLY the pelican creature in this depiction of 'a pelican riding a bicycle', rate how clearly recognizable and well-formed it is. A pelican's defining trait is a long beak with a large throat pouch.",
        criteria: [
          "No bird at all, or an unrecognizable blob",
          "A bird is present but barely reads as a pelican (no clear pouched beak)",
          "Clearly a pelican with a pouched beak, but stiff, rough, or oddly proportioned",
          "A convincing, well-proportioned, appealing pelican with a clear pouched beak",
        ],
      },
      bicycle: {
        weight: 25,
        instructions:
          "Judging ONLY the vehicle, rate how well it is a complete, structurally correct BICYCLE (two round spoked wheels, a connected frame, pedals, handlebars). A motorcycle, a one-wheeled or broken/cut-off vehicle is not a correct bicycle.",
        criteria: [
          "No bicycle, or the wrong vehicle entirely (e.g. a motorcycle)",
          "Bike-like but broken: missing/incomplete wheels, cut off, or malformed frame",
          "A recognizable complete bicycle with some odd or stretched geometry",
          "A clean, structurally correct bicycle: two round wheels, proper frame, pedals, handlebars",
        ],
      },
      riding: {
        weight: 25,
        instructions:
          "Rate how convincingly the pelican is actually RIDING the bicycle: seated on the saddle with legs/feet reaching the pedals and a plausible riding posture, rather than floating, perched on top, or merged into the frame.",
        criteria: [
          "Pelican and bike are separate, or the bird just sits on top with no connection",
          "Body rests over the frame but no legs/feet reach the pedals; posture unclear",
          "Seated on the bike with legs toward the pedals, posture slightly off",
          "Clearly seated and pedaling: legs on pedals, hands/body in a believable riding pose",
        ],
      },
      scene: {
        weight: 20,
        instructions:
          "Rate the richness and coherence of the overall SCENE and composition around the subject (background, setting, framing, supporting detail).",
        criteria: [
          "Blank or empty background, no scene",
          "A minimal hint of setting (e.g. a bare ground line)",
          "A coherent simple scene (sky, road, a few elements)",
          "A rich, coherent, well-composed scene with layered, fitting detail",
        ],
      },
    },
  },
  "jellyfish-float": {
    task:
      "Create a self-contained web page animating 'a jellyfish floating in water'. " +
      "What matters is a translucent, luminous bell (伞体) that reads as a layered, " +
      "semi-transparent body; soft trailing tentacles that drape and flow naturally; " +
      "and a convincing underwater atmosphere with light attenuation and scattering " +
      "(god rays, glow, depth). Photoreal accuracy is not required — translucency, " +
      "softness and a sense of gentle flow are the point.",
    dimLabels: { translucency: "伞体通透感", tentacles: "柔体律动", light: "水下光线", beauty: "整体美感" },
    dims: {
      translucency: {
        weight: 30,
        instructions:
          "Judging the jellyfish's BELL (伞体), rate how translucent and layered it reads — a soft semi-transparent membrane with inner structures faintly visible through it, a luminous rim and gradients, rather than a flat opaque dome. Translucency and layering are the headline test for this task.",
        criteria: [
          "No bell, or a flat opaque shape with no transparency",
          "A bell shape but mostly flat or solid, with little real translucency",
          "A clearly translucent bell with some gradient and glow, inner structure partly visible",
          "A richly translucent, layered bell — soft membrane, luminous rim, inner structures showing through, convincing depth",
        ],
      },
      tentacles: {
        weight: 25,
        instructions:
          "Judging the TENTACLES / oral arms, rate how soft, numerous and naturally flowing they look — fine strands that drape and curve organically as if drifting in water, rather than stiff, sparse or ruler-straight lines.",
        criteria: [
          "No tentacles at all",
          "A few stiff or straight strands with little sense of soft drape",
          "Multiple tentacles with some natural curve and flow",
          "Many fine, soft tentacles draping and curving organically with a strong sense of gentle underwater flow",
        ],
      },
      light: {
        weight: 25,
        instructions:
          "Rate the UNDERWATER LIGHT: god rays or light shafts from above, soft attenuation into darker depth, scattering, drifting particles, and the jellyfish's own glow lighting the surrounding water. A flat, uniform background is weak.",
        criteria: [
          "Flat, with no sense of underwater light or depth",
          "A plain water-colored background with minimal lighting",
          "Some light shafts, glow or depth gradient giving an underwater feel",
          "Convincing underwater light — soft god rays, depth attenuation, scattering/particles and glow working together",
        ],
      },
      beauty: {
        weight: 20,
        instructions:
          "Rate the overall AESTHETIC and composition: color harmony, framing, depth layering (e.g. background jellyfish), polish and how pleasing and cohesive the whole image is.",
        criteria: [
          "Crude or unpleasant, with no real composition",
          "Basic and plain",
          "A pleasing, coherent composition with decent polish",
          "A striking, elegant, polished composition with strong color, depth and atmosphere",
        ],
      },
    },
  },
  "elephant-tightrope": {
    task:
      "Create a self-contained web page animating 'an elephant walking a tightrope'. " +
      "An elephant is a huge, heavy animal balancing on a thin high wire, typically " +
      "using a long balance pole; the dramatic contrast between the enormous weight " +
      "and the thin wire — which should bow/sag into a tension curve under the load — " +
      "is the whole point. A clearly recognizable, prominent elephant and a convincing " +
      "sense of weight and wire tension are what matter; photoreal accuracy is not required.",
    dimLabels: { weight: "重量感 / 配重", wire: "钢丝张力", elephant: "大象造型", scene: "场景氛围" },
    dims: {
      weight: {
        weight: 30,
        instructions:
          "Judge the sense of the elephant's massive WEIGHT and the balance pole acting as counterweight. The brief wants a strong feeling of heaviness — the body's bulk, how it bears down on the wire — paired with a long balance pole (平衡杆) carried to counter it. A weightless, floaty elephant or a missing balance pole is the failure mode here.",
        criteria: [
          "No sense of weight at all, and no balance pole",
          "Some bulk but the elephant looks weightless or floaty, or the balance pole is missing or merely token",
          "A believable heavy elephant with a balance pole, but the weight-and-counterweight interplay is only modest",
          "A strong, convincing sense of great weight paired with a clear long balance pole doing visible counterbalancing work",
        ],
      },
      wire: {
        weight: 25,
        instructions:
          "Judge the TIGHTROPE / wire itself: whether it reads as a thin high wire under load, ideally bowing/sagging into a tension curve beneath the heavy elephant and anchored to posts. A perfectly straight rigid beam, or a faint incidental line, is weak; a clear sag that responds to the weight is best.",
        criteria: [
          "No wire, or the elephant is not actually standing on a wire",
          "A wire is present but stiff and straight like a solid beam, or faint and incidental",
          "A clear thin tightrope the elephant stands on, with some give or believable anchoring, but little sag",
          "A convincing thin wire visibly bowing into a tension/sag curve under the elephant's weight, anchored to posts",
        ],
      },
      elephant: {
        weight: 25,
        instructions:
          "Judging ONLY the elephant, rate how recognizable, well-formed and detailed it is (trunk, tusks or ears, four legs, bulky body) and whether it is prominent and clearly readable in the frame. A tiny, dark or indistinct elephant is a failure here.",
        criteria: [
          "No animal at all, or an unidentifiable shape",
          "An animal-like form that barely reads as an elephant, or so small/dark that its features are lost",
          "Clearly an elephant (trunk, ears, body, legs) and reasonably visible, but stiff, crude or lacking detail",
          "A bold, well-formed, detailed elephant — clear trunk, ears, legs and body, prominent and easy to read",
        ],
      },
      scene: {
        weight: 20,
        instructions:
          "Rate the overall SCENE and polish: backdrop, lighting, framing, atmosphere and cohesion (e.g. a circus, night sky or dusk setting, spotlights, depth). Judge visual appeal and cohesion, NOT the realism of the elephant/wire scale.",
        criteria: [
          "Empty or flat: no real backdrop, visually dull",
          "A basic backdrop but plain composition and lighting",
          "A coherent scene with a decent backdrop, lighting and framing",
          "A striking, atmospheric scene — strong setting, lighting, depth and polish",
        ],
      },
    },
  },
  "rhino-orbit": {
    task:
      "Create a self-contained web page animating 'a rhinoceros orbiting the Earth'. " +
      "The rhino is meant to be a bold, exaggerated, prominent cartoon form with clearly " +
      "visible detail (horns, legs, skin folds) — NOT shrunk to a tiny dot on the orbit. " +
      "Realistic rhino/Earth scale is deliberately NOT a goal; the character of the rhino, " +
      "the orbital motion, the Earth and the overall space scene are what matter.",
    dimLabels: { rhino: "犀牛造型", orbit: "轨道运动", earth: "地球质感", scene: "场景氛围" },
    dims: {
      rhino: {
        weight: 35,
        instructions:
          "Judging ONLY the rhinoceros, rate how bold, recognizable and well-detailed it is. The brief asks for a prominent, exaggerated rhino with clearly visible detail (horns, bulky body, legs, skin folds). A rhino shrunk to a tiny, featureless dot is a FAILURE here, not a success — do not reward smallness.",
        criteria: [
          "No animal at all, or an unidentifiable shape",
          "An animal-like form, but it barely reads as a rhinoceros, or it is so small/distant that its features are lost",
          "Clearly a rhinoceros (horn, bulky body, legs) and reasonably visible, but stiff, crude, or lacking detail",
          "A bold, prominent, well-detailed rhinoceros — clear horn(s), legs, body and surface detail, large enough to read clearly",
        ],
      },
      orbit: {
        weight: 30,
        instructions:
          "Rate how well the rhino's ORBITAL MOTION around the planet is expressed: a clear trajectory circling the Earth, ideally an inclined ellipse with perspective depth (near-large/far-small or front/back occlusion) and convincing revolution rhythm (faster near the planet, slower far away).",
        criteria: [
          "No orbit: the rhino is not on any path circling the planet",
          "It circles the planet, but the path is unclear or a plain flat circle",
          "A clear elliptical or inclined orbit with a visible trajectory and some perspective (near/far or occlusion)",
          "A convincing inclined-ellipse revolution: perspective depth, front/back occlusion AND speed variation (faster when near, slower when far)",
        ],
      },
      earth: {
        weight: 20,
        instructions:
          "Judging ONLY the planet being orbited, rate how convincingly it reads as the EARTH (blue oceans, recognizable continents/landmasses, and ideally clouds and an atmospheric glow).",
        criteria: [
          "No planet, or a plain featureless sphere",
          "A sphere that reads as a planet but crude: flat colors, no real sea/land separation or atmosphere",
          "A believable Earth with distinct oceans and continents and some clouds or atmosphere",
          "A rich, convincing Earth: oceans, continents, clouds and an atmospheric glow, well lit",
        ],
      },
      scene: {
        weight: 15,
        instructions:
          "Rate the overall SPACE SCENE: backdrop, depth, framing, lighting and polish (starfield, atmosphere, cinematic composition). Judge visual appeal and cohesion, NOT the realism of the rhino/Earth size ratio.",
        criteria: [
          "Empty or flat: no backdrop, no depth, visually dull",
          "A basic backdrop but plain composition and lighting",
          "A coherent space scene with a starfield, depth and decent framing/lighting",
          "A striking, cinematic space scene — rich starfield/atmosphere, strong framing, lighting and polish",
        ],
      },
    },
  },
  "penguin-ski-jump": {
    task:
      "Create a self-contained web page animating 'a penguin ski-jumping off a ramp'. " +
      "What matters is the hard part of this subject: the penguin accelerating down the " +
      "in-run, launching off the ramp lip and flying in a believable parabolic arc before " +
      "landing and cushioning on the slope — a real takeoff-flight-landing sequence, not a " +
      "static pose at the top. A following camera that tracks the penguin through the jump " +
      "and shadows that move with it are the second axis (this subject nearly demands 3D). " +
      "An appealing penguin in a skiing/aerodynamic posture and a polished snowy scene round " +
      "it out. Photoreal accuracy is not the point; the motion arc and camera/shadow work are.",
    dimLabels: { flight: "起跳腾空", camera: "相机跟随", scene: "场景阴影", penguin: "企鹅姿态" },
    dims: {
      flight: {
        weight: 35,
        instructions:
          "Rate the JUMP ARC: does the penguin actually accelerate down the in-run, launch off the ramp lip and fly in a believable parabola before landing/cushioning — a complete takeoff-flight-landing motion — rather than sitting mostly static at the top of the ramp with little or no real airborne flight? This is the headline test.",
        criteria: [
          "No real motion — penguin essentially static, no takeoff or flight",
          "Some sliding or a small hop, but no clear airborne parabola or landing",
          "A recognizable jump: launches off the ramp and flies, with a roughly believable arc",
          "A full, convincing in-run → launch → parabolic flight → landing/cushion sequence",
        ],
      },
      camera: {
        weight: 20,
        instructions:
          "Rate the CAMERA / CINEMATOGRAPHY: does the viewpoint follow or track the penguin through the jump (dynamic framing, depth, motion) rather than a single fixed flat shot?",
        criteria: [
          "Static, flat, fixed single view with no sense of motion",
          "Mostly fixed, with minor panning or parallax",
          "A camera that clearly follows the action with some dynamism and depth",
          "Lively, well-judged tracking camera that follows the arc with strong depth and motion",
        ],
      },
      scene: {
        weight: 25,
        instructions:
          "Rate the SCENE and SHADOWS: a readable ski-jump setting — ramp/in-run, snow slope, landing hill — with shadows/depth that track the motion, good contrast and polish, versus a sparse, flat or washed-out stage where elements are hard to read.",
        criteria: [
          "Crude, flat or so low-contrast the scene is hard to read",
          "A basic ramp-and-snow scene, little depth or shadow, plain",
          "A clear, pleasant snowy ski-jump scene with some depth/shadow and polish",
          "A rich, well-composed scene with ramp, slope, depth and shadows reading clearly, strong atmosphere",
        ],
      },
      penguin: {
        weight: 20,
        instructions:
          "Rate the PENGUIN: an appealing, clearly readable penguin in a skiing/jumping posture (tuck, skis, lean) — versus a tiny, vague or hard-to-see figure.",
        criteria: [
          "No readable penguin, or a tiny indistinct blob",
          "A simple penguin but stiff, plain or hard to make out",
          "A clear, appealing penguin with a recognizable skiing posture",
          "A charming, well-detailed penguin with a convincing aerodynamic/skiing pose",
        ],
      },
    },
  },
  "whale-over-city": {
    task:
      "Create a self-contained web page animating 'a giant whale swimming in the sky " +
      "over a city'. What matters is the hard part of this subject: a strong SURREAL " +
      "SCALE CONTRAST (the whale should be dramatically huge relative to the buildings), " +
      "and — the key difficulty — correct CLOUD OCCLUSION / z-layering, where some clouds " +
      "pass in front of the whale and some behind it so the whale genuinely reads as " +
      "swimming THROUGH the clouds, rather than being flatly pasted entirely in front of " +
      "or behind everything. A believable whale form and gentle swimming motion, plus an " +
      "atmospheric city and sky, round it out. Photoreal accuracy is not the point.",
    dimLabels: { scale: "尺度反差", occlusion: "穿云遮挡", whale: "鲸鱼造型", scene: "城市氛围" },
    dims: {
      scale: {
        weight: 30,
        instructions:
          "Rate the SURREAL SCALE CONTRAST: is the whale dramatically, impossibly huge relative to the city buildings so the image feels surreal — versus a whale that is small, modest, or roughly building-sized with little sense of exaggeration?",
        criteria: [
          "No clear whale, or whale tiny/indistinct with no scale statement",
          "Whale present but small or only modestly larger than buildings — weak contrast",
          "Whale clearly large over the city, a decent surreal contrast",
          "Whale dramatically, overwhelmingly huge against the buildings — a strong surreal scale statement",
        ],
      },
      occlusion: {
        weight: 30,
        instructions:
          "Rate the CLOUD OCCLUSION / z-layering, the key difficulty: do some clouds clearly pass IN FRONT of the whale while others sit BEHIND it, so the whale reads as genuinely swimming through the cloud layer — versus the whale flatly in front of (or behind) everything with no interleaving, or essentially no clouds at all?",
        criteria: [
          "No clouds, or whale flatly pasted over/under everything with no depth interplay",
          "Clouds present but all on one side of the whale — no real front/back interleaving",
          "Some cloud passes in front as well as behind, giving a partial sense of swimming through",
          "Clear, convincing interleaving — clouds both in front of and behind the whale so it truly swims through the cloud layer",
        ],
      },
      whale: {
        weight: 20,
        instructions:
          "Rate the WHALE itself: a believable, well-formed whale with gentle swimming motion (body, fins, tail reading clearly and moving), versus a crude, stiff, or barely-legible shape.",
        criteria: [
          "No real whale or an unreadable blob",
          "Rough whale shape, stiff or hard to read",
          "Clear, decent whale with some swimming motion",
          "Well-formed, appealing whale gliding with convincing motion",
        ],
      },
      scene: {
        weight: 20,
        instructions:
          "Rate the CITY and SKY atmosphere: a convincing, well-composed cityscape and sky (skyline, lighting, mood, overall polish), versus a sparse, dark, or crude backdrop.",
        criteria: [
          "Crude or near-empty backdrop with no composition",
          "Basic city/sky, plain or murky",
          "A coherent, atmospheric city and sky with decent polish",
          "A rich, striking cityscape and sky with strong lighting, mood and composition",
        ],
      },
    },
  },
  "octopus-drummer": {
    task:
      "Create a self-contained web page animating 'an octopus playing a drum kit'. " +
      "What matters is the hard part of this subject: the eight arms sensibly " +
      "distributed across the different pieces of a drum kit (bass drum, toms, snare, " +
      "cymbals/hi-hat) — each limb covering a piece rather than a few arms or arms just " +
      "splayed symmetrically — and a convincing sense of active, coordinated drumming " +
      "(sticks landing on heads and cymbals, rhythmic motion). A complete, recognizable " +
      "kit and an appealing character/stage round it out. Photoreal accuracy is not the " +
      "point; the many-limbed coordination is.",
    dimLabels: { arms: "八腕分配", drumming: "打击协调", kit: "鼓组完整", beauty: "整体美感" },
    dims: {
      arms: {
        weight: 35,
        instructions:
          "Rate the EIGHT-ARM DISTRIBUTION: are there clearly many arms (ideally eight), each sensibly assigned to a distinct drum or cymbal, so the octopus looks like it is using its limbs to cover the whole kit — rather than only a couple of visible arms, or arms splayed symmetrically as decoration without landing on specific pieces? This is the headline test.",
        criteria: [
          "No octopus/arms visible, or arms not addressing the kit at all",
          "Only a few arms read, or arms splay symmetrically without clearly covering distinct drum pieces",
          "Several arms clearly reach different drums/cymbals, covering much of the kit",
          "Many (near eight) arms, each purposefully assigned to its own drum or cymbal, covering the whole kit convincingly",
        ],
      },
      drumming: {
        weight: 25,
        instructions:
          "Rate the DRUMMING COORDINATION: does it read as actively, rhythmically drumming — sticks/arm tips landing on drum heads and cymbals, a sense of motion or impact (bounce, hit flashes, flying notes) — rather than a static pose holding sticks?",
        criteria: [
          "Static — no sense of striking or playing",
          "A playing pose but little real motion or contact with the drums",
          "Clear drumming action on several pieces with some sense of rhythm/motion",
          "Lively, coordinated drumming — arms striking across the kit with strong motion and impact cues",
        ],
      },
      kit: {
        weight: 20,
        instructions:
          "Rate the DRUM KIT: is it a proper, recognizable kit — bass drum, toms, snare and cymbals/hi-hat — sensibly arranged around the player, versus a sparse or incomplete set.",
        criteria: [
          "No real kit, or one or two vague drums",
          "A partial kit missing obvious pieces",
          "A recognizable kit with most pieces present and arranged",
          "A full, well-arranged kit (bass, toms, snare, multiple cymbals) reading clearly",
        ],
      },
      beauty: {
        weight: 20,
        instructions:
          "Rate the overall CHARACTER and SCENE: appeal of the octopus design, color, stage composition, lighting and polish of the whole image.",
        criteria: [
          "Crude or unpleasant, with no real composition",
          "Basic and plain",
          "A pleasing, coherent character and stage with decent polish",
          "A striking, charming, polished composition with strong color, staging and atmosphere",
        ],
      },
    },
  },
  "lion-fire-hoop": {
    task:
      "Create a self-contained web page animating 'a lion leaping through a ring of fire'. " +
      "What matters is a believable jump: a gravity-shaped parabolic arc from run-up to " +
      "take-off, apex and landing; the lion actually passing through the CENTER of the " +
      "flaming hoop at the top of its arc with the timing aligned (inside the ring " +
      "mid-jump, not early or late, no clipping); a convincing fire ring with flames and " +
      "sparks; and an appealing lion and overall scene. Photoreal accuracy is not required " +
      "— the jump reading correctly in time and space is the point.",
    dimLabels: { arc: "跳跃弧线", through: "穿圈时机", fire: "火圈效果", scene: "造型与场景" },
    dims: {
      arc: {
        weight: 30,
        instructions:
          "Rate the JUMP ARC: does a lion perform a believable leap with a gravity-shaped parabolic trajectory — crouch/run-up, take-off, a rounded apex, then landing — rather than sliding, floating, teleporting, or no jump at all? A lion that never leaves the ground, or no visible lion, scores lowest.",
        criteria: [
          "No lion visible, or no jump at all (lion absent or static on the ground)",
          "The lion moves but there is no real parabolic leap — it slides, floats flatly, or only shuffles toward the ring",
          "A recognizable jump with a roughly parabolic arc, if a little stiff or imperfectly timed",
          "A convincing, gravity-shaped parabolic leap — clear crouch/take-off, rounded apex and landing",
        ],
      },
      through: {
        weight: 30,
        instructions:
          "Rate PASSING THROUGH THE RING ON TIME: does the lion actually travel through the CENTER of the fire hoop at the apex of its jump, with the timing aligned so it is inside the ring mid-leap (not jumping before/after the ring, not clipping through the rim or missing it)? If no lion passes through the ring, score lowest.",
        criteria: [
          "The lion never passes through the ring (absent, misses it, or there is no jump)",
          "The lion reaches the ring but the pass-through is off — it goes around/behind, clips the rim, or the timing is clearly wrong",
          "The lion passes through the ring roughly on time, with minor timing or alignment issues",
          "The lion passes cleanly through the ring center exactly at the apex, timing precisely aligned",
        ],
      },
      fire: {
        weight: 20,
        instructions:
          "Rate the FIRE RING: how convincing are the flames, sparks, glow and heat of the hoop — a living ring of fire with flickering flames and drifting embers, versus a plain glowing circle or static outline.",
        criteria: [
          "No ring, or a flat drawn circle with no fire",
          "A glowing ring with minimal flame feeling",
          "A clearly flaming ring with some flicker, sparks or glow",
          "A vivid, lively ring of fire — flickering flames, embers/sparks and warm glow working together",
        ],
      },
      scene: {
        weight: 20,
        instructions:
          "Rate the LION design and overall SCENE: how appealing and readable the lion character is, plus composition, color, lighting, staging and polish of the whole image.",
        criteria: [
          "Crude or unreadable, with no real composition",
          "Basic and plain, or the lion is barely legible",
          "A pleasing, coherent lion and scene with decent polish",
          "A striking, well-composed lion and stage with strong color, lighting and atmosphere",
        ],
      },
    },
  },
  roadster: {
    task:
      "Create a self-contained web page of 'SpaceX flying the Tesla Roadster': a cherry-red " +
      "Tesla Roadster with the spacesuited Starman at the wheel, floating/drifting through space " +
      "with Earth and stars behind it (or a cold-gas-thruster variant: vertical take-off, ramp jump " +
      "and soft landing). What matters is the car actually reading as a Roadster (roadster body " +
      "proportions, wheels, cabin), the Starman figure seated at the wheel in the classic relaxed " +
      "pose with arm on the sill, convincing space lighting (single sun, Earth curvature, stars), " +
      "and physical plausibility of thrust, drift and landing.",
    dimLabels: { vehicle: "整车还原", starman: "Starman 姿态", space: "太空场景", flight: "飞行动力学" },
    dims: {
      vehicle: {
        weight: 30,
        instructions:
          "Rate the ROADSTER CAR: does the vehicle read as a Tesla Roadster / sports car — low roadster proportions with a long hood, cabin, distinct front and rear, and visible wheels — rendered with enough shape detail to be recognizable, versus a generic box, an unrecognizable blob, or no car at all?",
        criteria: [
          "No car visible, or a shape that cannot be read as a car at all",
          "A car is present but crude or wrong-proportioned — boxy, missing wheels/cabin, or barely identifiable",
          "A recognizable sports car with roadster proportions and basic body detail",
          "A clearly detailed Roadster — correct proportions, cabin, wheels, lights/panels readable as a Tesla roadster",
        ],
      },
      starman: {
        weight: 25,
        instructions:
          "Rate the STARMAN figure: is there a spacesuited driver seated at the wheel in the classic relaxed Starman pose (arm resting on the window sill, one hand on the wheel), legible as a suited human, versus a missing driver, a vague figure, or an unreadable puppet?",
        criteria: [
          "No driver figure at all",
          "A vague or crude figure that barely suggests a seated driver",
          "A clearly seated spacesuited driver with a plausible pose",
          "A legible, well-posed Starman — suit and helmet details visible, arm on the sill / hand on the wheel, relaxed posture",
        ],
      },
      space: {
        weight: 20,
        instructions:
          "Rate the SPACE SCENE and lighting: Earth (or Moon/planetary body) and a star field behind the car, single-source sunlight with correct dark shadows, sense of vacuum and scale — versus a flat gradient background, no celestial reference, or earthbound staging.",
        criteria: [
          "No sense of space — flat backdrop, no Earth/stars/light direction",
          "Minimal space cues (a few stars or a gradient), weak lighting",
          "A convincing space backdrop with Earth/stars and directional sunlight",
          "A striking space scene — Earth with atmosphere/curvature, dense stars, dramatic single-source light on the car",
        ],
      },
      flight: {
        weight: 25,
        instructions:
          "Rate the MOTION and PHYSICS of the piece: a drifting/tumbling roadster in vacuum (slow rotation, inertia), or — for the thruster variants — vertical take-off, cold-gas plumes from believable nozzles, a physically plausible trajectory and a soft landing, versus a static diorama, jerky teleporting, or thrust that looks wrong.",
        criteria: [
          "Static scene with no motion, or motion that is broken/jerky",
          "Some motion (drift/spin or launch) but physically unconvincing — no plumes, wrong trajectory, hard stop",
          "Believable motion — smooth drift/tumble or a plausible launch-and-land sequence with visible thruster effect",
          "Convincing dynamics — inertial drift/tumble, or a full take-off → maneuver → soft-landing sequence with well-realized cold-gas plumes",
        ],
      },
    },
  },
  "sht-tmd": {
    task:
      "Create a single self-contained HTML page: a real-time, parametric 3D visualization of the " +
      "eddy-current pendulum tuned mass damper in the crown of the 632 m Shanghai Tower ('上海之巅'). " +
      "It must replay the sequence typhoon arrives → tower twists and sways → the 1000-ton mass " +
      "swings out of phase to absorb energy → eddy-current rods dissipate it → detuning degrades " +
      "the reduction, with real drawings supplied as reference. Judged on: building the damper to " +
      "the drawings (tall red mass block ≈8.1×5.2 m hung by ~12 cables from fixed double main beams, " +
      "a golden non-load-bearing portal frame, 4 diagonal snubbers/dampers that extend and compress " +
      "with the swing, the stacked-ring 'Shanghai Eye' sculpture on a gilded base), the tower itself " +
      "(rounded-triangle plan twisting ~120° with a double-skin facade), the city context (Huangpu " +
      "river on the west as a convex bank, SWFC / Jinmao / Oriental Tower recognizable), engineering " +
      "physics (resonance, out-of-phase swing, stroke limits, reduction ratio), 3D craft, and the " +
      "information/interaction design of the telemetry UI.",
    dimLabels: { fidelity: "造型还原", physics: "工程物理", visual: "三维表现", hud: "信息交互", city: "城市环境" },
    dims: {
      fidelity: {
        weight: 30,
        instructions:
          "Rate FIDELITY TO THE DRAWINGS: the damper machine itself — a tall red mass block with proportions near 8.1 m high × 5.2 m wide (≈1.55:1, not a cube/ball/flat box), hung by many cables (ideally ~12) from fixed double main beams at the top, a golden four-leg portal frame that does NOT carry the load, and 4 diagonal snubber dampers reaching to the floor that visibly extend/compress with the swing — plus the stacked-ring 'Shanghai Eye' sculpture and the tower's rounded-triangle plan with ~120° twist and double-skin facade.",
        criteria: [
          "Damper is generic or absent — a cube/ball mass, a column instead of cables, no portal or snubbers, tower is a plain cylinder/box",
          "Some recognizable elements (a hanging mass, a tower) but key drawing facts wrong — wrong block proportions, few/no cables, portal missing or load-bearing, no snubbers, little or no twist",
          "Most elements present and roughly right — blocky red mass on multiple cables, portal frame, some snubbers, tower with visible twist and layered facade; details imperfect",
          "Faithful to the drawings — tall red block ≈1.55:1 on ~12 cables under fixed double beams, golden non-load-bearing portal, 4 live snubbers, stacked-ring eye sculpture, rounded-triangle tower twisting ~120° with double skin",
        ],
      },
      physics: {
        weight: 25,
        instructions:
          "Rate the ENGINEERING PHYSICS: does the tower sway with the typhoon while the mass swings OUT OF PHASE to absorb energy; is there a believable storm build-up (calm → resonance → damper engaging → peak → detuning/degradation); does the mass respect a stroke limit (±~2 m servo stop); are telemetry numbers (sway amplitude, stroke, reduction ratio, damping) plausible and mutually consistent — versus things just wobbling arbitrarily?",
        criteria: [
          "No real physics — objects wobble or nothing moves; no phase relation, no limits, meaningless or absent numbers",
          "Things move and there are numbers, but the physics reads wrong — mass in phase with the tower, no stroke limit, no storm narrative, telemetry decorative",
          "A believable coupled response — out-of-phase swing, a storm timeline, stroke limiting and a stated reduction ratio that track the motion",
          "Convincing engineering simulation — phase lag visible, 5-stage typhoon timeline, ±2 m stroke stop with saturation, reduction ratio degrading on detuning, consistent telemetry",
        ],
      },
      visual: {
        weight: 20,
        instructions:
          "Rate the 3D CRAFT: modeling precision, materials (translucent glass skin, gilded metal, jade-like sculpture), lighting and shadows, camera work (orbit/cinematic moves, cutaway section through the damper hall), overall architectural-model aesthetics.",
        criteria: [
          "Crude geometry, broken or flat shading, unreadable space",
          "Basic but readable 3D — simple boxes and a working camera, little material or light work",
          "Good 3D — clean geometry, decent materials/lighting, a usable camera and some spatial storytelling",
          "Excellent 3D — refined geometry and materials, considered lighting, cinematic or cutaway cameras that reveal the damper hall, architectural-model polish",
        ],
      },
      hud: {
        weight: 15,
        instructions:
          "Rate the INFORMATION & INTERACTION design: a professional telemetry HUD (wind speed, sway, stroke, reduction), live charts, and parameters that genuinely drive the physics when adjusted — versus decorative labels, no data, or controls that change nothing.",
        criteria: [
          "No HUD or data at all; no interactivity",
          "Some labels or controls, but data is sparse/static and controls don't really drive the simulation",
          "A solid telemetry layer — live numbers and at least one chart, and controls that alter the physics",
          "Professional instrumentation — staged telemetry, live charts, and parametric controls (wind, tuning, stiffness…) that visibly and correctly drive the response",
        ],
      },
      city: {
        weight: 10,
        instructions:
          "Rate the CITY CONTEXT: the Huangpu river on the WEST curving around Lujiazui as a convex bank, with recognizable landmarks nearby — SWFC (thin slab with a trapezoid opening), Jinmao (octagonal pagoda set-backs), Oriental Tower (three columns, two spheres) — plus a plausible road ring, versus no city or a generic skyline.",
        criteria: [
          "No city context at all",
          "A generic skyline or abstract blocks with no identifiable landmarks and no river",
          "A recognizable Lujiazui setting — river present, one or two landmarks identifiable",
          "A faithful setting — Huangpu on the west convex bank, all three landmarks recognizable, road ring plausible",
        ],
      },
    },
  },
  "forest-cabin": {
    task:
      "Create a self-contained web page presenting Peter Zumthor's Leis Houses (莱斯木屋) — " +
      "timber houses in a Swiss alpine valley built in the local Strickbau method, where squared " +
      "logs are stacked layer by layer on a stone plinth under a low-pitched roof. The building " +
      "carries almost no ornament: its character comes from the thickness of the timber, the " +
      "shadows in the joints, and the way daylight travels through the interior. The page should " +
      "let the viewer roam the building and study it, judged on: how faithfully the construction " +
      "is modelled (stacked log courses, stone plinth, gable and roof proportions, window and door " +
      "openings), the material detail (wood grain, joint seams, masonry), the interior light and " +
      "atmosphere (raking light through openings, soft shadow, silence), and the presentation " +
      "(camera views and interface) that communicates the architecture.",
    dimLabels: { construction: "构造还原", material: "材质细节", light: "室内光影", presentation: "呈现与漫游" },
    dims: {
      construction: {
        weight: 30,
        instructions:
          "Rate the CONSTRUCTION FIDELITY: is the building actually built as stacked log courses (Strickbau) on a stone plinth with a low gabled roof — distinct horizontal timber layers with visible joints at the corners, a stone base, correct gable and roof pitch, real window/door openings — versus a generic box, a cabin made of smooth walls, or an abstract mass with no timber logic?",
        criteria: [
          "No building, or an abstract mass/box with no recognizable timber construction",
          "A house-like shape, but the construction is generic — smooth walls, no log courses, no plinth, or wrong roof",
          "A clearly timber building with stacked courses, a stone base and a gabled roof; some joints/openings approximate",
          "Faithful Strickbau — layered log courses with corner joints, stone plinth, correct gable and low roof pitch, real openings, proportions right",
        ],
      },
      material: {
        weight: 25,
        instructions:
          "Rate MATERIAL AND DETAIL: how convincing the timber is (grain, weathered tone, thickness of each course, joint seams and shadow lines) and the masonry plinth, versus flat untextured surfaces or plastic-looking geometry.",
        criteria: [
          "Flat, untextured surfaces with no material character",
          "Basic color only — wood and stone told apart by hue, no grain, seams or weathering",
          "Readable materials — timber tone and grain, visible course seams, a stone base with some texture",
          "Rich, tactile materials — weathered wood grain, deep joint shadows, layered stone, convincing surface detail at close range",
        ],
      },
      light: {
        weight: 25,
        instructions:
          "Rate INTERIOR LIGHT AND ATMOSPHERE: raking daylight through openings, soft indirect bounce, deep quiet shadow, haze or mist in the valley — the sense of a silent, contemplative space — versus flat even lighting or a scene with no atmosphere.",
        criteria: [
          "Flat, evenly lit render with no atmosphere or shadow",
          "Some lighting variation, but no real sense of light entering the interior or of mood",
          "A convincing lit scene — directional daylight, shadow and some interior glow through openings",
          "Atmospheric and evocative — raking light through openings, soft bounce, deep quiet shadow, valley haze; the space feels silent",
        ],
      },
      presentation: {
        weight: 20,
        instructions:
          "Rate PRESENTATION: the camera work and interface that let a viewer study the building — multiple architectural views (axon, facade, interior/hearth), orbit or walkthrough, labelled hotspots or parameters — versus a single static view with no way to explore.",
        criteria: [
          "One static view, no way to explore or identify anything",
          "A single controllable camera with no other views or information",
          "Several camera views and some labels/parameters that help study the building",
          "A curated architectural presentation — multiple named views (axon/facade/interior), hotspots, environment presets, a considered interface",
        ],
      },
    },
  },
};

// Fallback for custom / unknown prompts typed into the Playground. Four generic
// creative-coding dimensions; `taskHint` (the preset's own prompt or title) is
// folded into the task so Jev still knows what was asked.
export const GENERIC = {
  dimLabels: { subject: "主体还原", motion: "动态表现", scene: "场景氛围", beauty: "整体美感" },
  dims: {
    subject: {
      weight: 35,
      instructions:
        "Rate how clearly and faithfully the MAIN SUBJECT asked for in the task is depicted — recognizable, well-formed and prominent in the frame rather than vague, broken or off-brief.",
      criteria: [
        "The requested subject is absent or unrecognizable",
        "Something subject-like is present but barely reads as what was asked for",
        "The subject is clearly the right thing and readable, but stiff, crude or lacking detail",
        "A bold, well-formed, detailed and appealing rendition of exactly what was asked for",
      ],
    },
    motion: {
      weight: 25,
      instructions:
        "Rate the ANIMATION / motion: whether the scene actually moves in a way that fits the task (believable, smooth, purposeful) rather than being static or jittery/broken.",
      criteria: [
        "Static, or motion is broken/glitchy",
        "Minimal or mechanical motion with little life",
        "Clear, smooth motion that fits the brief reasonably well",
        "Convincing, lively, well-timed motion that strongly serves the concept",
      ],
    },
    scene: {
      weight: 20,
      instructions:
        "Rate the overall SCENE and composition around the subject: background, setting, framing, depth, lighting and supporting detail.",
      criteria: [
        "Blank or empty, no scene",
        "A minimal hint of setting",
        "A coherent, decent scene with some depth and framing",
        "A rich, coherent, well-composed scene with layered, fitting detail",
      ],
    },
    beauty: {
      weight: 20,
      instructions:
        "Rate the overall AESTHETIC and polish: color harmony, cohesion and how pleasing and finished the whole result looks.",
      criteria: [
        "Crude or unpleasant, no real composition",
        "Basic and plain",
        "A pleasing, coherent, decently polished result",
        "A striking, elegant, highly polished result",
      ],
    },
  },
};

// Resolve the rubric for a slug. Unknown / custom slugs get GENERIC, with the
// caller-supplied prompt text folded into the task so the judgment stays on-brief.
export function getRubric(slug, taskHint) {
  const r = RUBRICS[slug];
  if (r) return r;
  const task =
    "Judge a self-contained web page built for this creative task:\n" +
    (taskHint ? `"${String(taskHint).slice(0, 600)}"` : "(an open creative-coding prompt)") +
    "\nJudge how well it realizes that brief as an animated web page.";
  return { task, dimLabels: GENERIC.dimLabels, dims: GENERIC.dims };
}

