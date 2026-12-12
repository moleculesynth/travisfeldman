import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const html = await readFile(new URL("../out/index.html", import.meta.url), "utf8");
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

test("server-renders the 1.2.1 restrained exhibition index", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Travis Feldman<\/title>/i);
  assert.doesNotMatch(html, /Homepage 0\.3\.5|Homepage 0\.3\.6|Homepage 1\.0\.1|Homepage 1\.0\.2|Homepage 1\.0\.3|Homepage 1\.2\.1/);
  assert.match(html, /<div class="identity-ledger"><p>projects<\/p><\/div>/);
  assert.doesNotMatch(html, /works, exhibitions, recordings, writing/);
  assert.doesNotMatch(html, /2001—present/);
  assert.match(html, /100 Trees/);
  assert.match(html, /Selva[\s\S]*Oscura/);
  assert.match(html, /Micrographia/);
  assert.match(html, /Night Shift/);
  assert.match(html, /Welding \+ Woodwork/);
  assert.doesNotMatch(html, /Metalworks (?:&amp;|&) Design/);
  assert.match(html, /2016–2023/);
  assert.doesNotMatch(html, /ShopBot CNC machine mounted on a heavy-duty welded frame/);
  assert.match(html, /Molecule Synth/);
  assert.match(html, /GANtoons/);
  assert.doesNotMatch(html, />GAN-Art</);
  assert.match(html, /MoviePosterGAN/);
  assert.match(html, /Consumerismos/);
  assert.match(html, /2001–2002/);
  assert.match(html, /PIJIN/);
  assert.match(html, /BPOW!!!/);
  assert.match(html, /Battery Powered Orchestra Workshop \(BPOW!!!\)/);
  assert.match(html, /Shrink Circuits Nomad Lab/);
  assert.match(html, /Playable prototypes/);
  assert.match(html, /Artworks Summer Youth Program/);
  assert.match(html, /Seattle · 2001/);
  assert.match(html, /Nerve Maps/);
  assert.match(html, /The Many Mansions/);
  assert.match(html, /Tarot TV/);
  assert.doesNotMatch(html, /A reader among machines|id="about"|>About</);
  assert.equal((html.match(/id="pijin"/g) ?? []).length, 1);
  assert.equal((html.match(/id="shrink-circuits"/g) ?? []).length, 1);
  assert.equal((html.match(/id="welding-woodwork"/g) ?? []).length, 1);
  assert.equal((html.match(/id="gan-art"/g) ?? []).length, 1);
  assert.equal((html.match(/id="gantoons"|id="movieposter-gan"/g) ?? []).length, 0);
  assert.equal((html.match(/id="artworks"/g) ?? []).length, 1);
  const chronologicalProjects = [
    "nerve-maps",
    "signal-studies",
    "micrographia",
    "night-shift",
    "hundred-trees",
    "writing-inclusive-makerspaces",
    "selva-oscura",
    "writing-learning-makerspaces",
    "gan-art",
    "welding-woodwork",
    "shrink-circuits",
    "pijin",
    "bpow",
    "molecule-synth",
    "prototypes",
    "many-mansions",
    "writing-controversial-crabbe",
    "writing-four-zoas",
    "writing-ancient-languages",
    "writing-sappho",
    "consumerisms",
    "tarot-tv",
    "artworks",
  ];
  const chronologicalPositions = chronologicalProjects.map((id) => html.indexOf(`id="${id}"`));
  assert.ok(chronologicalPositions.every((position) => position >= 0));
  assert.deepEqual(chronologicalPositions, [...chronologicalPositions].sort((left, right) => left - right));
  assert.ok((html.match(/>\[\+\]</g) ?? []).length >= 12);
  assert.doesNotMatch(html, /more images|\[rearrange\]/i);
  assert.equal((html.match(/archive-image-button/g) ?? []).length, 0);
  assert.match(html, /loading="lazy"/);
  assert.match(html, /\/optimized\/thumb\/art\/micro-extra-06\.jpg/);
  assert.doesNotMatch(html, /\/optimized\/thumb\/art\/micro-cicadas\.jpg/);
  assert.match(html, /\/optimized\/thumb\/art\/trees-extra-24\.jpg/);
  assert.doesNotMatch(html, /\/optimized\/thumb\/art\/trees-contact-sheet\.jpg/);
  assert.doesNotMatch(html, /(?:src|srcset)="\/(?:art|artworks|images)\//);
  assert.match(html, /aria-controls="micrographia-more"/);
  assert.match(html, /id="micrographia-more"/);
  assert.match(html, /<h2>IMAGE<\/h2>[\s\S]*Micrographia[\s\S]*Night Shift[\s\S]*100 Trees[\s\S]*Selva Oscura[\s\S]*GANtoons[\s\S]*Consumerismos[\s\S]*Tarot TV/);
  assert.match(html, /<h2>SYSTEM<\/h2>/);
  assert.match(html, /<h2>SYSTEM<\/h2>[\s\S]*Welding \+ Woodwork[\s\S]*Shrink Circuits[\s\S]*Molecule Synth[\s\S]*PIJIN[\s\S]*BPOW!!![\s\S]*Playable prototypes[\s\S]*Artworks/);
  assert.match(html, /<h2>SOUND<\/h2>/);
  assert.match(html, /<h2>SOUND<\/h2>[\s\S]*<h2>WRITING<\/h2>/);
  assert.match(html, /Learning in makerspaces/);
  assert.match(html, /Makerspaces as social systems[\s\S]*2023[\s\S]*Learning in makerspaces<\/span><time>2020<\/time>[\s\S]*Controversial Crabbe[\s\S]*2012[\s\S]*William Blake \/ The Four Zoas[\s\S]*2005[\s\S]*English Literature and Ancient Languages[\s\S]*2004[\s\S]*Sappho: Poems and Fragments[\s\S]*2002/);
  assert.match(html, /id="writing-learning-makerspaces"[\s\S]*?<h2>Learning in makerspaces<\/h2><time>2020<\/time>/);
  assert.match(html, /<h2><em>Selva Oscura<\/em><\/h2>/);
  assert.match(html, /\/optimized\/thumb\/images\/writing-inclusive-makerspaces\.jpg/);
  assert.doesNotMatch(html, /DISCO!! Extended Play circular Shrink Circuits board design/);
  assert.match(html, /many-mansions-flyer\.jpg/);
  assert.doesNotMatch(html, /many-mansions-album\.jpg/);
  assert.match(html, /nerve-maps-anatomy\.jpg/);
  const signalStudies = html.match(/id="signal-studies"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.match(signalStudies, /<h2>Signal Studies<\/h2><time>2024–present<\/time>/);
  assert.match(signalStudies, />Play(?:<!-- -->)? <span aria-hidden="true">↗<\/span><\/a>/);
  assert.match(signalStudies, /\/optimized\/thumb\/images\/polymetric-fields\.webp/);
  assert.equal((signalStudies.match(/href="https:\/\/moleculesynth\.com\/signal-studies\/"/g) ?? []).length, 2);
  assert.doesNotMatch(html, /optimized\/thumb\/images\/nerve-maps\.jpg/);
  assert.equal((html.match(/class="project-thumbnail-contain"/g) ?? []).length, 2);
  assert.equal((html.match(/project-header-thumbnail/g) ?? []).length, 23);
  assert.match(html, /\/optimized\/thumb\/artworks\/view-of-the-walkway\.jpg/);
  assert.doesNotMatch(html, /trees-stream|selva-stream|micro-stream|metalworks-stream|night-stream|molecule-stream|shrink-stream|consumerisms-stream|tarot-stream|gan-stream|bpow-stream|prototype-stream|sound-stream|many-mansions-cover|movieposter-hero/);
  assert.doesNotMatch(html, /<figcaption>Speakers|<figcaption>ShopBot frame|<figcaption>Rolling classroom system|<figcaption>Material studies|<figcaption>Wood \+ sound|<figcaption>Fur \+ steel/);
  assert.match(html, />email<\/a>[\s\S]*github/);
  assert.doesNotMatch(html, /<div class="index-footer">(?:(?!<\/div>)[\s\S])*Kickstarter/);
  assert.doesNotMatch(html, /<div class="index-footer">(?:(?!<\/div>)[\s\S])*Behance/);
  assert.doesNotMatch(html, /<div class="index-footer">(?:(?!<\/div>)[\s\S])*Bandcamp/);
  assert.doesNotMatch(html, /portrait-workshop|Between materials/);
  assert.doesNotMatch(html, /<details>/);
  assert.doesNotMatch(html, /micro-more-|night-extra-|trees-extra-(?!24\.jpg)|selva-extra-|metal-extra-|tarot-archive-|bpow-archive-|prototype-extra-/);
  assert.match(html, /Nerve Maps[\s\S]*2025–present[\s\S]*The Many Mansions[\s\S]*2012–14/);
  assert.match(html, /Shrink Circuits[\s\S]*2013–18/);
  assert.doesNotMatch(html, />0[1-9] ·/);
  assert.doesNotMatch(html, />Selected work<\/p>/);
});

