// Quad Cortex Preset Recommendation Database
// Each preset defines a signal chain for guitar and bass

const PRESET_DB = [
  {
    song: "Comfortably Numb",
    artist: "Pink Floyd",
    genre: "Progressive Rock",
    year: 1979,
    toneDescription: "David Gilmour's legendary solo tone — warm, singing sustain with lush modulation and spacious delays. Clean rhythm parts with subtle chorus.",
    guitar: {
      nodes: [
        { type: "gate", name: "Noise Gate", model: "QC Gate", icon: "🔇", params: { Threshold: -55, Release: 20 } },
        { type: "compressor", name: "Compressor", model: "Dyna Comp", icon: "📊", params: { Sensitivity: 45, Output: 60, Attack: "Slow" } },
        { type: "drive", name: "Overdrive", model: "Tube Screamer", icon: "🔥", params: { Drive: 30, Tone: 55, Level: 70 } },
        { type: "amp", name: "Amp", model: "Hiwatt DR103", icon: "🎸", params: { Gain: 55, Bass: 50, Mid: 65, Treble: 60, Presence: 55, Master: 70 } },
        { type: "cab", name: "Cabinet", model: "WOS 4x12", icon: "📦", params: { Mic: "SM57", Position: 3, Distance: 2 } },
        { type: "eq", name: "EQ", model: "Parametric EQ", icon: "📈", params: { Low: 2, "Low-Mid": 3, "High-Mid": -1, High: 1 } },
        { type: "mod", name: "Chorus", model: "CE-2 Chorus", icon: "🌊", params: { Rate: 35, Depth: 50, Mix: 40 } },
        { type: "delay", name: "Delay", model: "Tape Delay", icon: "⏱️", params: { Time: 440, Feedback: 40, Mix: 30, "Tap Tempo": "Dotted 8th" } },
        { type: "reverb", name: "Reverb", model: "Plate Reverb", icon: "🏔️", params: { Decay: 65, "Pre-Delay": 40, Mix: 35, Damping: 50 } },
      ],
      notes: [
        "For the verse clean tone, reduce amp gain to 25 and disable the overdrive",
        "The iconic solo uses the Tube Screamer into the cranked Hiwatt for singing sustain",
        "Set delay to dotted eighth notes for the rhythmic pulse effect",
        "Chorus is subtle — keep mix around 40% for shimmer without overwhelming",
        "Use neck pickup for the solo, bridge pickup for rhythm parts"
      ]
    },
    bass: {
      nodes: [
        { type: "gate", name: "Noise Gate", model: "QC Gate", icon: "🔇", params: { Threshold: -50, Release: 30 } },
        { type: "compressor", name: "Compressor", model: "LA-2A Comp", icon: "📊", params: { "Peak Reduction": 55, Gain: 50 } },
        { type: "amp", name: "Amp", model: "Ampeg SVT", icon: "🎸", params: { Gain: 40, Bass: 65, Mid: 50, Treble: 45, Master: 60 } },
        { type: "cab", name: "Cabinet", model: "Ampeg 8x10", icon: "📦", params: { Mic: "RE20", Position: 2, Distance: 3 } },
        { type: "eq", name: "EQ", model: "Graphic EQ", icon: "📈", params: { "80Hz": 3, "200Hz": 1, "800Hz": -2, "3kHz": -1, "8kHz": -3 } },
        { type: "chorus", name: "Chorus", model: "CE-2 Chorus", icon: "🌊", params: { Rate: 20, Depth: 30, Mix: 25 } },
      ],
      notes: [
        "Roger Waters played with a pick for a defined, punchy tone",
        "Keep the bass tone warm and round — avoid too much treble",
        "Subtle chorus adds width but shouldn't be prominent",
        "Use flatwound strings if available for authentic feel"
      ]
    }
  },
  {
    song: "Enter Sandman",
    artist: "Metallica",
    genre: "Heavy Metal",
    year: 1991,
    toneDescription: "James Hetfield's scooped mid, tight rhythm tone. High gain with precise palm mutes and aggressive attack. The Black Album's polished metal sound.",
    guitar: {
      nodes: [
        { type: "gate", name: "Noise Gate", model: "QC Gate", icon: "🔇", params: { Threshold: -45, Release: 15 } },
        { type: "drive", name: "Overdrive", model: "Tube Screamer", icon: "🔥", params: { Drive: 10, Tone: 65, Level: 75 } },
        { type: "amp", name: "Amp", model: "Mesa Rectifier", icon: "🎸", params: { Gain: 75, Bass: 65, Mid: 35, Treble: 70, Presence: 65, Master: 65 } },
        { type: "cab", name: "Cabinet", model: "Mesa 4x12 V30", icon: "📦", params: { Mic: "SM57", Position: 2, Distance: 1 } },
        { type: "eq", name: "EQ", model: "Graphic EQ", icon: "📈", params: { "100Hz": 2, "400Hz": -4, "800Hz": -3, "2kHz": 2, "4kHz": 3 } },
        { type: "gate", name: "Gate 2", model: "QC Gate", icon: "🔇", params: { Threshold: -50, Release: 10 } },
      ],
      notes: [
        "Classic scooped mid tone — cut 400-800Hz range significantly",
        "The Tube Screamer is used as a boost (low drive, high level) to tighten the amp",
        "Keep the noise gate tight for precise palm mutes",
        "Use bridge pickup (EMG 81) position for rhythm",
        "Downtuned to Eb standard tuning"
      ]
    },
    bass: {
      nodes: [
        { type: "gate", name: "Noise Gate", model: "QC Gate", icon: "🔇", params: { Threshold: -48, Release: 20 } },
        { type: "compressor", name: "Compressor", model: "DBX 160", icon: "📊", params: { Threshold: -15, Ratio: "4:1", Attack: 10, Release: 80, Gain: 6 } },
        { type: "drive", name: "Overdrive", model: "SansAmp", icon: "🔥", params: { Drive: 55, Blend: 60, Treble: 50, Presence: 45, Level: 65 } },
        { type: "amp", name: "Amp", model: "Ampeg SVT", icon: "🎸", params: { Gain: 55, Bass: 60, Mid: 55, Treble: 50, Master: 65 } },
        { type: "cab", name: "Cabinet", model: "Ampeg 8x10", icon: "📦", params: { Mic: "D112", Position: 3, Distance: 2 } },
        { type: "eq", name: "EQ", model: "Parametric EQ", icon: "📈", params: { "Low Shelf": 3, "Low-Mid": -2, "High-Mid": 4, "High Shelf": -2 } },
      ],
      notes: [
        "Jason Newsted's bass was famously buried in the mix — don't replicate that mistake",
        "Use a SansAmp-style drive for grit and presence",
        "Heavier compression keeps the bass tight with the kick drum",
        "Boost high-mids for definition in the dense mix",
        "Downtuned to Eb standard to match guitars"
      ]
    }
  },
  {
    song: "Under the Bridge",
    artist: "Red Hot Chili Peppers",
    genre: "Alternative Rock",
    year: 1991,
    toneDescription: "John Frusciante's clean-to-crunch Strat tone. Glassy cleans with subtle breakup, warm and intimate. The intro is clean with chorus, building to overdriven chorus sections.",
    guitar: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "Dyna Comp", icon: "📊", params: { Sensitivity: 55, Output: 65, Attack: "Medium" } },
        { type: "amp", name: "Amp", model: "Marshall JCM800", icon: "🎸", params: { Gain: 35, Bass: 55, Mid: 65, Treble: 60, Presence: 50, Master: 55 } },
        { type: "cab", name: "Cabinet", model: "Marshall 4x12 G12", icon: "📦", params: { Mic: "SM57", Position: 3, Distance: 2 } },
        { type: "chorus", name: "Chorus", model: "CE-1 Chorus", icon: "🌊", params: { Rate: 30, Depth: 55, Mix: 45 } },
        { type: "reverb", name: "Reverb", model: "Spring Reverb", icon: "🏔️", params: { Decay: 45, Tone: 55, Mix: 30, Dwell: 40 } },
      ],
      notes: [
        "Intro uses positions 2 and 4 on a Strat (in-between positions)",
        "Keep the amp on the edge of breakup — clean but with warmth",
        "Chorus is essential for the intro shimmer",
        "For the heavier chorus sections, increase gain to 55 and add slight overdrive",
        "The verse is very clean — roll back guitar volume knob"
      ]
    },
    bass: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "LA-2A Comp", icon: "📊", params: { "Peak Reduction": 50, Gain: 55 } },
        { type: "amp", name: "Amp", model: "GK 800RB", icon: "🎸", params: { Gain: 45, Bass: 55, "Lo-Mid": 60, "Hi-Mid": 65, Treble: 55, Master: 60 } },
        { type: "cab", name: "Cabinet", model: "GK 4x10 + 1x15", icon: "📦", params: { Mic: "D112", Position: 2, Distance: 2 } },
        { type: "eq", name: "EQ", model: "Parametric EQ", icon: "📈", params: { "100Hz": 2, "250Hz": -1, "700Hz": 5, "2.5kHz": 4, "5kHz": 2 } },
      ],
      notes: [
        "Flea's tone is punchy and aggressive with lots of mids",
        "Play with fingers — the slap parts come later in their catalog",
        "Boost upper mids (700Hz-2.5kHz) for that signature bark",
        "GK amps are Flea's go-to — they have a naturally bright, punchy character",
        "Stingray-style bass with active electronics works best"
      ]
    }
  },
  {
    song: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    genre: "Hard Rock",
    year: 1987,
    toneDescription: "Slash's iconic Les Paul through Marshall tone. Warm, thick midrange crunch with sustain. The perfect balance of grit and clarity for that legendary intro riff.",
    guitar: {
      nodes: [
        { type: "gate", name: "Noise Gate", model: "QC Gate", icon: "🔇", params: { Threshold: -50, Release: 20 } },
        { type: "amp", name: "Amp", model: "Marshall JCM800", icon: "🎸", params: { Gain: 65, Bass: 55, Mid: 70, Treble: 65, Presence: 60, Master: 70 } },
        { type: "cab", name: "Cabinet", model: "Marshall 4x12 G12", icon: "📦", params: { Mic: "SM57", Position: 2, Distance: 1 } },
        { type: "eq", name: "EQ", model: "Parametric EQ", icon: "📈", params: { Low: 1, "Low-Mid": 3, "High-Mid": 2, High: -1 } },
        { type: "delay", name: "Delay", model: "Digital Delay", icon: "⏱️", params: { Time: 350, Feedback: 20, Mix: 15 } },
        { type: "reverb", name: "Reverb", model: "Room Reverb", icon: "🏔️", params: { Decay: 35, "Pre-Delay": 20, Mix: 20 } },
      ],
      notes: [
        "Slash uses an Alnico II Pro pickup in his Les Paul — set pickup selector to neck for intro",
        "The JCM800 is cranked — the gain is from the amp, not pedals",
        "Mids are key to Slash's tone — don't scoop them",
        "Very subtle delay and reverb for ambiance — not a wet sound",
        "Switch to bridge pickup for the solo for more bite",
        "Standard tuning, but Slash often tuned down half a step (Eb)"
      ]
    },
    bass: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "DBX 160", icon: "📊", params: { Threshold: -12, Ratio: "4:1", Attack: 15, Release: 100, Gain: 5 } },
        { type: "amp", name: "Amp", model: "GK 800RB", icon: "🎸", params: { Gain: 50, Bass: 60, "Lo-Mid": 55, "Hi-Mid": 50, Treble: 45, Master: 65 } },
        { type: "cab", name: "Cabinet", model: "GK 8x10", icon: "📦", params: { Mic: "RE20", Position: 2, Distance: 3 } },
      ],
      notes: [
        "Duff McKagan's bass is punchy and sits under the guitars without competing",
        "He used a Jazz Bass with rotosound swing bass strings",
        "Not much processing needed — clean, punchy, and solid",
        "Tune down to Eb to match Slash's tuning"
      ]
    }
  },
  {
    song: "Smells Like Teen Spirit",
    artist: "Nirvana",
    genre: "Grunge",
    year: 1991,
    toneDescription: "Kurt Cobain's raw, aggressive grunge tone. Fuzzy distortion with a lo-fi character. Extreme dynamic contrast between clean verses and distorted choruses.",
    guitar: {
      nodes: [
        { type: "gate", name: "Noise Gate", model: "QC Gate", icon: "🔇", params: { Threshold: -48, Release: 15 } },
        { type: "drive", name: "Distortion", model: "DS-1 Dist", icon: "🔥", params: { Distortion: 80, Tone: 50, Level: 70 } },
        { type: "amp", name: "Amp", model: "Fender Twin", icon: "🎸", params: { Gain: 60, Bass: 55, Mid: 50, Treble: 55, Presence: 45, Master: 75 } },
        { type: "cab", name: "Cabinet", model: "Fender 4x12", icon: "📦", params: { Mic: "SM57", Position: 4, Distance: 2 } },
        { type: "chorus", name: "Chorus", model: "Small Clone", icon: "🌊", params: { Rate: 40, Depth: 80, Mix: 55 } },
      ],
      notes: [
        "Use the DS-1 for the distorted parts — bypass it for the clean verse",
        "The Small Clone chorus is used on the clean verse sections",
        "Kurt used a Fender Jaguar/Mustang — humbuckers in the bridge",
        "Don't overthink the tone — raw and aggressive is the goal",
        "Standard tuning, dropped to Eb on some recordings",
        "The dynamic shift between clean and dirty is the key to this song"
      ]
    },
    bass: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "LA-2A Comp", icon: "📊", params: { "Peak Reduction": 60, Gain: 55 } },
        { type: "drive", name: "Overdrive", model: "SansAmp", icon: "🔥", params: { Drive: 40, Blend: 50, Treble: 45, Presence: 50, Level: 65 } },
        { type: "amp", name: "Amp", model: "Ampeg SVT", icon: "🎸", params: { Gain: 50, Bass: 65, Mid: 55, Treble: 45, Master: 65 } },
        { type: "cab", name: "Cabinet", model: "Ampeg 8x10", icon: "📦", params: { Mic: "D112", Position: 3, Distance: 2 } },
      ],
      notes: [
        "Krist Novoselic played a Gibson Ripper/Epiphone — deep, warm bass tone",
        "The SansAmp adds grit that helps the bass cut through Kurt's wall of distortion",
        "Keep it simple — Novoselic's bass lines are straightforward and powerful",
        "Follow the guitar chord roots during the chorus"
      ]
    }
  },
  {
    song: "Pride and Joy",
    artist: "Stevie Ray Vaughan",
    genre: "Blues Rock",
    year: 1983,
    toneDescription: "SRV's massive, thick Texas blues tone. Cranked tube amps with heavy strings for a powerful, raw sound. Clean amp pushed hard with the volume knob for dynamics.",
    guitar: {
      nodes: [
        { type: "drive", name: "Overdrive", model: "Tube Screamer", icon: "🔥", params: { Drive: 40, Tone: 50, Level: 75 } },
        { type: "amp", name: "Amp", model: "Fender Vibroverb", icon: "🎸", params: { Gain: 65, Bass: 60, Mid: 55, Treble: 55, Presence: 50, Master: 80 } },
        { type: "cab", name: "Cabinet", model: "Fender 1x15 + 4x10", icon: "📦", params: { Mic: "SM57", Position: 3, Distance: 2 } },
        { type: "reverb", name: "Reverb", model: "Spring Reverb", icon: "🏔️", params: { Decay: 50, Tone: 50, Mix: 35, Dwell: 55 } },
      ],
      notes: [
        "SRV used extremely heavy strings (.013-.058) — this is key to his thick tone",
        "The Tube Screamer is used as a mid-boost, not for heavy distortion",
        "Amp should be cranked — volume and dynamics come from the guitar's volume knob",
        "Spring reverb is a signature part of his clean Fender tone",
        "Tune down half step to Eb — standard for SRV",
        "Play hard and use the full dynamic range of the guitar"
      ]
    },
    bass: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "LA-2A Comp", icon: "📊", params: { "Peak Reduction": 45, Gain: 50 } },
        { type: "amp", name: "Amp", model: "Fender Bassman", icon: "🎸", params: { Gain: 45, Bass: 60, Mid: 55, Treble: 50, Master: 60 } },
        { type: "cab", name: "Cabinet", model: "Fender 2x15", icon: "📦", params: { Mic: "RE20", Position: 2, Distance: 3 } },
      ],
      notes: [
        "Tommy Shannon played a Fender Jazz Bass — classic warm Fender tone",
        "Keep the bass clean and supportive — it shouldn't compete with SRV's guitar",
        "Flatwound or half-round strings for vintage feel",
        "Simple and grooving — lock in with the shuffle rhythm"
      ]
    }
  },
  {
    song: "Eruption",
    artist: "Van Halen",
    genre: "Hard Rock",
    year: 1978,
    toneDescription: "Eddie Van Halen's 'brown sound' — cranked Marshall with a warm, harmonically rich overdrive. The holy grail of rock guitar tone, thick yet articulate.",
    guitar: {
      nodes: [
        { type: "gate", name: "Noise Gate", model: "QC Gate", icon: "🔇", params: { Threshold: -50, Release: 15 } },
        { type: "drive", name: "Overdrive", model: "Variac'd OD", icon: "🔥", params: { Drive: 55, Tone: 50, Level: 65 } },
        { type: "amp", name: "Amp", model: "Plexi 100W", icon: "🎸", params: { Gain: 80, Bass: 50, Mid: 60, Treble: 70, Presence: 65, Master: 85 } },
        { type: "cab", name: "Cabinet", model: "Marshall 4x12 G12", icon: "📦", params: { Mic: "SM57", Position: 2, Distance: 1 } },
        { type: "eq", name: "EQ", model: "Parametric EQ", icon: "📈", params: { Low: -1, "Low-Mid": 2, "High-Mid": 3, High: 1 } },
        { type: "phaser", name: "Phaser", model: "MXR Phase 90", icon: "🔄", params: { Speed: 35 } },
        { type: "delay", name: "Delay", model: "Tape Delay", icon: "⏱️", params: { Time: 120, Feedback: 15, Mix: 15 } },
        { type: "reverb", name: "Reverb", model: "Room Reverb", icon: "🏔️", params: { Decay: 30, "Pre-Delay": 10, Mix: 20 } },
      ],
      notes: [
        "The 'brown sound' comes from a cranked Plexi with a Variac reducing voltage",
        "Eddie used a single humbucker (PAF) wired directly to the volume knob",
        "Phase 90 is used subtly throughout — not a dramatic sweep",
        "The tapping section needs high gain with fast, controlled sustain",
        "Keep delay and reverb very subtle — just enough for ambiance",
        "Standard tuning for Eruption"
      ]
    },
    bass: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "DBX 160", icon: "📊", params: { Threshold: -10, Ratio: "3:1", Attack: 15, Release: 100, Gain: 4 } },
        { type: "amp", name: "Amp", model: "Ampeg SVT", icon: "🎸", params: { Gain: 50, Bass: 60, Mid: 60, Treble: 50, Master: 65 } },
        { type: "cab", name: "Cabinet", model: "Ampeg 8x10", icon: "📦", params: { Mic: "RE20", Position: 2, Distance: 2 } },
      ],
      notes: [
        "Michael Anthony's tone is clean and punchy — perfect support for Eddie's fireworks",
        "He played Music Man StingRay basses — bright and cutting",
        "The bass anchors the groove while Eddie goes wild",
        "Not much processing needed — direct and present"
      ]
    }
  },
  {
    song: "Sultans of Swing",
    artist: "Dire Straits",
    genre: "Rock",
    year: 1978,
    toneDescription: "Mark Knopfler's legendary clean Strat fingerpicking tone. Bright, articulate, with a slight edge. No pick — pure fingers for dynamic, expressive playing.",
    guitar: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "Dyna Comp", icon: "📊", params: { Sensitivity: 40, Output: 60, Attack: "Slow" } },
        { type: "amp", name: "Amp", model: "Fender Vibrolux", icon: "🎸", params: { Gain: 45, Bass: 50, Mid: 55, Treble: 65, Presence: 55, Master: 65 } },
        { type: "cab", name: "Cabinet", model: "Fender 2x10", icon: "📦", params: { Mic: "SM57", Position: 3, Distance: 2 } },
        { type: "eq", name: "EQ", model: "Parametric EQ", icon: "📈", params: { Low: -1, "Low-Mid": 1, "High-Mid": 3, High: 2 } },
        { type: "delay", name: "Delay", model: "Tape Delay", icon: "⏱️", params: { Time: 380, Feedback: 25, Mix: 20 } },
        { type: "reverb", name: "Reverb", model: "Spring Reverb", icon: "🏔️", params: { Decay: 40, Tone: 55, Mix: 25, Dwell: 40 } },
      ],
      notes: [
        "Knopfler plays with his fingers — NO pick. This is crucial to the tone",
        "Use the bridge pickup on a Strat for the bright, snappy articulation",
        "Amp is clean with just a hint of breakup when you dig in",
        "Subtle tape delay adds depth without washing out the notes",
        "The fingerpicking technique provides all the dynamics you need",
        "Standard tuning"
      ]
    },
    bass: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "LA-2A Comp", icon: "📊", params: { "Peak Reduction": 40, Gain: 50 } },
        { type: "amp", name: "Amp", model: "Fender Bassman", icon: "🎸", params: { Gain: 40, Bass: 55, Mid: 55, Treble: 50, Master: 55 } },
        { type: "cab", name: "Cabinet", model: "Fender 2x15", icon: "📦", params: { Mic: "D112", Position: 2, Distance: 3 } },
      ],
      notes: [
        "John Illsley's bass is smooth and supportive — a P-Bass into a Fender amp",
        "Very clean, round tone that complements Knopfler's bright guitar",
        "Minimal processing — let the natural tone come through",
        "Played with fingers for a warm, round attack"
      ]
    }
  },
  {
    song: "Paranoid",
    artist: "Black Sabbath",
    genre: "Heavy Metal",
    year: 1970,
    toneDescription: "Tony Iommi's dark, heavy doom tone. Thick distortion with massive low-end and grinding midrange. The sound that launched heavy metal.",
    guitar: {
      nodes: [
        { type: "gate", name: "Noise Gate", model: "QC Gate", icon: "🔇", params: { Threshold: -48, Release: 20 } },
        { type: "drive", name: "Overdrive", model: "Rangemaster", icon: "🔥", params: { Boost: 70, Range: 55 } },
        { type: "amp", name: "Amp", model: "Laney Supergroup", icon: "🎸", params: { Gain: 75, Bass: 70, Mid: 65, Treble: 55, Presence: 50, Master: 75 } },
        { type: "cab", name: "Cabinet", model: "Laney 4x12", icon: "📦", params: { Mic: "SM57", Position: 3, Distance: 2 } },
        { type: "eq", name: "EQ", model: "Parametric EQ", icon: "📈", params: { Low: 3, "Low-Mid": 4, "High-Mid": -1, High: -2 } },
      ],
      notes: [
        "Iommi used an SG with P-90s / humbuckers — bridge pickup",
        "The Rangemaster treble booster is key to cutting through the thick amp tone",
        "Lots of bass and low-mids — this is heavy, dark tone territory",
        "Iommi lost his fingertips, so he used light strings and low action — very specific feel",
        "Standard tuning on Paranoid (later albums were detuned)",
        "The riff is all downstrokes for maximum heaviness"
      ]
    },
    bass: {
      nodes: [
        { type: "drive", name: "Overdrive", model: "Bass Overdrive", icon: "🔥", params: { Drive: 50, Tone: 40, Blend: 60, Level: 65 } },
        { type: "amp", name: "Amp", model: "Laney Supergroup", icon: "🎸", params: { Gain: 60, Bass: 70, Mid: 60, Treble: 40, Master: 70 } },
        { type: "cab", name: "Cabinet", model: "Laney 4x15", icon: "📦", params: { Mic: "D112", Position: 3, Distance: 3 } },
      ],
      notes: [
        "Geezer Butler's bass is thick and heavy — it doubles the guitar riffs",
        "Some grit and overdrive on the bass helps it match the guitar's aggression",
        "Precision Bass for the deep, dark fundamental",
        "The bass follows the guitar closely — tight and locked in"
      ]
    }
  },
  {
    song: "Hotel California",
    artist: "Eagles",
    genre: "Rock",
    year: 1977,
    toneDescription: "Don Felder and Joe Walsh's twin guitar harmonies. Warm, clean tones with rich sustain. The legendary dual guitar solo with interweaving melodic lines.",
    guitar: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "Dyna Comp", icon: "📊", params: { Sensitivity: 50, Output: 60, Attack: "Medium" } },
        { type: "amp", name: "Amp", model: "Fender Twin Reverb", icon: "🎸", params: { Gain: 40, Bass: 55, Mid: 60, Treble: 55, Presence: 50, Master: 60 } },
        { type: "cab", name: "Cabinet", model: "Fender 2x12", icon: "📦", params: { Mic: "U87", Position: 3, Distance: 3 } },
        { type: "chorus", name: "Chorus", model: "CE-2 Chorus", icon: "🌊", params: { Rate: 25, Depth: 40, Mix: 30 } },
        { type: "delay", name: "Delay", model: "Tape Delay", icon: "⏱️", params: { Time: 400, Feedback: 30, Mix: 25 } },
        { type: "reverb", name: "Reverb", model: "Plate Reverb", icon: "🏔️", params: { Decay: 55, "Pre-Delay": 30, Mix: 30, Damping: 45 } },
      ],
      notes: [
        "The intro uses a 12-string acoustic — layer a clean electric to emulate",
        "Don Felder's solo tone uses a Les Paul with warm, sustaining overdrive",
        "Joe Walsh adds grit with a slide-influenced style",
        "For the dual solo, increase gain to 55 and use neck pickup",
        "Subtle chorus and delay create the spacious, atmospheric tone",
        "Use two QC paths if possible to capture both guitar tones"
      ]
    },
    bass: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "LA-2A Comp", icon: "📊", params: { "Peak Reduction": 45, Gain: 50 } },
        { type: "amp", name: "Amp", model: "Fender Bassman", icon: "🎸", params: { Gain: 35, Bass: 55, Mid: 50, Treble: 50, Master: 55 } },
        { type: "cab", name: "Cabinet", model: "Fender 2x15", icon: "📦", params: { Mic: "RE20", Position: 2, Distance: 3 } },
      ],
      notes: [
        "Randy Meisner's bass is warm and melodic — follows the chord changes smoothly",
        "Very clean, round tone — no distortion",
        "Precision Bass with flatwound strings for vintage warmth",
        "The bass walks melodically during the verses — emphasize those lines"
      ]
    }
  },
  {
    song: "Crazy Train",
    artist: "Ozzy Osbourne",
    genre: "Heavy Metal",
    year: 1980,
    toneDescription: "Randy Rhoads' cutting, aggressive Marshall tone. Bright and tight with singing sustain for the iconic riff and neoclassical solos.",
    guitar: {
      nodes: [
        { type: "gate", name: "Noise Gate", model: "QC Gate", icon: "🔇", params: { Threshold: -48, Release: 15 } },
        { type: "drive", name: "Distortion", model: "MXR Dist+", icon: "🔥", params: { Distortion: 55, Output: 70 } },
        { type: "amp", name: "Amp", model: "Marshall JMP", icon: "🎸", params: { Gain: 70, Bass: 50, Mid: 70, Treble: 70, Presence: 65, Master: 75 } },
        { type: "cab", name: "Cabinet", model: "Marshall 4x12 G12", icon: "📦", params: { Mic: "SM57", Position: 2, Distance: 1 } },
        { type: "eq", name: "EQ", model: "Graphic EQ", icon: "📈", params: { "250Hz": -2, "500Hz": 2, "1kHz": 3, "2kHz": 3, "4kHz": 1 } },
        { type: "delay", name: "Delay", model: "Digital Delay", icon: "⏱️", params: { Time: 320, Feedback: 20, Mix: 15 } },
      ],
      notes: [
        "Randy used a white Les Paul Custom into cranked Marshall JMPs",
        "The MXR Distortion+ was his main distortion pedal",
        "Mids are boosted — this is NOT a scooped tone",
        "The intro riff needs tight, precise picking with palm mutes",
        "For solos, add sustain and use the neck pickup for smoother lead tone",
        "Standard tuning"
      ]
    },
    bass: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "DBX 160", icon: "📊", params: { Threshold: -12, Ratio: "4:1", Attack: 12, Release: 90, Gain: 5 } },
        { type: "amp", name: "Amp", model: "Ampeg SVT", icon: "🎸", params: { Gain: 50, Bass: 60, Mid: 55, Treble: 50, Master: 65 } },
        { type: "cab", name: "Cabinet", model: "Ampeg 8x10", icon: "📦", params: { Mic: "RE20", Position: 2, Distance: 2 } },
      ],
      notes: [
        "Bob Daisley played a P-Bass with a solid, clean foundation",
        "Keep the bass punchy and defined — support Randy's guitar work",
        "Moderate compression for even dynamics",
        "The bass follows the guitar riffs closely during the main sections"
      ]
    }
  },
  {
    song: "Hysteria",
    artist: "Muse",
    genre: "Alternative Rock",
    year: 2003,
    toneDescription: "Matt Bellamy's massive distortion and Chris Wolstenholme's iconic fuzz bass riff. Aggressive, synth-like distortion with tight, modern production.",
    guitar: {
      nodes: [
        { type: "gate", name: "Noise Gate", model: "QC Gate", icon: "🔇", params: { Threshold: -45, Release: 12 } },
        { type: "drive", name: "Fuzz", model: "Fuzz Factory", icon: "🔥", params: { Volume: 65, Gate: 50, Comp: 60, Drive: 75, Stab: 55 } },
        { type: "amp", name: "Amp", model: "Diezel VH4", icon: "🎸", params: { Gain: 70, Bass: 55, Mid: 60, Treble: 65, Presence: 60, Master: 65 } },
        { type: "cab", name: "Cabinet", model: "Diezel 4x12", icon: "📦", params: { Mic: "SM57", Position: 2, Distance: 1 } },
        { type: "eq", name: "EQ", model: "Parametric EQ", icon: "📈", params: { Low: -2, "Low-Mid": 2, "High-Mid": 3, High: 1 } },
      ],
      notes: [
        "Matt Bellamy uses Manson guitars with built-in Fuzz Factory circuits",
        "The Diezel VH4 provides the tight, modern high-gain backbone",
        "Cut some low end to make room for the bass — the bass riff IS the song",
        "Keep things tight and aggressive — controlled chaos",
        "Standard tuning with drop D for some parts"
      ]
    },
    bass: {
      nodes: [
        { type: "gate", name: "Noise Gate", model: "QC Gate", icon: "🔇", params: { Threshold: -45, Release: 15 } },
        { type: "compressor", name: "Compressor", model: "DBX 160", icon: "📊", params: { Threshold: -10, Ratio: "6:1", Attack: 5, Release: 60, Gain: 6 } },
        { type: "drive", name: "Overdrive", model: "Big Muff Pi", icon: "🔥", params: { Sustain: 70, Tone: 55, Volume: 75 } },
        { type: "amp", name: "Amp", model: "Ampeg SVT", icon: "🎸", params: { Gain: 60, Bass: 60, Mid: 65, Treble: 55, Master: 70 } },
        { type: "cab", name: "Cabinet", model: "Ampeg 8x10", icon: "📦", params: { Mic: "D112", Position: 2, Distance: 2 } },
        { type: "eq", name: "EQ", model: "Parametric EQ", icon: "📈", params: { "80Hz": 3, "250Hz": -1, "800Hz": 4, "2kHz": 3, "5kHz": 1 } },
      ],
      notes: [
        "Chris Wolstenholme's bass riff IS the hook — it needs to be front and center",
        "Big Muff fuzz with heavy compression creates the aggressive, synth-like tone",
        "Boost upper mids aggressively for that cutting distorted bass sound",
        "Heavy compression keeps the fast 16th note riff even and punchy",
        "Play with a pick for precision and attack",
        "Standard tuning"
      ]
    }
  },
  {
    song: "The Trooper",
    artist: "Iron Maiden",
    genre: "Heavy Metal",
    year: 1983,
    toneDescription: "Dave Murray and Adrian Smith's galloping twin harmonies. Bright, mid-focused Marshall crunch with clarity for fast alternate picking and harmony leads.",
    guitar: {
      nodes: [
        { type: "gate", name: "Noise Gate", model: "QC Gate", icon: "🔇", params: { Threshold: -50, Release: 15 } },
        { type: "amp", name: "Amp", model: "Marshall JCM800", icon: "🎸", params: { Gain: 60, Bass: 50, Mid: 70, Treble: 70, Presence: 65, Master: 70 } },
        { type: "cab", name: "Cabinet", model: "Marshall 4x12 G12", icon: "📦", params: { Mic: "SM57", Position: 2, Distance: 1 } },
        { type: "eq", name: "EQ", model: "Parametric EQ", icon: "📈", params: { Low: -1, "Low-Mid": 2, "High-Mid": 4, High: 2 } },
        { type: "delay", name: "Delay", model: "Digital Delay", icon: "⏱️", params: { Time: 280, Feedback: 15, Mix: 12 } },
      ],
      notes: [
        "Both guitarists use Strats with hotter pickups — bridge position",
        "Marshall JCM800 is THE Iron Maiden amp — bright and aggressive",
        "Mids are absolutely critical — this is a mid-heavy tone",
        "The galloping rhythm needs a tight, articulate sound",
        "Very little delay/reverb — the tone is direct and in-your-face",
        "Standard tuning"
      ]
    },
    bass: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "DBX 160", icon: "📊", params: { Threshold: -10, Ratio: "3:1", Attack: 10, Release: 80, Gain: 5 } },
        { type: "drive", name: "Overdrive", model: "Bass Overdrive", icon: "🔥", params: { Drive: 35, Tone: 55, Blend: 45, Level: 70 } },
        { type: "amp", name: "Amp", model: "Ampeg SVT", icon: "🎸", params: { Gain: 55, Bass: 55, Mid: 65, Treble: 60, Master: 65 } },
        { type: "cab", name: "Cabinet", model: "Ampeg 8x10", icon: "📦", params: { Mic: "RE20", Position: 2, Distance: 2 } },
        { type: "eq", name: "EQ", model: "Parametric EQ", icon: "📈", params: { "100Hz": 2, "500Hz": 3, "1kHz": 4, "3kHz": 2 } },
      ],
      notes: [
        "Steve Harris's bass is the backbone — his galloping style defines Maiden's sound",
        "He uses Precision Basses with flatwound strings and plays with fingers",
        "Heavy mid boost is essential — the bass needs to cut through like a guitar",
        "Some grit/overdrive helps the bass match the guitar aggression",
        "The bass acts almost as a third guitar in Maiden's sound"
      ]
    }
  },
  {
    song: "Purple Rain",
    artist: "Prince",
    genre: "Rock / R&B",
    year: 1984,
    toneDescription: "Prince's soaring, emotional guitar tone. Clean to overdriven with wah, creating a cry-like vocal quality. Expressive bends and vibrato over lush synth pads.",
    guitar: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "Dyna Comp", icon: "📊", params: { Sensitivity: 50, Output: 60, Attack: "Medium" } },
        { type: "wah", name: "Wah", model: "Cry Baby Wah", icon: "👟", params: { Range: 70, "Q Factor": 55, Mix: 100 } },
        { type: "drive", name: "Overdrive", model: "Tube Screamer", icon: "🔥", params: { Drive: 45, Tone: 55, Level: 65 } },
        { type: "amp", name: "Amp", model: "Mesa Boogie MkII", icon: "🎸", params: { Gain: 55, Bass: 50, Mid: 60, Treble: 60, Presence: 55, Master: 60 } },
        { type: "cab", name: "Cabinet", model: "Mesa 1x12", icon: "📦", params: { Mic: "SM57", Position: 3, Distance: 2 } },
        { type: "chorus", name: "Chorus", model: "CE-2 Chorus", icon: "🌊", params: { Rate: 25, Depth: 40, Mix: 30 } },
        { type: "delay", name: "Delay", model: "Digital Delay", icon: "⏱️", params: { Time: 420, Feedback: 30, Mix: 25 } },
        { type: "reverb", name: "Reverb", model: "Hall Reverb", icon: "🏔️", params: { Decay: 70, "Pre-Delay": 40, Mix: 35, Damping: 40 } },
      ],
      notes: [
        "Prince played a custom Hohner/Cloud guitar with single coils",
        "The wah is used expressively — half-cocked or slow sweeps for vocal quality",
        "The solo builds from clean to full overdrive gradually",
        "Lush reverb and delay create the atmospheric, spacious feel",
        "Use the bridge pickup for the biting solo tone",
        "Standard tuning"
      ]
    },
    bass: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "LA-2A Comp", icon: "📊", params: { "Peak Reduction": 50, Gain: 55 } },
        { type: "amp", name: "Amp", model: "Ampeg SVT", icon: "🎸", params: { Gain: 40, Bass: 60, Mid: 55, Treble: 55, Master: 55 } },
        { type: "cab", name: "Cabinet", model: "Ampeg 4x10", icon: "📦", params: { Mic: "D112", Position: 2, Distance: 2 } },
        { type: "chorus", name: "Chorus", model: "CE-2 Chorus", icon: "🌊", params: { Rate: 20, Depth: 25, Mix: 20 } },
      ],
      notes: [
        "Brown Mark's bass is smooth and funky — clean with a touch of chorus",
        "The bass provides a solid, melodic foundation under the guitar pyrotechnics",
        "Play with a mix of fingerstyle and slap/pop for different sections",
        "Keep it clean and supportive — this song is about the guitar solo"
      ]
    }
  },
  {
    song: "Thunderstruck",
    artist: "AC/DC",
    genre: "Hard Rock",
    year: 1990,
    toneDescription: "Angus Young's signature SG-through-Marshall crunch. Clear, biting rhythm tone with natural amp distortion. The opening tapping riff into full band crunch.",
    guitar: {
      nodes: [
        { type: "gate", name: "Noise Gate", model: "QC Gate", icon: "🔇", params: { Threshold: -50, Release: 15 } },
        { type: "amp", name: "Amp", model: "Marshall JTM45", icon: "🎸", params: { Gain: 65, Bass: 55, Mid: 60, Treble: 65, Presence: 60, Master: 80 } },
        { type: "cab", name: "Cabinet", model: "Marshall 4x12 G12", icon: "📦", params: { Mic: "SM57", Position: 2, Distance: 1 } },
      ],
      notes: [
        "Angus uses a Gibson SG with the bridge pickup — simple signal chain",
        "NO pedals — the tone comes from the cranked Marshall and the SG",
        "The intro is performed with pull-offs on the B string, not tapping",
        "AC/DC's secret is simplicity — don't over-complicate the signal chain",
        "Malcolm Young's rhythm guitar (not modeled here) is equally important",
        "Standard tuning"
      ]
    },
    bass: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "LA-2A Comp", icon: "📊", params: { "Peak Reduction": 40, Gain: 50 } },
        { type: "amp", name: "Amp", model: "Ampeg SVT", icon: "🎸", params: { Gain: 45, Bass: 65, Mid: 50, Treble: 45, Master: 60 } },
        { type: "cab", name: "Cabinet", model: "Ampeg 8x10", icon: "📦", params: { Mic: "RE20", Position: 2, Distance: 3 } },
      ],
      notes: [
        "Cliff Williams plays a simple, solid bass line that locks with the kick drum",
        "Precision Bass into SVT — the classic rock bass rig",
        "Keep it clean, round, and supportive",
        "AC/DC bass lines are simple but absolutely essential to the groove"
      ]
    }
  },
  {
    song: "Snow (Hey Oh)",
    artist: "Red Hot Chili Peppers",
    genre: "Alternative Rock",
    year: 2006,
    toneDescription: "John Frusciante's intricate fingerpicking clean tone. Bright, compressed Strat tone with crystal-clear note separation for the complex arpeggio pattern.",
    guitar: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "Dyna Comp", icon: "📊", params: { Sensitivity: 65, Output: 60, Attack: "Fast" } },
        { type: "amp", name: "Amp", model: "Marshall JCM800", icon: "🎸", params: { Gain: 30, Bass: 50, Mid: 60, Treble: 65, Presence: 55, Master: 50 } },
        { type: "cab", name: "Cabinet", model: "Marshall 4x12 G12", icon: "📦", params: { Mic: "SM57", Position: 3, Distance: 2 } },
        { type: "mod", name: "Chorus", model: "CE-1 Chorus", icon: "🌊", params: { Rate: 25, Depth: 35, Mix: 30 } },
        { type: "reverb", name: "Reverb", model: "Plate Reverb", icon: "🏔️", params: { Decay: 40, "Pre-Delay": 25, Mix: 25, Damping: 50 } },
      ],
      notes: [
        "The arpeggio pattern requires a very clean, compressed tone for note clarity",
        "Compressor is essential — set it for fast attack to even out the rapid picking",
        "Use position 4 on a Strat (bridge + middle) for the bright, spanky tone",
        "Low amp gain — the tone should be clean with just a touch of warmth",
        "Subtle chorus adds shimmer without muddying the fast arpeggios",
        "Standard tuning"
      ]
    },
    bass: {
      nodes: [
        { type: "compressor", name: "Compressor", model: "LA-2A Comp", icon: "📊", params: { "Peak Reduction": 55, Gain: 55 } },
        { type: "amp", name: "Amp", model: "GK 800RB", icon: "🎸", params: { Gain: 50, Bass: 55, "Lo-Mid": 60, "Hi-Mid": 65, Treble: 60, Master: 60 } },
        { type: "cab", name: "Cabinet", model: "GK 4x10", icon: "📦", params: { Mic: "D112", Position: 2, Distance: 2 } },
        { type: "eq", name: "EQ", model: "Parametric EQ", icon: "📈", params: { "100Hz": 2, "400Hz": -1, "800Hz": 4, "2.5kHz": 3 } },
      ],
      notes: [
        "Flea's bass is funky and punchy — slap and pop technique on the verses",
        "The GK amp gives that bright, aggressive Flea tone",
        "Boost upper mids for that signature cutting sound",
        "Stingray bass with active pickups for maximum output and clarity"
      ]
    }
  }
];

// Utility: search presets by song name or artist
function searchPresets(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return PRESET_DB.filter(p =>
    p.song.toLowerCase().includes(q) ||
    p.artist.toLowerCase().includes(q) ||
    p.genre.toLowerCase().includes(q)
  );
}

// Get all available songs for autocomplete
function getAllSongs() {
  return PRESET_DB.map(p => ({ song: p.song, artist: p.artist }));
}
