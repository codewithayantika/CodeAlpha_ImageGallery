// The Visual Diary — gallery data and interactions
// Photos are loaded from Unsplash. An internet connection is needed for the images.
const photos = [
  ["Flowers","Petal daydream","1490750967868-88aa4486c946"],
  ["Flowers","A little in bloom","1494972308805-463bc619d34e"],
  ["Flowers","Garden notes","1455659817273-f96807779a8a"],
  ["Flowers","Blush bouquet","1468327768560-75b778034e9f"],
  ["Flowers","Wildflower mood","1495231916356-a86217efff12"],
  ["Flowers","Soft petals","1499002238440-d264edd596ec"],
  ["Flowers","Sunday stems","1508610048659-a06b669e3321"],
  ["Flowers","Blooming slowly","1523438885200-e635ba2c371e"],
  ["Flowers","Flower market","1518895949257-7621c3c786d7"],
  ["Flowers","Fresh picked","1525310072745-f49212b5ac6d"],
  ["Flowers","Rose-tinted","1496065187959-7f07b8353c55"],
  ["Flowers","Spring study","1490750967868-88aa4486c946"],
  ["Flowers","Tiny blossoms","1494972308805-463bc619d34e"],
  ["Flowers","A floral pause","1455659817273-f96807779a8a"],
  ["Flowers","In full bloom","1468327768560-75b778034e9f"],
  ["Travel","Somewhere by the sea","1476514525535-07fb3b4ae5f1"],
  ["Travel","Postcard from afar","1500530855697-b586d89ba3ee"],
  ["Travel","The scenic route","1501785888041-af3ef285b470"],
  ["Travel","Mountain air","1464822759023-fed622ff2c3b"],
  ["Travel","A new view","1519608487953-e999c86e7455"],
  ["Travel","Wander often","1469474968028-56623f02e42e"],
  ["Travel","Blue horizon","1470770841072-f978cf4d019e"],
  ["Travel","Faraway feeling","1473116763249-2faaef81ccda"],
  ["Travel","Weekend escape","1507525428034-b723cf961d3e"],
  ["Travel","Coastal roads","1499856871958-5b9627545d1a"],
  ["Travel","Old town stroll","1516483638261-f4dbaf036963"],
  ["Travel","A place to pause","1488646953014-85cb44e25828"],
  ["Travel","Open landscapes","1500534623283-312aade485b7"],
  ["Travel","Window seat views","1530789253388-582c481c54b0"],
  ["Travel","Take the long way","1500534314209-a25fceb9f5b5"],
  ["Fashion","Everyday elegance","1483985988355-763728e1935b"],
  ["Fashion","A softer kind of style","1529139574466-a303027c1d8b"],
  ["Fashion","Street style notes","1496747611176-843222e1e57c"],
  ["Fashion","The outfit edit","1509631179647-0177331693ae"],
  ["Fashion","A little black dress","1485230895905-ec40ba36b9bc"],
  ["Fashion","Weekend uniform","1539109136881-3be0616acf4b"],
  ["Fashion","Effortless layers","1525507119028-ed4c629a60a3"],
  ["Fashion","Modern muse","1515886657613-9f3515b0c78f"],
  ["Fashion","Closet inspiration","1490481651871-ab68de25d43d"],
  ["Fashion","The colour story","1529139574466-a303027c1d8b"],
  ["Fashion","A look to keep","1496747611176-843222e1e57c"],
  ["Fashion","Style journal","1509631179647-0177331693ae"],
  ["Fashion","Dressed in neutrals","1485230895905-ec40ba36b9bc"],
  ["Fashion","On the go","1539109136881-3be0616acf4b"],
  ["Fashion","Wear it your way","1525507119028-ed4c629a60a3"],
  ["Food","Coffee","1495474472287-4d71bcdd2085"],
  ["Food"," always","1488477181946-6428a0291777"],
  ["Food","A sweet afternoon","1509440159596-0249088772ff"],
  ["Food","Brunch mood","1551024506-0bccd828d307"],
  ["Food","Fresh from the oven","1565299624946-b28f40a0ae38"],
  ["Food","Little treats","1504754524776-8f4f37790ca0"],
  ["Food","The breakfast table","1490645935967-10de6ba17061"],
  ["Food","Something delicious","1540189549336-e6e99c3679fe"],
  ["Food","A slow lunch","1476224203421-9ac39bcb3327"],
  ["Food","Berry season","1498837167922-ddd27525d352"],
  ["Food","Sunday baking","1482049016688-2d3e1b311543"],
  ["Food","A taste of summer","1512621776951-a57141f2eefd"],
  ["Food","Made with love","1504674900247-0877df9cc836"],
  ["Food","The good stuff","1504754524776-8f4f37790ca0"],
  ["Food","Sweet little pause","1490645935967-10de6ba17061"],
  ["People","Golden hour people","1534528741775-53994a69daeb"],
  ["People","A candid moment","1524504388940-b1c1722653e1"],
  ["People","Soft focus memories","1529626455594-4ff0802cfef5"],
  ["People","A face in the crowd","1508214751196-bcfd4ca60f91"],
  ["People","Sunlit portraits","1506794778202-cad84cf45f1d"],
  ["People","Little expressions","1531123897727-8f129e1688ce"],
  ["People","The human story","1500648767791-00dcc994a43e"],
  ["People","Everyday magic","1521119989659-a83eee488004"],
  ["People","A quiet smile","1534528741775-53994a69daeb"],
  ["People","In good company","1524504388940-b1c1722653e1"],
  ["People","Portrait notes","1508214751196-bcfd4ca60f91"],
  ["People","A moment together","1506794778202-cad84cf45f1d"],
  ["People","Natural light","1531123897727-8f129e1688ce"],
  ["People","People watching","1500648767791-00dcc994a43e"],
  ["People","Life in frames","1529626455594-4ff0802cfef5"],
  ["Sky","Cotton candy skies","1534088568595-a066f410bcda"],
  ["Sky","Cloud watching club","1490730141103-6cac27aaab94"],
  ["Sky","A sky full of wonder","1519681393784-d120267933ba"],
  ["Sky","Pastel evening","1500534623283-312aade485b7"],
  ["Sky","After the rain","1499346030926-9a72daac6c63"],
  ["Sky","Blue hour","1500534314209-a25fceb9f5b5"],
  ["Sky","Sunset state of mind","1497250681960-ef046c08a56e"],
  ["Sky","Look up","1518837695005-2083093ee35b"],
  ["Sky","A little daydream","1504608524841-42fe6f032b4b"],
  ["Sky","Golden clouds","1534088568595-a066f410bcda"],
  ["Sky","The moon tonight","1490730141103-6cac27aaab94"],
  ["Sky","Painted skies","1519681393784-d120267933ba"],
  ["Sky","Evening glow","1499346030926-9a72daac6c63"],
  ["Sky","Above the rooftops","1518837695005-2083093ee35b"],
  ["Sky","Wide open sky","1504608524841-42fe6f032b4b"],
  ["Nature","Into the green","1441974231531-c6227db76b6e"],
  ["Nature","Fern and forest","1448375240586-882707db888b"],
  ["Nature","Fresh air therapy","1472396961693-142e6e269027"],
  ["Nature","Wild and wonderful","1497250681960-ef046c08a56e"],
  ["Nature","A quiet trail","1470071459604-3b5ec3a7fe05"],
  ["Nature","Green escape","1500530855697-b586d89ba3ee"],
  ["Nature","Earth tones","1501004318641-b39e6451bec6"],
  ["Nature","Nature study","1511497584788-876760111969"],
  ["Nature","Among the trees","1441974231531-c6227db76b6e"],
  ["Nature","A little wilderness","1472396961693-142e6e269027"],
  ["Nature","The forest floor","1448375240586-882707db888b"],
  ["Nature","Morning in the meadow","1470071459604-3b5ec3a7fe05"],
  ["Nature","Leaves and light","1501004318641-b39e6451bec6"],
  ["Nature","Still waters","1511497584788-876760111969"],
  ["Nature","Rooted in calm","1497250681960-ef046c08a56e"],
  ["Interiors","A quiet corner","1616486338812-3dadae4b4ace"],
  ["Interiors","Slow mornings at home","1600210492486-724fe5c67fb0"],
  ["Interiors","Sunlit spaces","1600607687939-ce8a6c2518c"],
  ["Interiors","The cosy edit","1618221195710-dd6b41faaea6"],
  ["Interiors","Room to breathe","1616486029423-aaa4789e8c9a"],
  ["Interiors","A home story","1600607687920-4e2a09cf159d"],
  ["Interiors","Soft living","1615874694520-474822394e73"],
  ["Interiors","A little sanctuary","1600210492486-724fe5c67fb0"],
  ["Interiors","Warm minimalism","1616486338812-3dadae4b4ace"],
  ["Interiors","The reading nook","1600607687939-ce8a6c2518c"],
  ["Interiors","Everyday spaces","1618221195710-dd6b41faaea6"],
  ["Interiors","Calm corners","1616486029423-aaa4789e8c9a"],
  ["Interiors","Natural textures","1600607687920-4e2a09cf159d"],
  ["Interiors","Home sweet home","1615874694520-474822394e73"],
  ["Interiors","A place to unwind","1600210492486-724fe5c67fb0"],
  ["Clothes","The outfit diary","1490481651871-ab68de25d43d"],
  ["Clothes","Textures and tones","1515886657613-9f3515b0c78f"],
  ["Clothes","Closet favourites","1483985988355-763728e1935b"],
  ["Clothes","A little layering","1529139574466-a303027c1d8b"],
  ["Clothes","Soft essentials","1496747611176-843222e1e57c"],
  ["Clothes","The denim edit","1509631179647-0177331693ae"],
  ["Clothes","Neutral wardrobe","1485230895905-ec40ba36b9bc"],
  ["Clothes","Everyday pieces","1539109136881-3be0616acf4b"],
  ["Clothes","A style detail","1525507119028-ed4c629a60a3"],
  ["Clothes","Folded favourites","1490481651871-ab68de25d43d"],
  ["Clothes","Dressed simply","1515886657613-9f3515b0c78f"],
  ["Clothes","Wardrobe notes","1483985988355-763728e1935b"],
  ["Clothes","A pop of colour","1529139574466-a303027c1d8b"],
  ["Clothes","Comfort first","1496747611176-843222e1e57c"],
  ["Clothes","The clothing edit","1509631179647-0177331693ae"],
  ["Makeup","Getting ready slowly","1522335789203-aabd1fc54bc9"],
  ["Makeup","Beauty shelf stories","1596462502278-27bfdc403348"],
  ["Makeup","A little self-care","1601049541289-9b1b7bbbfe19"],
  ["Makeup","Soft glam","1526045478516-99145907023c"],
  ["Makeup","The makeup edit","1512496015851-a90fb38ba796"],
  ["Makeup","Everyday glow","1515377905703-c4788e51af15"],
  ["Makeup","Blush tones","1522335789203-aabd1fc54bc9"],
  ["Makeup","Beauty details","1596462502278-27bfdc403348"],
  ["Makeup","A fresh face","1601049541289-9b1b7bbbfe19"],
  ["Makeup","The vanity shelf","1526045478516-99145907023c"],
  ["Makeup","A touch of colour","1512496015851-a90fb38ba796"],
  ["Makeup","Pretty essentials","1515377905703-c4788e51af15"],
  ["Makeup","Glow notes","1522335789203-aabd1fc54bc9"],
  ["Makeup","A beauty ritual","1596462502278-27bfdc403348"],
  ["Makeup","Ready in a minute","1601049541289-9b1b7bbbfe19"],
  ["Backgrounds","A little backdrop","1497250681960-ef046c08a56e"],
  ["Backgrounds","Pastel textures","1518837695005-2083093ee35b"],
  ["Backgrounds","Soft focus","1490730141103-6cac27aaab94"],
  ["Backgrounds","Colour study","1500530855697-b586d89ba3ee"],
  ["Backgrounds","Quiet patterns","1534088568595-a066f410bcda"],
  ["Backgrounds","Dreamy details","1470770841072-f978cf4d019e"],
  ["Backgrounds","Natural canvas","1499346030926-9a72daac6c63"],
  ["Backgrounds","A calm palette","1500534623283-312aade485b7"],
  ["Backgrounds","Light and shadow","1519681393784-d120267933ba"],
  ["Backgrounds","Abstract moments","1501004318641-b39e6451bec6"],
  ["Backgrounds","Gentle tones","1470071459604-3b5ec3a7fe05"],
  ["Backgrounds","The texture edit","1501785888041-af3ef285b470"],
  ["Backgrounds","A softer scene","1469474968028-56623f02e42e"],
  ["Backgrounds","Neutral mood","1497250681960-ef046c08a56e"],
  ["Backgrounds","A little atmosphere","1518837695005-2083093ee35b"]
];