test("keeps video, Kickstarter, audio, writing, and project links direct", async () => {
  const response = await render();
  const html = await response.text();

  for (const destination of [
    "https://youtu.be/BNb0xTEe69I",
    "https://youtu.be/Ct37TbZJlrk",
    "https://youtu.be/lmEL5HyCGRE",
    "https://github.com/moleculesynth",
    "https://www.kickstarter.com/projects/travisfeldman/molecule-synth",
    "https://www.kickstarter.com/projects/travisfeldman/pijin-the-spelling-game-of-the-spoken-word",
    "https://pijin.org/",
    "https://www.kickstarter.com/projects/travisfeldman/bpow-battery-powered-orchestra-workshop",
    "https://moleculesynth.com",
    "https://nervemaps.bandcamp.com",
    "https://themanymansions.bandcamp.com/",
    "https://www.awesomefoundation.org/en/projects/30742-shrink-circuits-nomad-lab",
    "https://shrinkcircuits.org/",
    "https://ijamm.pubpub.org/pub/o9n1tv3t",
    "https://commons.wikimedia.org/wiki/File:George_Crabbe_by_Henry_William_Pickersgill.jpg",
    "https://commons.wikimedia.org/wiki/File:Bb209.1.3.ms.300.jpg",
    "https://www.researchgate.net/publication/33517168_The_contexts_and_production_of_William_Blake%27s_The_Four_Zoas_towards_a_theory_of_the_manuscript",
    "https://commons.wikimedia.org/wiki/File:Milton_Dictating_to_His_Daughter,_Henry_Fuseli_1794.jpg",
    "https://commons.wikimedia.org/wiki/File:Malarz_Safony_-_Kalpis_wykonana_technik%C4%85_Six.jpg",
    "https://bmcr.brynmawr.edu/2004/2004.08.11/",
    "mailto:moleculesynth@gmail.com",
  ]) {
    assert.ok(html.includes(destination), `missing direct destination: ${destination}`);
  }
  assert.equal((html.match(/class="image-credit-link"/g) ?? []).length, 4);
  assert.equal((html.match(/class="image-credit-line"><a[^>]*class="image-credit-link"[^>]*>image<\/a><\/span>/g) ?? []).length, 4);
  assert.match(html, />Read excerpt here(?:<!-- -->)? <span aria-hidden="true">↗<\/span><\/a>/);
  assert.match(html, /href="https:\/\/pijin\.org\/"[^>]*>Project site(?:<!-- -->)? <span aria-hidden="true">↗<\/span><\/a>/);
  assert.match(html, /id="pijin"[\s\S]*?>Kickstarter(?:<!-- -->)? <span[\s\S]*?>Project site(?:<!-- -->)? <span[\s\S]*?>Visual archive(?:<!-- -->)? <span/);
  assert.doesNotMatch(html, /linkedin\.com/i);
});

