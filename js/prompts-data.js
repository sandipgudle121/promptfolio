// Promptfolio prompt catalog (build-time source of truth).
// Edit this file, then run: node scripts/build.cjs
// Fields: title, tag, category (must exist in scripts/categories.json), image (optional, lowercase path),
//         badge (optional "Featured"), needsPhoto (true if the prompt expects an uploaded photo),
//         note (optional heads-up shown on the card, not copied), text (the prompt people copy).

const PROMPT_DATA = [
  {
    title: "3D shelf figurine",
    tag: "Figurine",
    category: "Illustration & 3D",
    image: "assets/samples/3d-shelf-figurine.jpeg",
    badge: "Featured",
    needsPhoto: true,
    text: "Turn the uploaded photo into a 1/7 scale collectible figurine standing on a desk. Realistic PVC material, soft studio lighting, visible sculpted details on clothing and hair. Place it on a circular acrylic base in front of its own product packaging box, the box art showing a stylized illustration of the same character. Add a computer monitor blurred in the background."
  },
  {
    title: "Studio headshot",
    tag: "Portrait",
    category: "Portraits",
    image: "assets/samples/Studio-headshot.jpeg",
    badge: "Featured",
    needsPhoto: true,
    text: "Professional corporate headshot of the person in the reference photo. Plain light-grey seamless background, soft diffused key light from the front-left, gentle fill from the right. Sharp focus on the eyes, natural skin texture, no heavy retouching. Shot on an 85mm lens at f/4 with a shallow depth of field. Neutral, confident expression."
  },
  {
    title: "Festival portrait",
    tag: "Fashion",
    category: "Portraits",
    image: "assets/samples/Festival-portrait.jpeg",
    needsPhoto: true,
    text: "Keep the same face and features from the reference photo. Dress the subject in an intricately embroidered traditional outfit with gold thread detailing. Golden-hour light, shallow depth of field, marigold flowers softly blurred in the background. Warm, cinematic color grade with gentle film grain."
  },
  {
    title: "City-of-the-world scene",
    tag: "Travel",
    category: "Portraits",
    image: "assets/samples/City-of-the-world-scene.jpeg",
    badge: "Featured",
    needsPhoto: true,
    text: "Place the subject from the reference photo into a rainy evening street in Tokyo's Shinjuku district, neon signs reflecting on wet pavement. Cinematic wide shot, shallow depth of field, subject holding a clear umbrella. Preserve the subject's exact face and proportions while matching the ambient neon color temperature on their skin."
  },
  {
    title: "Isometric room diorama",
    tag: "3D scene",
    category: "Product & Interior",
    image: "assets/samples/Isometric-room-diorama.jpeg",
    text: "A cutaway isometric diorama of a cozy reading nook: a window seat with cushions, tall bookshelf, hanging plant, and a cat curled up asleep. Soft pastel color palette, clean vector-style shading, subtle drop shadows, presented like a miniature dollhouse cross-section on a plain background."
  },
  {
    title: "Retro film restoration",
    tag: "Restoration",
    category: "Restore & Enhance",
    image: "assets/samples/Retro-film-restoration.jpeg",
    needsPhoto: true,
    text: "Restore and colorize this old, faded photograph. Repair scratches, dust, and creases, sharpen fine detail on the faces, and apply natural, historically accurate skin tones and clothing colors. Keep the original grain and composition; do not alter anyone's face shape or expression."
  },
  {
    title: "Infographic poster",
    tag: "Text & layout",
    category: "Posters & Design",
    image: "assets/samples/Infographic-poster.jpeg",
    badge: "Featured",
    text: "Design a clean educational poster titled 'The Water Cycle' with crisp, legible headline text. Include four labeled stages — evaporation, condensation, precipitation, collection — each with a small illustrated icon and one short caption line. Soft blue-and-white palette, generous whitespace, flat modern illustration style."
  },
  {
    title: "Hand-painted animated scene",
    tag: "Illustration",
    category: "Illustration & 3D",
    image: "assets/samples/Hand-painted-animated-scene.jpeg",
    badge: "Featured",
    needsPhoto: true,
    text: "Redraw this photo as a hand-painted animated film scene: soft watercolor backgrounds, warm natural light, gentle painterly linework on the characters, and a lightly hazy, nostalgic atmosphere. Keep the composition and the subject's pose exactly as in the original photo."
  },
  {
    title: "Claymation character",
    tag: "3D style",
    category: "Illustration & 3D",
    image: "assets/samples/Claymation-character.jpeg",
    needsPhoto: true,
    text: "Reimagine the subject as a stop-motion claymation character, with visible fingerprint texture on the clay, slightly asymmetrical hand-sculpted features, and a matte plasticine finish. Set against a miniature handcrafted set with warm tungsten lighting, like a frame from a classic clay-animation film."
  },
  {
    title: "Vintage travel poster",
    tag: "Poster",
    category: "Posters & Design",
    image: "assets/samples/Vintage-travel-poster.jpeg",
    badge: "Featured",
    text: "Design a mid-century travel poster for a coastal town, in the style of 1960s tourism prints: flat bold color blocks, simplified geometric shapes for the cliffs and sailboats, a warm sunset gradient sky, and elegant condensed lettering for the destination name integrated cleanly into the composition."
  },
  {
    title: "Product mockup",
    tag: "Product",
    category: "Product & Interior",
    image: "assets/samples/Product-mockup.jpeg",
    badge: "Featured",
    text: "Photorealistic studio product shot of a matte ceramic coffee mug on a marble surface, soft top-down natural light, subtle reflection, steam rising gently from the coffee. Minimal styling: one small spoon and a few coffee beans scattered nearby. Clean, neutral background suitable for an e-commerce listing."
  },
  {
    title: "Editorial comic panel",
    tag: "Comic",
    category: "Illustration & 3D",
    image: "assets/samples/Editorial-comic-panel.jpeg",
    text: "A single comic-book panel drawn in a bold mid-century pulp-adventure style: dynamic diagonal composition, halftone shading, a punchy limited color palette of red, cream, and navy, and one short exclamatory caption box in the corner. Thick expressive linework around the main figure."
  },
  {
    title: "Architectural render",
    tag: "Interior",
    category: "Product & Interior",
    image: "assets/samples/Architectural-render.jpeg",
    text: "Photorealistic interior render of a minimalist Japandi-style living room: light oak flooring, low-profile furniture, a single potted olive tree, linen curtains diffusing soft afternoon light. Neutral warm palette, clean symmetrical composition, magazine-quality lighting and reflections."
  },
  {
    title: "Pixel-art icon set",
    tag: "Icon design",
    category: "Illustration & 3D",
    image: "assets/samples/Pixel-art-icon-set.jpeg",
    text: "A set of six 32x32 pixel-art icons for a cozy farming game: a watering can, a sprouting seed, a wooden fence, a barn, a sun, and a basket of vegetables. Consistent limited color palette, crisp pixel edges, soft outer glow on each icon, arranged in a neat grid on a transparent background."
  },
  {
    title: "Print-quality document scan",
    tag: "Document restoration",
    category: "Restore & Enhance",
    image: "assets/samples/Print-quality-document-scan.jpeg",
    needsPhoto: true,
    note: "AI image tools can change small text, numbers and barcodes. Check every character before using the result for anything official or legal.",
    text: "Make a soft copy of this document. Flatten the page by removing perspective distortion, shadows, and wrinkles. Make the background pure white and sharpen all printed text. Preserve every character, barcode, seal, signature, and stamp exactly. Produce a print-quality scan that looks like it came directly from a scanner."
  },
  {
    title: "Formal ID-style portrait",
    tag: "ID-style portrait",
    category: "Portraits",
    image: "assets/samples/Professional-passport-portrait.jpeg",
    needsPhoto: true,
    note: "Official passport and visa offices usually require an unedited photo, so check your country’s rules before using an AI-edited image for any real document.",
    text: "Create an ultra-realistic, high-resolution ID-style portrait of the person in the reference image, preserving their exact face, facial structure, skin tone, proportions, eyes, nose, lips, jawline, eyebrows, and all unique facial features without any modifications. The identity must remain identical to the reference photo. They face directly toward the camera with a neutral, natural expression and both eyes fully open. Their head is perfectly centered with formal ID-style framing, showing the shoulders and upper chest. Maintain natural skin texture with realistic pores and a soft complexion; avoid beauty filters or artificial smoothing. Keep their own hairstyle, neatly groomed, and keep any facial hair neat and natural. They wear a crisp plain white collared shirt with no patterns or logos. Use a pure white seamless studio background with soft, even lighting from both sides to eliminate harsh shadows. Ensure balanced exposure, true-to-life skin tones, sharp focus on the eyes, and high facial detail, as if captured on a professional DSLR with an 85mm portrait lens."
  },
  {
    title: "Cinematic color grading",
    tag: "Color grading",
    category: "Photo Effects",
    image: "assets/samples/Cinematic-color-grading.jpeg",
    needsPhoto: true,
    text: "Transform the uploaded photo into a premium, ultra-realistic professional photograph. Preserve the person's identity, facial features, hairstyle, clothing, pose, and background exactly as in the original image. Apply high-end cinematic color grading with natural skin tones, rich contrast, balanced exposure, HDR, deep blacks, soft highlights, vibrant yet realistic colors, subtle warm golden highlights, cool shadows, premium teal-and-orange cinematic tones (very light), DSLR-quality dynamic range, crystal-clear sharpness, realistic skin texture, depth of field, realistic lighting, soft bloom, premium Adobe Lightroom color science, Apple iPhone 16 Pro + Sony AI camera look, 85mm f/1.4 lens, ultra-detailed, noise-free, realistic shadows, natural white balance, editorial photography style, luxury magazine quality, 8K resolution, masterpiece. Do not oversaturate, do not change the person's face, body, clothing, or background composition. Keep everything natural and photorealistic."
  },
  {
    title: "Floral birthday poster",
    tag: "Birthday poster",
    category: "Posters & Design",
    image: "assets/samples/Floral-birthday-poster.jpeg",
    text: "Create a premium birthday poster featuring a young Indian woman in a pink ethnic outfit, standing in front of oversized teal 'HAPPY BIRTHDAY' typography on a soft textured white paper background. Add pastel floral illustrations, a pink hibiscus flower, blue forget-me-nots, delicate butterfly, heart doodles, and elegant curved line art. Use soft natural lighting, minimal aesthetic design, clean composition, high detail, Instagram-ready, 4:5 ratio."
  },
  {
    title: "Clear mirror photo",
    tag: "Photo cleanup",
    category: "Restore & Enhance",
    image: "assets/samples/Clear-mirror-photo.jpeg",
    needsPhoto: true,
    text: "Clean mirror smudges and dirt, and enhance clarity, sharpness, and lighting. Keep my face, body, features, and proportions exactly the same. Make it look like a crisp, high-quality iPhone photo that is natural and realistic—not AI-generated."
  },
  {
    title: "Premium photo enhancement",
    tag: "Photo enhancement",
    category: "Restore & Enhance",
    image: "assets/samples/Premium-photo-enhancement.jpeg",
    needsPhoto: true,
    text: "Turn this image into an ultra-realistic 8K DSLR-quality photo while keeping the subject and original look natural. Improve framing and composition automatically if needed using professional photography rules. Add realistic high-end background blur with smooth creamy bokeh and natural depth of field. Enhance lighting intelligently based on the scene with cinematic soft light, realistic shadows, natural skin tones, and subtle glow. Improve sharpness, textures, colors, and details while keeping everything realistic and premium, like a photo shot on an expensive DSLR or flagship iPhone camera. Avoid overediting, fake HDR, plastic skin, or AI-looking effects."
  },
  {
    title: "Restore old photos",
    tag: "Photo restoration",
    category: "Restore & Enhance",
    image: "assets/samples/Restore-old-photos.jpeg",
    needsPhoto: true,
    text: "Create an ultra-high-resolution 4K restoration of the original image, preserving its exact composition and subject integrity. Enhance fine details to maximum clarity, including skin texture, fabric fibers, surface imperfections, micro-details, and environmental elements. Apply advanced denoising, remove compression artifacts, and eliminate grain while retaining natural texture. Restore damaged or aged areas with realistic reconstruction, including scratches, fading, blur, and motion artifacts. Improve sharpness while keeping the result natural and faithful to the original photo."
  },
  {
    title: "Editorial photo poster",
    tag: "Editorial poster",
    category: "Posters & Design",
    image: "assets/samples/Editorial-photo-poster.jpeg",
    needsPhoto: true,
    text: "Each uploaded photo must become a separate, independent premium editorial poster; never combine multiple photos. Use a strict 3:4 vertical canvas, split horizontally at the exact center into two equally wide and equally high halves, each occupying 50% of the canvas height without changing proportions.\n\nUse the original photo directly in the upper half; do not regenerate it. Preserve the main subject's identity, human body or architectural structure, proportions, perspective, spatial relationships, texture, natural light and shadow, color, and environment. Permit only slight cropping and restrained premium color grading. Do not redraw the main subject or add fictional light or content, HDR, excessive saturation, or plastic texture. To adapt the frame, extend only environmental areas such as sky, water, ground, walls, plants, or background.\n\nIn the lower half, extract and reconstruct the photo's narrative core: a primary subject or related group of elements that conveys the photo's identity, scale, action, or story. Preserve realistic, recognizable appearance, proportion, internal structure, texture, and relative positions. Do not remove important related elements or use rectangular photo cutouts. The subject should occupy about 55%-80% of the lower half's width, extend naturally along the photo's primary direction, and retain plausible ground, water lines, shadows, or softly dissipated edges so it integrates with the background instead of looking like a sticker or floating.\n\nPlace one narrow, low-saturation geometric color field behind or through the subject as a critical window between reality and editorial abstraction. Extract its color from the original photo and choose a horizontal, vertical, or diagonal orientation to suit the narrative. The subject must actively pass through the window, partly inside the color field and partly in open negative space, crossing its boundary to create occlusion, penetration, and depth. The window is not a frame or card and must not enclose the subject. Do not use multiple color blocks, thick borders, rounded corners, strong gradients, or drop shadows.\n\nUse a white, cool-white, very light gray, or near-white lower-half background coordinated with the photo. Use restrained asymmetry and abundant negative space to create a three-tier hierarchy: reconstructed subject or narrative composition; low-saturation geometric window; open negative space and near-white background."
  },
  {
    title: "Travel editorial collage",
    tag: "Travel collage",
    category: "Posters & Design",
    image: "assets/samples/Travel-editorial-collage.jpeg",
    needsPhoto: true,
    text: "Transform the uploaded photograph into a premium minimalist editorial collage inspired by luxury travel magazines, contemporary fashion editorials, and artistic outdoor photography. Create a strict 3:4 vertical canvas with a warm ivory or off-white background, subtle paper texture, and generous negative space. Place a large, clean-edged vertical crop of the original photograph in the center, slightly above the middle, keeping the original scenery recognizable inside it. Let the main subject naturally overlap and extend beyond the crop's bottom edge into the ivory space. Where natural, allow foreground flowers, grass, foliage, or rocks to extend beyond the frame as realistic photographic cutouts. Keep the layout asymmetrical but balanced, with the subject as the focal point.\n\nUse the uploaded photo as the source. Keep the subject as faithful to the original as possible: preserve identity, face, expression, hair, clothing, pose, proportions, colors, and distinctive details. Do not beautify, redesign, or stylize the subject. Preserve the original landscape, lighting, textures, and atmosphere. Do not crop off important parts of the subject.\n\nUse a photorealistic premium travel-editorial style with minimalist Swiss-inspired art direction, warm ivory paper, muted earthy colors, natural greens, dusty blues, subtle film grain, realistic edges, and soft, believable shadows.\n\nDo not add text, typography, logos, watermarks, extra subjects, or unrelated objects. Avoid illustration, cartoon effects, HDR, oversaturation, artificial glow, plastic textures, exaggerated shadows, and distorted proportions. If preserving the original subject conflicts with the layout, prioritize the subject. The final result should be a refined, photorealistic editorial collage with a vertical rectangular photo and the original subject or natural foreground breaking the frame into the surrounding ivory negative space."
  },
  {
    title: "4K photo upscaling with background blur",
    tag: "4K upscaling",
    category: "Restore & Enhance",
    image: "assets/samples/4K-photo-upscaling-with-background-blur.jpeg",
    needsPhoto: true,
    text: "Upscale the reference image to ultra-high-resolution 4K with absolute fidelity to the original facial anatomy, proportions, and identity. Maintain the original expression, gaze, pose, camera angle, framing, and perspective without distortion. Keep clothing, hair, skin, and all image elements unchanged in structure, placement, and design. Restore fine detail with natural realism, including pores, fine lines, hair strands, eyelashes, fabric weaves, seams, and material edges, without stylization or invented details. Preserve the original color science, white balance, and tonal relationships. Match the source lighting direction, intensity, contrast, and shadows; do not relight or reshape. Remove noise and compression artifacts, and apply controlled sharpening to reconstruct high-frequency detail while retaining authentic texture. Avoid smoothing, plastic skin, artificial shine, facial shifts, anatomy changes, hand changes, perspective shifts, text, graphics, and stylized rendering. Keep facial features consistent with coherent anatomy and clean, stable edges.\n\nAdd natural DSLR- or mirrorless-style depth-of-field blur to the background, keeping the main subject sharp and unchanged. If foreground elements are present, blur them as well. The final image should remain photorealistic and match the reference in every other respect, only clearer, sharper, higher-resolution, and with the requested foreground and background blur."
  },
  {
    title: "Watercolor and ink photo illustration",
    tag: "Watercolor illustration",
    category: "Illustration & 3D",
    image: "assets/samples/Watercolor-and-ink-photo-illustration.jpeg",
    needsPhoto: true,
    text: "Transform the uploaded photo into a minimalist, hand-painted watercolor and ink illustration on warm, textured off-white paper. Preserve the original subject, pose, clothing, proportions, and recognizable details. Use delicate hand-drawn lines, loose watercolor washes, subtle brush marks, and no more than four dominant colors drawn from the original photo. Keep the illustration small and centered in the lower-middle area, with generous empty paper space above. Simplify the background into a few expressive shapes. Create a quiet, poetic, premium art-book-cover aesthetic with natural paper grain, organic edges, and handmade imperfections. Use a vertical 3:4 composition.\n\nAvoid photorealism, excessive detail, busy backgrounds, and unnecessary text."
  },
  {
    title: "Dreamy golden-olive portrait",
    tag: "Cinematic portrait",
    category: "Portraits",
    image: "assets/samples/Dreamy-golden-olive-portrait.jpeg",
    needsPhoto: true,
    text: "Create a dreamy, cinematic DSLR-style portrait with an 85mm lens and an f/1.4 shallow-depth-of-field aesthetic. Keep the subject sharp and photorealistic, with strong background separation, soft halo-like blur, and creamy circular bokeh. Use warm golden-olive color grading with muted forest greens, yellow-green highlights, and deep charcoal shadows. Add soft golden sunlight, atmospheric haze, subtle vintage film grain, soft contrast, and gently lifted shadows while keeping skin tones natural and balanced.\n\nKeep the overall image high-resolution and realistic, not artificial or AI-looking. Avoid an all-over yellow cast, HDR, oversaturation, and distortion."
  },
  {
    title: "Frosted-glass abstract poster",
    tag: "Editorial poster",
    category: "Posters & Design",
    image: "assets/samples/Frosted-glass-abstract-poster.jpg",
    needsPhoto: true,
    text: "Transform the uploaded photograph into a premium minimalist abstract poster with one continuous composition. Preserve recognisable silhouettes, pose, accessories, and subject relationships through geometric forms, delicate lines, and overlapping translucent frosted-glass layers.\n\nBalance crisp contours with selective, region-specific blur and varied transparency. Centre the composition on an ivory or light-toned background with generous negative space and subtle geometric guides.\n\nUse fresh, luminous colors inspired by the photograph, balancing gentle warm and cool tones with soft sunlight accents. Add a small English title or number in refined editorial typography. Keep the ratio to 4:5.\n\nKeep the result elegant, airy, and contemporary. Avoid detailed facial features, photorealism, cartoons, glossy plastic, muddy or fluorescent colors, excessive effects, and uniform blur."
  },
  {
    title: "Premium 3D pop-out collage",
    tag: "Editorial collage",
    category: "Posters & Design",
    image: "assets/samples/Premium-3D-pop-out-collage.jpg",
    needsPhoto: true,
    text: "Transform the uploaded photo into a premium minimalist editorial collage on a warm ivory paper background, using a vertical 3:4 composition. Keep the original photo and subject unchanged. Create a realistic 3D pop-out effect, with the subject and natural elements extending beyond the bottom edge of the photo frame. Add subtle shadows and convincing depth, with elegant luxury-magazine aesthetics."
  },
  {
    title: "Geometric character poster",
    tag: "Character illustration",
    category: "Illustration & 3D",
    image: "assets/samples/Geometric-character-poster.jpg",
    needsPhoto: true,
    text: "Create a finished editorial character poster inspired by the uploaded reference image. Preserve the subject's recognizable identity, hairstyle, clothing details, pose, and important visual characteristics while translating them into a sophisticated flat geometric illustration.\n\nFORMAT LOCK\n\nCreate one standalone poster in a vertical 3:4 composition with an edge-to-edge warm off-white paper background and a clean editorial layout.\n\nCHARACTER\n\nDepict one adult character constructed from a few oversized, asymmetric geometric shapes. Use slightly exaggerated proportions, a small head, elongated capsule-like limbs, simple mitten-style hands, and one oversized object integrated naturally into the pose and silhouette. Preserve the subject's recognizable appearance while simplifying details into graphic shapes.\n\nSTYLE\n\nUse flat geometric illustration, asymmetric proportions, crisp color blocks, soft airbrushed shading, subtle dark-to-color spray gradients where shapes overlap, fine print grain, and delicate stippling mostly inside darker areas. Aim for a refined contemporary editorial poster aesthetic.\n\nFACE AND EXPRESSION\n\nUse minimal black cut-paper facial features: simple crescent eyes and a minimal mouth. Communicate the emotion primarily through the character's full-body gesture and silhouette rather than detailed facial expression.\n\nPALETTE\n\nUse warm off-white #F3F1EB, near-black #10100F, hot pink #F553D2, warm red #F42726, cobalt #293EA1, and emerald #13785D. Keep colors flat and graphic, with controlled soft gradients only where forms overlap.\n\nKeep the character and oversized object as the main visual focus. Use generous negative space and a balanced editorial arrangement. The object should visibly affect the overall silhouette and feel integrated into the character's pose.\n\nNEGATIVE PROMPT\n\nNo extra text, logos, outlined cartoon style, glossy 3D, realistic skin, photorealism, coarse canvas texture, busy background, extra limbs, distorted anatomy, excessive facial detail, photorealistic shading, random objects, clutter, or watermark."
  },
  {
    title: "Tilt-shift miniature comparison",
    tag: "Miniature effect",
    category: "Photo Effects",
    image: "assets/samples/Tilt-shift-miniature-comparison.jpg",
    needsPhoto: true,
    text: "Create a vertical before-and-after comparison image in a 3:4 aspect ratio, divided horizontally into two exactly equal halves with no borders, gaps, or dividing lines.\n\nTOP HALF — ORIGINAL PHOTOGRAPH\nPreserve the provided photograph exactly as it is, maintaining its realistic appearance without modifications. Fully respect the original composition, framing, perspective, colors, lighting, and all original elements of the scene.\n\nBOTTOM HALF — MINIATURE MODEL\nRecreate exactly the same scene with composition, framing, and camera angle identical to the original photograph, but transform it into a scale model with a photographic tilt-shift effect.\n\nConvert buildings into architectural scale models made of matte resin with smooth surfaces. Transform trees and vegetation into small artificial foliage elements that are soft, fluffy, and characteristic of miniature models. Use vivid, intense, highly saturated colors for a cheerful, eye-catching aesthetic. Where present in the original, make water and sky bright blue, with fluffy white clouds in the sky. Create a sharply focused band across the middle plane of the scene, with strong blur in the foreground and background. Make the result an extremely detailed, three-dimensional physical scale model, professionally photographed like a small miniature world.\n\nMANDATORY RESTRICTIONS\nThe bottom half must depict exactly the same location and elements as the photograph in the top half, without changing their arrangement or viewing angle. Do not add objects, buildings, characters, or other elements that do not exist in the original scene, except for visual adjustments necessary to achieve the miniature effect. Do not include any text, titles, labels, watermarks, frames, or additional decorative elements."
  },
  {
    title: "Aggressive handheld motion blur",
    tag: "Motion blur",
    category: "Photo Effects",
    image: "assets/samples/Aggressive-handheld-motion-blur.jpg",
    needsPhoto: true,
    text: "Apply an aggressive, high-intensity handheld camera-shake effect, as if the photograph were taken while walking quickly or shaking the camera during a long exposure. Keep the main subject perfectly sharp, frozen, and photorealistic, with no distortion to the face, body, pose, outfit, or core structure. Only the background and trailing edges should show motion.\n\nCreate chaotic left-to-right motion streaks across the scene, including long, thick luminous smears, doubled and tripled motion trails, jittery horizontal vibrations, wide bands of stretched highlights and reflections, and soft darkness pulled into bright streaks. Simulate erratic camera movement with micro-jitters inside the streaks, layered blur directions (primarily horizontal with subtle diagonal wobble), and uneven smear intensity.\n\nBlend multiple ghost gradients tightly around the subject's silhouette: soft, semi-transparent contour trails hugging the hair, shoulders, arms, torso, and clothing edges. Make the trails feel like light being torn backward, not duplicated subjects. Let the dominant color of the outfit softly bleed into the motion blur behind the subject.\n\nIncrease the glow and drag of bright scene elements: stretch highlights into thick glowing ribbons, smear reflections dramatically, and blend bright colors into a continuous motion wash. Keep everything fluid, organic, and fully blended, with no hard edges or cutout look. Make the background feel like an explosive burst of motion and energy while the subject remains perfectly crisp and untouched. The result should look like a real extreme long-exposure photograph with aggressive handheld shake."
  },
  {
    title: "Voxel forest player portrait",
    tag: "Voxel scene",
    category: "Photo Effects",
    image: "assets/samples/Voxel-forest-player-portrait.jpg",
    needsPhoto: true,
    text: "Transform the environment in the uploaded photo into a blocky voxel sandbox-game world, while keeping the person completely realistic and unchanged. Preserve the person's identity, face, body, pose, clothing, and details exactly as in the original photograph. Rebuild only the environment with cubic blocks and a soft, misty forest atmosphere. Add a floating label that reads \"player 1\" in a white pixelated font. Keep the contrast clear between the photorealistic person and the stylized voxel surroundings."
  },
  {
    title: "Portrait with music player and mini-me",
    tag: "Portrait edit",
    category: "Portraits",
    image: "assets/samples/Portrait-with-music-player-and-mini-me.jpg",
    needsPhoto: true,
    text: "Create an ultra-realistic smartphone portrait using the reference image as the only source for the background, outfit, and pose. Accurately match the exact background, clothing, colors, accessories, hairstyle, body position, and pose. Do not redesign, replace, or alter any reference details.\n\nPlace a small stylized cartoon version of the same person beside the subject, matching the exact hairstyle, outfit, accessories, and pose. The cartoon figure stands on the ground at the subject's side, roughly waist height, and casts its own realistic shadow.\n\nMUSIC PLAYER\nAdd a large floating music player interface as a glossy translucent dark panel with softly rounded corners, tilted slightly in perspective so it sits in three-dimensional space. Include a square album cover, song title and artist name, a small heart icon, a progress bar with elapsed and remaining time, and playback controls for shuffle, previous, pause, next, and repeat.\n\nPOSITION\nFloat the panel in the upper portion of the frame, high beside the subject's head and shoulders. Let its lower edge or nearest corner barely overlap and touch the subject's shoulder, as if resting lightly against him. Keep the overlap small; never cover the face, torso, or outfit.\n\nPlace the panel on the opposite side of the frame from the cartoon character. If the character is on the left of the subject, place the panel on the right, and vice versa. Never place both on the same side or let the panel crowd or overlap the cartoon. Balance both elements across the frame with the real subject between them. Make the panel large and clearly readable, with soft glass reflections picking up the surrounding scene.\n\nUse bright natural daylight, realistic shadows and reflections, natural skin texture, accurate colors, and highly detailed photorealistic smartphone photography in a vertical composition.\n\nSTRICT RULE\nThe reference image takes absolute priority. Do not invent a new background, outfit, or pose. Make no unwanted changes, add no extra accessories, and do not alter proportions. Both figures must share the lighting direction, shadow angle, and color grade of the reference photo."
  },
  {
    title: "Slow-shutter motion-smear portrait",
    tag: "Motion portrait",
    category: "Photo Effects",
    image: "assets/samples/Slow-shutter-motion-smear-portrait.jpg",
    needsPhoto: true,
    text: "Transform the photograph into a clean, minimal studio portrait with a horizontal motion-blur smear, as if captured at a slow shutter speed while the subject moved sideways.\n\nTHE SUBJECT — FROM @image1, PRESERVED\nKeep the person exactly as photographed: same face, bone structure, expression, hairstyle, facial hair, skin tone, and body proportions. Keep every piece of clothing identical—including jacket, shirt, collar, sunglasses, and jewelry—in the same colors and fit. Do not beautify, smooth, slim, de-age, or restyle. Do not substitute a model's face. Place the subject slightly off-center, framed from the head to upper body and cropped around mid-chest.\n\nTHE MOTION BLUR\nApply a directional horizontal smear across the subject, as though they moved laterally during a slow exposure. Keep the face largely readable: eyes, nose, and mouth should retain enough definition to recognize the person, while surrounding areas drag sideways. Intensify the blur outward from the face: let the hair form long, soft streaks, stretch the shoulders and jacket edges horizontally, and dissolve the outer silhouette into translucent trails. Pull all trails in one consistent direction across the image. Layer faint repeated edges within the trail so it reads as continuous movement, with ghosting growing fainter farther from the body. Let trails bleed softly into the background and disappear, without a hard edge where the subject ends.\n\nKeep the blur smooth and optical, like real lens and shutter movement—never a digital smudge, stepped or repeated copy-paste, radial blur, or zoom blur.\n\nTHE BACKGROUND\nReplace the original background with a clean, bright, near-white seamless studio backdrop: pale, soft, and empty, with a barely perceptible grey gradient. Include no wall, texture, objects, shadow line, or horizon. Let motion trails fade into the background until they vanish.\n\nLIGHTING\nUse soft, heavily diffused frontal light, even across face and body with gentle falloff. Keep highlights bright and clean, and shadows soft, open, and shallow. Avoid harsh light, strong directional shadows, and hotspots. Let the light flatter fabric and skin texture without sculpting deep contrast.\n\nCOLOR AND FINISH\nUse natural, lightly desaturated, clean color with true, slightly cool skin tones. Retain distinctive colors such as tinted lenses or a colored garment without oversaturating them. Keep contrast low to moderate and the overall image bright, airy, modern, ethereal, and futuristic. Add very fine grain and subtle bloom around the brightest areas.\n\nAvoid a fully blurred or changed face, a different person, an altered outfit, removed sunglasses, beautified skin, a sharp static image without motion, radial or zoom blur, vertical blur, digital smudges, stepped or repeated duplicate copies, dark or colored backgrounds, visible backdrop edges, cast shadows on the backdrop, harsh contrast, crushed blacks, oversaturated color, CGI or illustration, text, logos, and watermarks. Use moderate edit strength (0.5–0.65); higher strength may repaint the face and reduce likeness."
  },
  {
    title: "Cinematic night light-drag portrait",
    tag: "Night photography",
    category: "Photo Effects",
    image: "assets/samples/Cinematic-night-light-drag-portrait.jpg",
    needsPhoto: true,
    text: "Apply a cinematic nighttime long-exposure light-drag effect to the uploaded photo. Keep the scene, subject, and setting exactly as they are; this is a shutter and lighting effect, not a new image.\n\nTHE SUBJECT — FROZEN SHARP\nKeep the person exactly as photographed: same face, bone structure, expression, hairstyle, skin tone, body proportions, pose, gesture, and everything they are holding. Keep every piece of clothing identical in the same colors and fit. Freeze them crisp and sharp with a front-facing flash: clear detail in the face, fabric, and hair. Use a bright hard flash from the front, brighter than the ambient scene, with a short, soft shadow behind them. They are the only sharp thing in the frame.\n\nTHE LIGHT TRAILS\nSmear everything in motion into long streaks of light across a slow exposure. Draw long, continuous ribbons racing horizontally across the background, with secondary diagonal streaks cutting upward and across the frame. Suggest passing traffic, trams, buses, signage, and street lamps: use warm yellow and amber for headlights and sodium lamps, cool teal and cyan for LED and shopfront light, and occasional red from tail lights. Keep trails smooth, unbroken, flowing, and varied in thickness and brightness. Overlap them in layers; allow some to sweep in gentle curves. Let them pass both in front of and behind the subject, wrapping the frame with a sense of speed. Let the brightest trails bloom and bleed softly into the surrounding dark, with glow spreading outward from their cores.\n\nTHE GHOST\nAdd a subtle ghosted second image of the subject, slightly offset behind and to one side of the sharp version. Keep it semi-transparent, soft, blurred, and faint, as if they shifted slightly during the long exposure—not a full duplicate.\n\nTHE SCENE\nKeep the original location, architecture, vehicles, signage, and street furniture in place. Keep stationary elements recognizable but slightly softened; let moving elements dissolve into streaks. Add ambient neon glow from signs and windows, light bleed around bright sources, and atmospheric haze so the light has depth.\n\nGRADE AND FINISH\nPreserve the photo's original colors, skin tones, and outfit colors. Use deep, rich night blacks and luminous highlights that bloom rather than clip, with moderate contrast. Add slight chromatic aberration at the frame edges and fine grain, as in a real night exposure. Aim for moody urban night photography: intentional motion drag, vivid light streaks, and a subject standing still at the center of a city in motion.\n\nAvoid a blurred or soft subject or face, a changed face, a different person, an altered outfit, a re-posed subject, beautified skin, a changed background or location, broken or dashed light trails, short stubby streaks, straight rigid lines without flow, a daytime scene, flat even lighting, missing flash on the subject, a fully duplicated second person, oversaturated neon, CGI or illustration, text, logos, and watermarks."
  },
  {
    title: "Compact-camera portrait grade",
    tag: "Camera color grade",
    category: "Portraits",
    image: "assets/samples/Compact-camera-portrait-grade.jpg",
    needsPhoto: true,
    text: "Re-render this photo as if it had been shot on a Canon PowerShot G7 X instead of a phone. Output a vertical 4:5 image. Keep the subject, pose, outfit, location, and composition exactly as they are; this is a camera and grade change only.\n\nREMOVE THE PHONE LOOK\nStrip out computational HDR: stop lifting shadows, flattening highlights, and evening out exposure across the frame. Restore real dynamic range, with genuinely dark shadows and bright highlights in the same frame.\n\nCONTRAST AND TONE\nDeepen shadows noticeably so they hold rich dark detail rather than grey lifted murk. Let highlights roll off smoothly and creamily without clipping. Raise overall contrast for a fuller, more dimensional image, and add a subtle natural vignette darkening the frame corners.\n\nCOLOR\nPush color richer and warmer. Give skin real warmth and depth—golden and healthy with visible blood tone beneath, never flat, grey, or orange. Deepen foliage greens, push water and sky toward richer teal and blue, and warm the light tones. Make saturation fuller than a phone's but still natural, never garish.\n\nDEPTH AND FOCUS\nUse shallower depth of field than a phone. Keep the subject's face sharp and let the background fall away into a softer, creamier blur with gentle bokeh on highlights. Add separation between the subject and the background.\n\nTEXTURE\nKeep real skin texture: pores, freckles, fine hairs, and natural imperfections. Do not smooth, beautify, or airbrush. Add fine natural grain across the frame and a touch of optical softness at the frame edges, as a real compact lens gives.\n\nIDENTITY\nKeep the same face, bone structure, expression, hairstyle, skin tone, freckles, marks, jewelry, clothing, and pose exactly as photographed. Do not beautify, slim, de-age, or restyle.\n\nAvoid a flat HDR look, lifted grey shadows, an evenly exposed frame, washed-out color, smoothed or airbrushed skin, orange or sunburnt skin tones, oversaturated color, crushed blacks without detail, over-sharpening, halos around edges, a deep all-in-focus background, a changed face, a different person, an altered outfit, a changed location, text, and watermarks. Apply a light touch: this is a grade, not a rebuild, so do not redraw the face."
  }
];
