# Cinematic scroll sites (Halo Residences demo)

A scroll-driven "film" page: the visitor scrolls and a camera flies up a tower, the
roof lifts off, and the penthouse floor plan becomes clickable rooms. It's not real 3D.
It's AI-generated stills and clips, exported to image frames and scrubbed by scroll,
with plain HTML on top.

Live path: `/showcase/halo-residences/` (static files in `public/`, served before the
SPA rewrite on Vercel, same as `/demo/<slug>/`). `noindex`, marked as a concept build.

## Files

| File | What it does |
| --- | --- |
| `public/showcase/halo-residences/index.html` | Page markup: header, film section, details, viewing form, room dialog |
| `.../explore.html` | Self-contained sister page (one file, no imports): orbitable exterior with floor picker, CSS-3D cutaway of any floor with room hotspots + tour, room inspection modal with an interior image stage driven by `ROOM_MEDIA` (inside / dollhouse × midday / golden hour / evening, crossfades, parallax; missing lighting variants get a CSS grade, rooms without media get a three.js still), arrival sequence, viewing drawer. Asset slots (`SLOTS`) and Three.js/Spline notes are at the top of the file |
| `.../vendor/three/` | three.js r170 + the addons explore.html imports (OrbitControls, RoundedBoxGeometry, EffectComposer, GTAOPass, OutputPass), loaded through an import map only when a room is opened. MIT licence in the folder |
| `.../media/interiors/<room>/<mode>-<light>.webp` | Sky-lounge interiors (5 rooms × 6 variants, 2400×1500), exported from the three.js scene via `halo.interiorParams()` + `haloInterior.load().then(e => e.still(...))`. Replace with real renders or photography at the same paths |
| `.../halo.css` | All styles. Raise `?v=` in index.html after edits |
| `.../halo.js` | Content (chapters, rooms, copy) and overlay wiring: floor counter, captions, hotspots, room viewer |
| `.../scroll-film.js` | Generic engine: scroll progress → frame, preloading, smooth scrubbing, safe-area fit for phones. Reusable on any site |
| `.../placeholder.js` | Procedural canvas stand-in for the footage (tower, city, penthouse, room interiors). Only used while `RISE_FRAMES.count` is 0 and `rooms/<id>.webp` are missing |
| `scripts/make-frames.sh` | Clips → numbered WebP frames (1600 px + 960 px phone set) |

## Swapping in real footage

1. Generate the stills and clips below.
2. `scripts/make-frames.sh public/showcase/halo-residences/frames/rise T1.mp4 T2.mp4 T3.mp4 T4.mp4`
3. Set `RISE_FRAMES.count` in `halo.js` to the number it prints.
4. Save room stills as `public/showcase/halo-residences/rooms/{living,kitchen,suite,bath,terrace}.webp`
   (1600x900). They replace the drawn rooms and thumbnails automatically.
5. Open the last frame, read the pixel centre of each room (in 1600x900 space) and set
   `spot: [x, y]` on each room in `ROOMS`. Adjust `PLAN_SAFE` / `TOWER_SAFE` if the subject
   sits elsewhere in the frame (these keep it visible on phones).
6. Retime `CHAPTERS[].at` so the floor captions land on the right moments.
7. Raise every `?v=` (index.html, plus the imports at the top of halo.js).

Budget: ~12 s at 24 fps ≈ 290 frames ≈ 20–25 MB desktop, ~8 MB phone. Every 8th frame loads
first, so scrubbing works before everything has arrived.

## Shot list

The camera path matches the placeholder, so the overlays already fit. Generate the stills
first, then animate between them with a first frame + last frame video tool (Kling, Veo,
Runway). All 16:9.