// Build valid Unsplash image URLs from photo IDs.
const imageUrl = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=850&q=82`;
// If an individual Unsplash photo is unavailable, try the other gallery photos
// before showing a graceful placeholder. This prevents broken-image boxes.
const fallbackPhotoIds = [...new Set(photos.map(photo => photo[2]))];
function fallbackImage(img) {
  const tried = Number(img.dataset.fallbackTried || 0);
  if (tried >= fallbackPhotoIds.length) {
    img.classList.add("image-unavailable");
    img.removeAttribute("src");
    img.alt = "Photo temporarily unavailable";
    return;
  }
  img.dataset.fallbackTried = String(tried + 1);
  img.src = imageUrl(fallbackPhotoIds[(tried + 1) % fallbackPhotoIds.length]);
}
const grid = document.getElementById("galleryGrid");
const filters = document.getElementById("filters");
const searchInput = document.getElementById("searchInput");
const savedToggle = document.getElementById("savedToggle");
const savedCount = document.getElementById("savedCount");
const resultLabel = document.getElementById("resultLabel");
const emptyState = document.getElementById("emptyState");
const loadMore = document.getElementById("loadMore");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxCount = document.getElementById("lightboxCount");

let activeFilter = "All";
let showSavedOnly = false;
let visibleCount = 30;
let currentPhotoIndex = 0;
let saved = new Set();

function filteredPhotos() {
  const term = searchInput.value.trim().toLowerCase();
  return photos.filter(photo => {
    const matchesCategory = activeFilter === "All" || photo[0] === activeFilter;
    const matchesSearch = `${photo[0]} ${photo[1]}`.toLowerCase().includes(term);
    const matchesSaved = !showSavedOnly || saved.has(photo[2]);
    return matchesCategory && matchesSearch && matchesSaved;
  });
}

function updateSavedCount() {
  savedCount.textContent = saved.size;
  savedToggle.setAttribute("aria-pressed", String(showSavedOnly));
  savedToggle.querySelector("span").textContent = showSavedOnly ? "♥" : "♡";
}

function renderGallery() {
  const results = filteredPhotos();
  const shown = results.slice(0, visibleCount);
  grid.innerHTML = shown.map((photo, index) => {
    const [category, title, id] = photo;
    const isSaved = saved.has(id);
    return `
      <article class="photo-card" style="animation-delay:${Math.min(index * 25, 250)}ms">
        <img src="${imageUrl(id)}" alt="${title}" loading="lazy" onerror="fallbackImage(this)">
        <div class="photo-overlay">
          <div class="photo-info"><small>${category}</small><strong>${title}</strong></div>
          <button class="save-photo ${isSaved ? "saved" : ""}" data-save="${id}" aria-label="${isSaved ? "Remove from" : "Add to"} saved photos">${isSaved ? "♥" : "♡"}</button>
        </div>
      </article>`;
  }).join("");
  resultLabel.textContent = showSavedOnly ? `${results.length} saved little moments` : `${results.length} little moments to explore`;
  emptyState.hidden = results.length !== 0;
  loadMore.hidden = shown.length >= results.length || results.length === 0;
  updateSavedCount();

  grid.querySelectorAll(".photo-card").forEach(card => {
    card.addEventListener("click", event => {
      if (event.target.closest(".save-photo")) return;
      const index = shown.indexOf(results.find(p => p[1] === card.querySelector("strong").textContent));
      openLightbox(photos.indexOf(shown[index]));
    });
  });
  grid.querySelectorAll(".save-photo").forEach(button => {
    button.addEventListener("click", event => {
      event.stopPropagation();
      const id = button.dataset.save;
      saved.has(id) ? saved.delete(id) : saved.add(id);
      renderGallery();
    });
  });
}

function openLightbox(index) {
  if (index < 0) return;
  currentPhotoIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function updateLightbox() {
  const photo = photos[currentPhotoIndex];
  lightboxImage.src = imageUrl(photo[2]);
  lightboxImage.alt = photo[1];
  lightboxTitle.textContent = photo[1];
  lightboxCategory.textContent = photo[0];
  lightboxCount.textContent = `${String(currentPhotoIndex + 1).padStart(2, "0")} / ${photos.length}`;
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function moveLightbox(step) {
  currentPhotoIndex = (currentPhotoIndex + step + photos.length) % photos.length;
  updateLightbox();
}

filters.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  showSavedOnly = false;
  filters.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
  visibleCount = 30;
  renderGallery();
});
searchInput.addEventListener("input", () => { visibleCount = 30; renderGallery(); });
savedToggle.addEventListener("click", () => {
  showSavedOnly = !showSavedOnly;
  activeFilter = "All";
  filters.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.filter === "All"));
  visibleCount = 200;
  renderGallery();
});
loadMore.addEventListener("click", () => { visibleCount += 12; renderGallery(); });
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
document.getElementById("prevImage").addEventListener("click", () => moveLightbox(-1));
document.getElementById("nextImage").addEventListener("click", () => moveLightbox(1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});

renderGallery();
