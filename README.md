# Aquarium Mint 🪟🦈

A bright Hawaiʻi-blue aquarium built with real 3D animal models from [mint.gg](https://mint.gg/animated-3d-animals).

**Live:** https://sabertoothlyon.github.io/aquarium-mint/

## What's inside

- **Hero: Megalodon** — a truly rigged, animated Mint model (6-joint skeleton: Body, Head, Tail1–4;
  8 clips: Idle, Swim, SwimFast, TurnLeft, TurnRight, Attack, Hit, Die). It swims on `Swim` and
  periodically bursts into `SwimFast`, crossfaded via three.js `AnimationMixer`.
- **12 more species** — great white shark, whale shark, humpback whale, bottlenose dolphin, manta ray,
  green + hawksbill sea turtles, clownfish, blue tang, moon jellyfish, common octopus, yellow seahorse.
  These are Mint's free static CC0 models, given life with a vertex-shader swim-bend
  (lateral for fish, vertical for dolphin/whale, fin-flap for ray/turtles, pulse for jellies, sway for octopus/seahorse).
- **Aquarium window view** — standing at the glass: frame, mullions, reflections, visitor silhouettes.
  Drag to pan your gaze, pinch/scroll to lean in.
- **Drivable submarine** — yellow research sub with headlights, touch joystick + depth buttons,
  WASD/arrows + R/F, depth/speed HUD.
- **Wildlife density** — Sparse / Normal / Teeming.
- Tap any animal for its name and a fact.

## About the animated pack

Mint's animated animals (628 species, 109 swimmers) are CC0 but the rigged files are a paid pack
($19 for all, one free file per visitor). The static models are always free CC0, so this build uses
those plus shader animation — except the megalodon, which Andy supplied from the animated set.

**Drop-in upgrade:** replace any `models/<slug>.glb` with its rigged animated version from the pack
and the loader detects the skeleton/clips and switches that species to `AnimationMixer` automatically
(no code change; note rigged files are real-metre scale, so set the species' `norm` divisor in
`index.html` to the model's length in metres, like the megalodon's 14.02).

## Credits

- Animal models: [mint.gg](https://mint.gg) — CC0 1.0 (no attribution required; credited anyway).
  Textures downscaled 2048→1024 for web loading.
- three.js (vendored in `lib/`).