test("ships the restrained design system and deep archives without the source library", async () => {
  const [packageJson, page, styles, gitignore, ogImage, treeImage, selvaImage, ganImage, consumerImage, writingImage, metalImage, archiveImage, manyMansionsImage, shrinkImage, prototypeImage, artworksImage, treeContactSheet] = await Promise.all([
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../.gitignore", import.meta.url), "utf8"),
    readFile(new URL("../public/og-visual.png", import.meta.url)),
    readFile(new URL("../public/art/trees-35.jpg", import.meta.url)),
    readFile(new URL("../public/art/selva-moon-trees.jpg", import.meta.url)),
    readFile(new URL("../public/art/gantoons-comic-loop.jpg", import.meta.url)),
    readFile(new URL("../public/art/consumerisms-sage.jpg", import.meta.url)),
    readFile(new URL("../public/optimized/thumb/images/writing-sappho.jpg", import.meta.url)),
    readFile(new URL("../public/art/metal-shopbot.jpg", import.meta.url)),
    readFile(new URL("../public/art/metal-more-29.jpg", import.meta.url)),
    readFile(new URL("../public/art/many-mansions-album.jpg", import.meta.url)),
    readFile(new URL("../public/art/shrink-workshop.jpg", import.meta.url)),
    readFile(new URL("../public/art/prototype-extra-04.jpg", import.meta.url)),
    readFile(new URL("../public/optimized/full/artworks/view-of-the-walkway.jpg", import.meta.url)),
    readFile(new URL("../public/optimized/full/art/trees-contact-sheet.jpg", import.meta.url)),
  ]);
  const newGalleryAssets = await Promise.all([
    "../public/optimized/thumb/images/nerve-maps-anatomy.jpg",
    "../public/optimized/thumb/images/polymetric-fields.webp",
    "../public/optimized/thumb/art/many-mansions-flyer.jpg",
    "../public/optimized/full/images/molecule-santiago-chile.jpg",
    "../public/optimized/full/art/playable-racecar-game.jpg",
    "../public/optimized/full/art/playable-pijin-prototype.jpg",
    "../public/optimized/full/art/playable-hackathon.jpg",
    "../public/optimized/full/art/playable-hackathon-2.jpg",
    "../public/optimized/full/art/playable-hackathon-3.jpg",
    "../public/optimized/full/art/playable-shrink-sketch.jpg",
    "../public/optimized/full/art/playable-frankenanimals.jpg",
    "../public/optimized/full/art/playable-shrinkcircuits.jpg",
  ].map((asset) => readFile(new URL(asset, import.meta.url))));

  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(packageJson, /"version": "1\.2\.1"/);
  assert.match(page, /archive-lightbox/);
  assert.match(page, /aria-modal="true"/);
  assert.match(page, /ArrowLeft/);
  assert.match(page, /ArrowRight/);
  assert.match(page, /hashString\(`\$\{day\}\|\$\{archiveKey\}`\)/);
  assert.match(page, /className="archive-trees" shuffle=\{false\}/);
  assert.match(page, /className="project-control-row"/);
  assert.match(page, /target\.scrollIntoView/);
  assert.doesNotMatch(page, /preview\?: React\.ReactNode|className="project-preview"/);
  assert.match(page, /DISCO!! Extended Play circular Shrink Circuits board design/);
  for (const removedGallerySource of [
    "/art/metal-fur-table.jpg",
    "/art/shrink-lab.jpg",
    "/images/photo-1.jpg",
    "/images/photo-2.jpg",
    "/images/photo-3.jpg",
    "/images/photo-4.jpg",
    "/images/work-1.jpg",
    "/images/work-6.jpg",
    "/images/work-7.jpg",
    "/art/consumerisms-garden.jpg",
    "/art/consumerisms-view-5.jpg",
    "/art/consumerisms-view-6.jpg",
    "/art/consumer-more-new-01.jpg",
    "/art/consumer-more-new-02.jpg",
    "/art/consumer-more-new-04.jpg",
    "/art/consumerisms-view-1.jpg",
    "/artworks/fernandos-panel.jpg",
    "/artworks/cheyenes-poster.jpg",
    "/art/gantoons-movie-posters.jpg",
    "/art/metal-more-03.jpg",
    "/art/metal-extra-07.jpg",
    "/art/metal-more-11.jpg",
    "/art/metal-extra-01.jpg",
    "/art/metal-more-06.jpg",
    "/art/metal-shopbot.jpg",
    "/art/metal-whiteboard.jpg",
    "/art/metal-speaker-wood.jpg",
    "/artworks/fernando-scratches-his-head-what-next.jpg",
    "/artworks/circle.jpg",
    "/art/selva-extra-13.jpg",
    "/art/selva-more-new-05.jpg",
    "/art/selva-extra-08.jpg",
    "/art/selva-extra-07.jpg",
    "/art/selva-extra-05.jpg",
    "/art/selva-more-new-02.jpg",
    "/art/selva-extra-12.jpg",
    "/art/selva-moon-sky.jpg",
    "/art/selva-dusk-forest.jpg",
    "/art/night-extra-04.jpg",
    "/art/night-extra-01.jpg",
    "/art/night-skyward-2.jpg",
    "/art/micro-town-council.jpg",
    "/art/bpow-archive-07.jpg",
  ]) {
    assert.ok(!page.includes(removedGallerySource), `removed gallery source remains: ${removedGallerySource}`);
  }
  for (const newMicrographiaImage of [
    "micro-ya.jpg",
    "micro-ya-2.jpg",
    "micro-ya-3.jpg",
    "micro-ya-4.jpg",
    "micro-ya-5.jpg",
    "micro-ya-6.jpg",
    "micro-ya-74.jpg",
    "micro-ya-75.jpg",
  ]) {
    assert.ok(page.includes(`/art/${newMicrographiaImage}`), `missing Micrographia image: ${newMicrographiaImage}`);
  }
  for (const newNightShiftImage of [
    "night-shift-1.jpg",
    "night-shift-1-2.jpg",
    "night-shift-1-3.jpg",
    "night-shift-1-4.jpg",
    "night-shift-1-5.jpg",
    "night-shift-1-6.jpg",
    "night-shift-1-7.jpg",
    "night-shift-1-8.jpg",
    "night-shift-1-10.jpg",
  ]) {
    assert.ok(page.includes(`/art/${newNightShiftImage}`), `missing Night Shift image: ${newNightShiftImage}`);
  }
  for (const removedDuplicate of [
    "micro-ya-60.jpg",
    "micro-ya-64.jpg",
    "micro-more-05.jpg",
    "micro-more-06.jpg",
    "night-extra-09.jpg",
  ]) {
    assert.ok(!page.includes(`/art/${removedDuplicate}`), `duplicate gallery image remains: ${removedDuplicate}`);
  }
  assert.equal((page.match(/captionedArchive\(\[/g) ?? []).length, 2);
  assert.equal((page.match(/captionedImages\(\[/g) ?? []).length, 9);
  assert.match(page, /activeImage\.caption \?\? activeImage\.alt/);
  assert.match(page, /"Cicadidae"/);
  assert.match(page, /"Blockade"/);
  assert.match(page, /"Skyglow"/);
  for (const galleryCaption of [
    "Index",
    "Lunation",
    "Resonance",
    "Oracle",
    "Performance",
    "Demonstration",
    "Luminescence",
    "Swarm",
    "Conductivity",
    "Atelier",
  ]) {
    assert.ok(page.includes(`"${galleryCaption}"`), `missing gallery caption: ${galleryCaption}`);
  }
  assert.match(page, /numberedArchive\("selva-more-new", 8, "Additional Selva Oscura photograph", \[2, 5, 8\]\)/);
  assert.match(page, /numberedArchive\("selva-extra", 24, "Additional Selva Oscura photograph", \[1, 3, 5, 7, 8, 11, 12, 13, 16, 17, 18, 23, 24\]\)/);
  assert.match(page, /numberedArchive\("metal-more", 30, "Welding and Woodwork study", \[3, 4, 6, 11, 18, 24, 30\]\)/);
  assert.match(page, /numberedArchive\("metal-extra", 13, "Additional Welding and Woodwork study", \[1, 4, 7, 8\]\)/);
  assert.match(page, /numberedArchive\("tarot-archive", 18, "Tarot TV still", \[18\]\)/);
  assert.match(page, /numberedArchive\("tarot-extra", 5, "Additional Tarot TV still", \[1, 3\]\)/);
  assert.match(page, /numberedArchive\("bpow-archive", 12, "BPOW workshop and performance photograph", \[1, 7\]\)/);
  assert.match(page, /\/art\/consumerisms-sage\.jpg/);
  assert.match(page, /\/images\/writing-sappho\.jpg/);
  assert.match(page, /\{expanded \? more : null\}/);
  assert.doesNotMatch(page, /project-rearrange-button|rearrangeSignal|summary=/);
  assert.match(page, /className="expanded-view"/);
  assert.doesNotMatch(page, /archive-toolbar|shuffleStep/);
  assert.match(styles, /--mono:/);
  assert.match(styles, /--sans:/);
  assert.match(styles, /--accent: #00ff00/);
  assert.match(styles, /grid-template-columns: minmax\(0, 1fr\) clamp\(190px, 25vw, 320px\)/);
  assert.match(styles, /\.project-header-thumbnail \{[\s\S]*height: 100%;[\s\S]*width: 100%;/);
  assert.match(styles, /gallery-project:nth-of-type\(4n \+ 1\)/);
  assert.match(styles, /height: 100svh;[\s\S]*overflow-y: auto;/);
  assert.match(styles, /content: "# "/);
  assert.match(styles, /\.identity-ledger \{[\s\S]*color: var\(--muted\)/);
  assert.match(styles, /letter-spacing: \.68em/);
  assert.doesNotMatch(styles, /content: "## "/);
  assert.doesNotMatch(styles, /\.version::before|\.about-panel|\.metalworks-stream figcaption/);
  assert.doesNotMatch(styles, /--serif:|--acid:|--blue:|--violet:/);
  assert.match(gitignore, /\/source-assets\//);
  assert.ok(ogImage.byteLength > 100_000);
  assert.ok(treeImage.byteLength > 100_000);
  assert.ok(selvaImage.byteLength > 100_000);
  assert.ok(ganImage.byteLength > 10_000);
  assert.ok(consumerImage.byteLength > 100_000);
  assert.ok(writingImage.byteLength > 25_000);
  assert.ok(metalImage.byteLength > 100_000);
  assert.ok(archiveImage.byteLength > 50_000);
  assert.ok(manyMansionsImage.byteLength > 50_000);
  assert.ok(shrinkImage.byteLength > 50_000);
  assert.ok(prototypeImage.byteLength > 50_000);
  assert.ok(artworksImage.byteLength > 20_000);
  assert.ok(treeContactSheet.byteLength > 100_000);
  assert.ok(newGalleryAssets.every((asset) => asset.byteLength > 10_000));
});