**Style lock: paste into every prompt:**
> Photorealistic architectural visualization, 27-storey slim residential tower with a square
> footprint, pale concrete frame and dark bronze-tinted floor-to-ceiling glass, a 5×5 window
> grid on each face, crown floor fully glazed and warmly lit. Västra Hamnen, Malmö, Sweden.
> Blue-hour dusk, sun just set over the Öresund to the west, the Öresund bridge on the horizon,
> pink-orange horizon fading to deep indigo, warm lights in about a third of the windows. Cinematic,
> 35mm, subtle film grain, no people, no text.

### Keyframe stills

| # | Shot | Prompt (after the style lock) |
| --- | --- | --- |
| S1 | Forecourt, looking up | Low angle from a tree-lined pedestrian forecourt, camera at eye height 40 m from the tower, looking steeply up the full height of the tower, wet paving reflecting the lit lobby. |
| S2 | Aerial three-quarter | Drone shot from 60 m away and 40 m up, three-quarter view of the tower rising above low mid-rise city blocks, the sea and bridge behind it on the left. |
| S3 | The crown | Drone shot just above roof level at 45°, close on the top three floors and the flat roof with a small plant room, city lights far below. |
| S4 | Cutaway | Same camera as S3, but the roof slab and top-floor ceiling removed like an architectural cutaway model, revealing a furnished penthouse: living room with an L-shaped sofa, open kitchen with a marble island, bedroom suite, bathroom with a freestanding tub, terrace with a long plunge pool. Warm interior lighting. |
| S5 | Top-down plan | Near top-down view (80°) of the same cutaway penthouse filling the centre of the frame. Layout from the top of the image: living & dining top-left, kitchen top-right, main suite bottom-left, bathroom bottom-centre, terrace with plunge pool bottom-right, lift core in the middle. |

Use S1 as an image reference for S2–S5 (and S4 for S5) so the tower and furniture stay the same.

### Transitions (video, first + last frame)

| # | From → to | Length | Motion prompt |
| --- | --- | --- | --- |
| T1 | S1 → S2 | 4 s | Smooth drone pull-back and rise, the camera lifts away from the forecourt and arcs to a three-quarter aerial view, steady, no cuts. |
| T2 | S2 → S3 | 4 s | Continuous drone ascent along the facade, orbiting slightly, ending just above the roof. |
| T3 | S3 → S4 | 3 s | Locked camera. The roof slab lifts straight up and fades away, revealing the furnished floor below. |
| T4 | S4 → S5 | 3 s | Slow crane move rising and tilting down until the camera looks almost straight down at the floor plan. |

If a clip drifts (the tower changes shape, furniture moves), regenerate it rather than fix it in
the page. Consistency between clips is where most of the work goes.

### Room stills (1600x900, eye height, looking toward the window)

Style lock for rooms:
> Photorealistic interior photograph of a luxury penthouse 90 m up, floor-to-ceiling window wall
> facing west over the Öresund at blue hour, the bridge on the horizon, warm lamp light inside,
> Scandinavian minimal, oak and stone, 24mm, no people, no text.

| id | Prompt |
| --- | --- |
| `living` | Living and dining room, low L-shaped sofa facing the window, walnut coffee table, oak dining table for eight, floor lamp, built-in shelving on the right wall. |
| `kitchen` | Chef's kitchen, long Calacatta marble island with two leather stools and two brass pendant lights, black cabinetry along the left wall, sliding glass wall to a terrace. |
| `suite` | Main bedroom, bed against the right wall with a tall upholstered headboard and two bedside lamps, wool rug, wardrobe wall on the left. |
| `bath` | Bathroom, freestanding stone bathtub in front of the window, limestone floor, floating double vanity with a mirror on the right wall. |
| `terrace` | Rooftop terrace, long heated plunge pool, two white loungers, glass railings, the building's glass facade on the left. |

## Reusing the engine

`createScrollFilm()` only needs a tall track element, a sticky canvas, frames and an
`onRender(p, fit)` callback for overlays (`fit.toScreen(x, y)` maps frame pixels to the
screen). Ideas noted with the user: Sigh (desk → Discord on the monitor → server "floor plan"
of feature rooms) and an ApexDesk studio homepage.
