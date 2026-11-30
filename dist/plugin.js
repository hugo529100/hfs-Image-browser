exports.version = 9.6;
exports.apiRequired = 10.1;
exports.repo = "hugo529100/hfs-Image-browser";
exports.description = "High-efficiency Picasa-style image browser with thumbnail strip, progressive preview, and smart deferred loading.";
exports.depend = [{ "repo": "rejetto/thumbnails", "version": 4 }]
exports.frontend_js = ['main.js', 'fileshow-help-image.js'];
exports.frontend_css = ['style.css'];
exports.changelog = [
    { version: 9.6, message: "Removed mouse-wheel acceleration. Every wheel notch advances exactly one image, with only the existing 120ms debounce between notches; fast scrolling no longer skips multiple images, and the delta accumulator / speed curve / per-event batch limit are gone." },
    { version: 9.5, message: "Portrait keeps the comment visible. The comment is now the only rigid item in the row (flex:0 0 auto, capped at 35%, and 28% below 360px), while the filename became the single shrinkable one (flex:0 1 auto, min-width 3.5em / 3em, ellipsis) - so a long name is truncated first and the comment stays readable. Measured: at 390px a 60-character filename ellipsizes to 157px while the comment keeps its full 73px and the last button still ends at x=388 of 390; at 320px with a very long comment the comment keeps 89px (visible, clipped with an ellipsis) and nothing overflows the bar (buttons end at 319 of 321). All cases stay on one 27px row." },
    { version: 9.4, message: "Portrait top-bar order fixed: filename, then the comment, then the size/time tags (then the buttons). On narrow screens the controls container becomes display:contents, and the comment - which had no explicit order - defaulted to 0 and jumped in front of the filename; all three groups now carry explicit orders (filename 1, comment 2, details 3, buttons 4). The filename no longer stretches across the row either: it shrinks with an ellipsis and the leftover space sits between the tags and the right-aligned buttons, so no big empty gap shows inside the title area. Measured at 390px wide: filename x=2, comment x=81, tags x=156, buttons x=272..388, all in one 27px row." },
    { version: 9.3, message: "Top-bar button polish. (1) The Auto-play group never wraps: HFS renders the circled A and the seconds number inside one wrapper div, which could push the number under the A - that wrapper is now display:contents, so both are ordinary flex items and the seconds button always sits to the right of the A. (2) The A now lines up with the countdown button: HFS gives .icon-button a margin-top of 2px for optical centring but not .small, which left the A 1px high; the same margin is applied now, and both boxes stay 21.6 x 19.4 px. (3) Button spacing is a flat 2px: the 4px right margin on the countdown button is gone and .bar / .controls use gap 2px. Measured on desktop and 390px portrait: all buttons 21.6 x 19.4 at the same y, gaps 2px, bar still a single 27px row." },
    { version: 9.2, message: "Top-bar refinements. (1) The circled A is now really centred inside its button: HFS ships button .label { margin-left: .4em } (meant for icon+text buttons), which pushed the single glyph 2.16 px to the right, so the label now gets margin 0 plus width/height 100% - the measured offset is dx 0 / dy 0, and the remaining -0.9 px is just the font glyph box, identical to the countdown glyph. (2) Portrait and narrow screens stay on a single row (27 px bar instead of 47 px): the size/time tags come first, the filename follows with a 10 px indent and shrinks with an ellipsis, and the buttons remain right-aligned. The controls container switches to display: contents on those widths so the details, filename and buttons can be ordered on one line." },
    { version: 9.1, message: "Auto-play now matches the neighbouring icon buttons exactly: width 2em, height 1.8em, padding .1em and font-size 108% (HFS's own .icon-button recipe), plus min-height:0 to defeat the theme's button.small rule (Orange-theme sets min-height:22px/height:22px), which made it 3px taller than the rest. Measured 21.6 x 19.4 px in both landscape and portrait - pixel-identical to the help / countdown / fullscreen buttons - and clicking still toggles aria-pressed while the label stays the circled A." },
    { version: 9.0, message: "Top bar follows the video player's layout, scoped to the image viewer (via :has(.ib-strip-container)) so videos and audio are untouched: the filename sits on the left with ellipsis, the controls stay right-aligned in one 6px-gapped row, and on screens at or below 720px the controls take the first row (right aligned) while the filename wraps to its own row - saving width in portrait. The Auto-play button stays fully functional but its label is now the circled A (U+FE0E + U+24B6), shrinking it from about 84px to 28px; the label is re-applied whenever HFS re-renders the button. Measured: desktop bar 28px high in a single row, phone 48px with controls on row 1 and filename on row 2; Auto-play still toggles aria-pressed." },
    { version: 8.9, message: "Zooming in now starts the original download immediately. Pressing the + button, keyboard + / =, or pinching no longer waits for the settle delay and no longer runs the huge-image countdown: the plugin calls forceHugeLoad() directly (which clears any countdown overlay and opens the gate), so the original starts downloading the moment you zoom and the thumbnail only stands in while it loads. Repeated triggers are ignored - an image that is already loading or displayed is skipped, so holding + does not restart the download. Verified with a 35.5 MB image: 250 ms after the zoom the showing src is already the original and no countdown overlay appeared." },
    { version: 8.8, message: "Two drag fixes on touch devices. (1) The file-info bar now follows the drag: it updates on every switch in a light mode that reuses the list metadata (size / created / modified) instead of firing network requests, and the resolution / aspect / megapixels fill in after the release navigation. (2) No more strip twitch on release: navigateTo() reaches the target by clicking HFS's previous/next button one image at a time, and the strip used to follow every intermediate render - centering back and forth for a frame before settling. A new dragCommitting flag freezes the strip while that commit runs, so the only motion after release is the single smooth centering animation onto the committed image." },
    { version: 8.7, message: "Mouse wheel acceleration is calmer: the fast-scroll threshold rises from 2.2 to 4.5 px/ms and the acceleration curve only starts at 0.6 px/ms, so ordinary notches - and even moderately quick ones - stay at one image per notch. Only genuinely fast spinning reaches the accelerated path, where the per-image threshold is 18 px, the minimum gap 60 ms and at most 3 images per event (a burst also resets after 220 ms). Slow scrolling is unchanged." },
    { version: 8.6, message: "Stronger flick inertia and a velocity-aware mouse wheel. The glide now uses an explicit distance instead of exponential decay: travel = release speed x 90 ms, clamped to 0.35-2.6 items, animated with ease-out over 180-520 ms (a normal flick crosses one or two more images, a very fast one up to 2.6). The wheel now accumulates delta instead of one step per event: slow notches still switch exactly one image, while fast scrolling lowers the per-image threshold (55px -> 16px) and the gap between switches (110ms -> 55ms), up to 3 images per event - measured 4 notches at 260ms => +4 images, 10 notches at 25ms => +19 images." },
    { version: 8.5, message: "Flick inertia on the thumbnail strip: releasing a fast drag now glides a little further instead of stopping dead. Velocity is sampled over the last ~120 ms, then the strip keeps moving with exponential damping (max ~1.6 items, ~420 ms), still updating the highlight / drag preview / counter and the Click-sounds + Click-vibration feedback as it crosses images; the single navigation commit happens only once it settles. A new touch during the glide finishes it immediately, and if the strip is removed mid-glide the state is cleaned up without committing." },
    { version: 8.4, message: "Per-switch feedback while dragging the thumbnail strip: Click-sounds and Click-vibration only react to real pointerup/click events, so a touch drag stayed silent until release. The drag preview now calls window.clickVibration.tap() and window.clickSounds.click() on every index change (vibration first, then sound, matching a real tap so the delay sync still works). Click-sounds 1.8 exposes that small API (click / hover / load); both plugins are optional - when missing the calls are skipped silently." },
    { version: 8.3, message: "Version bump plus the upstream fixes this investigation led to: Page-Tag-Record 2.5 no longer rewrites the pager buttons' titles unless the text changes (it was emitting ~260 title mutations per second while a viewer was open), List-Cache 6.2 only writes its pager 'data-current' / header CSS variable when the value changes, and Musicplayer 9.2 only touches its body classes (mmp-embedded / mmp-bottom-stack / mmp-open) when they actually change. Those mutation storms were what starved the viewer mount on page 2+; Image-browser 8.1/8.2 already made the plugin immune, and these fixes remove the churn at its source (measured: Page-Tag-Record title writes 658 -> 0 per 2.5 s, Musicplayer body-class writes 453 -> 0, total idle mutations ~880 -> ~40)." },
    { version: 8.2, message: "Mutation-storm hardening: syncCountdownButton now compares before writing (class / aria-pressed / title / glyph), because the button is re-synced on every DOM change and unconditional writes themselves produce MutationRecords that can feed other plugins' observers. Measured with the List-cache frontend blocked: the paging buttons are still rewritten by other plugins (Page-Tag-Record re-titles them, Hotkey adds data-hotkey-tabindex), and serving the pre-8.1 main.js in that configuration still failed to mount on page 2 - so disabling List-cache is not a workaround. With 8.1/8.2 the viewer mounts on page 2 in both configurations." },
    { version: 8.1, message: "Paging fix: opening an image on page 2 or later could leave HFS's native viewer without the thumbnail strip (no plugin). HFS paging is client-side and the List-cache plugin re-applies the pager buttons' toggled class on every DOM change while the viewer opens; that mutation stream kept resetting the plugin's 60 ms mount timer, so mount() never ran. A pending mount is now coalesced (no longer reset by further mutations) and a 250 ms watchdog remounts whenever an image viewer is open without a mounted strip. Verified with headless Chrome on a 613-file folder at page size 50: page-1 and page-2+ images both open with the strip (counter 51 / 613)." },
    { version: 8.0, message: "Resolution / aspect / megapixels in the file-info bar: (1) they now update the moment the original image finishes loading - previously the info was only recomputed on the next click; (2) while the original is not loaded the plugin asks the backend for the size - a new ?ib_meta=1 endpoint reads only the first 256 KB of the file header (jpg/png/gif/webp/bmp/tif/psd, cached per path+size+mtime), so the values appear immediately even in thumbnail mode; (3) until they are known the three fields render dimmed (.ib-meta-unknown) and switch back to the normal colour once known. The canvas path records the decoded dimensions too, and the comparison now uses the effective URL so ?convert= formats (tif/bmp/psd) work." },
    { version: 7.9, message: "Viewer backdrop is now an opaque solid colour that follows the active theme's light/dark palette. HFS painted .file-show as rgba(136,136,136,.933) and the Orange theme paints the showing container as rgba(0,0,0,.8), so the whole screen was blended every frame. The plugin now paints both with the theme's own --deepprevew (light #dbdbdb, dark #000) and, when that variable is missing, derives a neutral tone from --bg / --text (near-white in light mode, near-black in dark mode), with a fixed fallback for older browsers. backdrop-filter stays off and the thumbnail strip is solid black instead of 95% black." },
    { version: 7.8, message: "Delete-then-advance fix: after deleting an image HFS switches the <img class=showing> to the next file, but the previous progressive-preview layer was still bound to that same <img> with the deleted image as its target, so its finalize never matched the new image and the main area kept showing the old one. The plugin now hands the preview over whenever HFS changes the image itself (new src detected in the DOM): stale previews are cleared and the new image gets its own thumbnail, or is revealed directly when already loaded. It also notices that HFS's folder list changed (deletion/addition), re-fetches the image list, re-resolves the current index from the displayed file name and rebuilds the strip, so the dead thumbnail no longer lingers and indices stay aligned." },
    { version: 7.7, message: "Config wording: dropped the Chinese word from the thumbnail settings' helper texts. They now simply read 'Recommended: pixels 600~800' and 'Recommended: quality 80~95', and the note under them says 'Recommended: pixels 600~800, quality 80~95'." },
    { version: 7.6, message: "Thumbnail preview settings in the panel: three new fields at the top of the Large Images tab (above the temporary-preview note) - pixels (default 800, recommended 600~800), quality (default 95, recommended 80~95) and regenerateBefore. They are the thumbnails plugin's settings, whose ?get=thumb images the browser reuses as temporary previews. On page load an admin session merges them into the thumbnails plugin through the official get_plugin / set_plugin API - only when they differ, and without touching its other keys - so they can be tuned here. After changing pixels or quality, bump regenerateBefore (or clear the thumbnail cache) so existing thumbnails are rebuilt." },
    { version: 7.5, message: "Countdown-load button styling: removed the custom semi-transparent 'off' look. Both modes now use HFS's native button appearance only - the countdown mode (\u24B8) uses the native toggled/pressed style, the thumbnail mode (\u24C9) is a plain native button - and the glyph alone tells you which mode is active." },
    { version: 7.4, message: "Countdown-load is now a two-state mode switch whose icon shows the active mode: circled-C = countdown mode (large images count down, then the original loads), circled-T = thumbnail mode (countdown disabled, nothing preloaded). The default is now thumbnail mode and the choice is stored under ib.loadMode; the old ib.countdownLoad key is no longer read, so every browser starts in thumbnail mode once and then remembers what you pick. The help page documents both glyphs, the new default and how to get the high-resolution image in thumbnail mode." },
    { version: 7.3, message: "Turning Countdown-load back on now starts the countdown for the current image immediately (it used to wait for the settle delay first). With the toggle off, navigating to a large image still shows only the thumbnail; pressing the button then pops the countdown right away, and the original loads when it finishes. Non-huge images are loaded directly when the toggle is turned back on." },
    { version: 7.2, message: "Zoom now pulls in the high-resolution image: pressing the toolbar + / keyboard + or pinching in triggers the normal loading flow for the current image even while Countdown-load is off (huge images show the countdown first, other images load after the settle delay). The progressive-preview layer receives the same zoom transform, so zooming a thumbnail gives immediate feedback instead of nothing until the full image arrives. Already-loaded, already-scheduled or already-counting-down images are not re-triggered, and a pinch requests it only once per gesture." },
    { version: 7.1, message: "Countdown-load glyph centering: the circled-C is now wrapped in its own flex-centred <span> (and the redundant font-size / line-height overrides are gone), so it sits exactly in the middle of the toolbar button like the help button's '?'. The stray leading variation selector (U+FE0E) was dropped, so the icon is a single character and cannot be nudged sideways by an invisible advance." },
    { version: 7.0, message: "Countdown-load polish: the toolbar button's title and aria-label are now capitalised ('Countdown-load'), and the in-app File Show help documents it - a new row plus notes in 'Large Images' (what ON/OFF do, and that the state is remembered in this browser) and a 'Touch Devices' row explaining that tapping the main preview loads the high-resolution image while Countdown-load is off." },
    { version: 6.9, message: "New Countdown-load toggle: a circled-C button (title 'Countdown-load') sits just left of the Auto-play button in the file-show toolbar and is remembered in localStorage. ON (default) keeps the current behaviour (settle delay / huge-image countdown, then automatic load). OFF: no countdown and no preloading at all - every image stays on its thumbnail as the temporary main image, and clicking the main area (or the same thumbnail again) loads the original immediately without a countdown. The drag preview's 'dwell upgrade' is disabled while off too, and the button is re-inserted automatically if HFS re-renders the toolbar." },
    { version: 6.8, message: "Regression fix: 6.7 made the drag preview invisible. The drag layer used to carry the ib-progressive-preview style class, so the new 'other layers yield while dragging' rule also matched the drag layer itself and hid it - dragging then showed no image change at all. The drag layer now has its own .ib-drag-preview class (full styling included), so the yielding rule can only affect the real progressive preview, the canvas layer and HFS's .cover. The drag preview is visible again and the previous image can no longer leak through its letterbox." },
    { version: 6.7, message: "Drag artefact fix: while the drag-preview layer owns the main area, the previous image's progressive-preview layer, the super-huge canvas layer and HFS's .cover underlay are now hidden too (new .ib-drag-owned class on .file-show), and the drag layer paints the container background (background: inherit) so its letterbox is a clean backdrop. Previously, dragging onto an image with a different aspect ratio could reveal the still-alive previous layer through the letterbox, which looked like two differently-proportioned images stacked together." },
    { version: 6.6, message: "Stale-image artefact fix: the main <img class=showing> used to be un-hidden in several places (interceptShowingWithThumb, the native loader's onReady and the progressive-preview finalize) even while a preview layer was responsible for the display. During fast switching between images of different aspect ratios, a late 'image ready' event could therefore re-show the previously loaded big image, which appeared stacked behind/around the new preview. Every reveal now goes through one gate (revealShowingIfIdle), and while a preview layer is active a .ib-showing-hidden class on .file-show keeps every .showing hidden - including <img> nodes HFS inserts after a re-render. The class is re-synced on DOM changes and removed on unmount." },
    { version: 6.5, message: "No more accidental downloads for TIFF/TIFF/BMP/PSD: HFS serves those as image/tiff or application/octet-stream, so any document-level open (refresh, pull-to-refresh, new tab from HFS's Open link, or HFS's own location.reload()) made Chrome/Safari save the file instead of showing it. The plugin now answers such document requests (Accept: text/html) with a small viewer page that displays the '?convert=' JPEG; explicit '?dl' downloads and all ?get= / ?convert= resource requests are untouched. New option 'Open TIFF / BMP / PSD in the browser instead of downloading' (Large Images tab) to turn it off." },
    { version: 6.3, message: "Orientation / viewport fix: thumbnail geometry now comes from a single metrics snapshot (CSS variables and pad/centering math can no longer disagree), centerOnIndex() measures the real cell position, and every strip rebuild re-injects the CSS variables first. Rotating now resets zoom, drops the drag preview, waits for iOS to report the new size and rebuilds the strip for the new orientation; plain toolbar resizes only re-center. The super-huge Canvas layer survives the rebuild, so a rotated canvas image no longer goes black. Resize work is deferred while dragging." },
    { version: 6.1, message: "Touch drag vs. huge-image countdown: starting a drag now suspends any pending deferred load and any running huge-image countdown of the previously selected image (countdown disappears, nothing is downloaded), re-arms it on release only if you stay on that image, and lets navigateTo() start a fresh countdown for the image actually selected. doLoadMainImage() is now hardened: it refuses to load while dragging or when the requested index is no longer the selected one, so a stale schedule can never pull in the pre-drag image." },
    { version: 5.8, message: "Dragging the thumbnail strip updates the main viewer live again, but through a single reused overlay <img> instead of a full navigateTo(): images already shown in this session display at full resolution from cache, unseen ones show their already-decoded thumbnail instantly and upgrade to the original after a 180ms dwell (huge images stay on the thumbnail). The overlay is handed over to the normal loader and removed only once the real image is painted, so there is no black flash and no flash back to the previous image." },
    { version: 5.7, message: "Touch/mobile fix: dragging the thumbnail strip no longer runs a full navigation (pushState + HFS redraw + image swap + HEAD request) on every 60ms tick, no longer reads getBoundingClientRect() for every rendered thumb on each move, and no longer fights centerOnIndex()'s centering transition. Touchmove is now coalesced into one rAF transform write with arithmetic hit-testing; navigation is committed once on release. Also removed the strip's backdrop-filter blur, per-thumb will-change layers and per-switch transitions while dragging." },
    { version: 5.5, message: "First-open interception: original image src is swapped to its thumbnail (or a blank pixel) before mount, so huge images no longer block the viewer in a black screen; countdown/gate now overlays the thumbnail instead of a blank frame. Fixed folderUri/currentName derivation when showing.src was already replaced." },
    { version: 5.4, message: "Added 'Super Huge Image Threshold (MB)': images >= this size still follow countdown/gate, then render via Canvas local drawing for smooth zoom/pan. Configurable in backend." },
    { version: 4.6, message: "Added 'Super Huge Image Threshold (MB)': images >= this size still follow countdown/gate, then render via Canvas local drawing for smooth zoom/pan. Configurable in backend." },
    { version: 4.4, message: "Removed preloadCount (conflicts with gate/countdown throttling)." },
    { version: 4.3, message: "Rearranged config dialog: 'Large Images' (threshold + countdown) first, 'Thumbnails' second." },
    { version: 4.2, message: "Added tabbed configuration dialog (General / Huge Images)." },
];
exports.config = {
    // ============================================
    // === Configuration Group Selector ===
    // ============================================
    config_tab: {
        type: 'select',
        defaultValue: 'large',
        options: {
            '1. Large Images': 'large',
            '2. Thumbnails': 'thumbs'
        },
        label: "Configuration Category",
        helperText: "Select a category to view and edit settings.",
        frontend: true
    },

    // ============================================
    // === 1. Large Images ===
    // ============================================
    // 闂佸啿鍘滈崑鎾绘煃閸忓浜?缂備椒璀﹂崰鏍э耿閹烘浼犲ù锝堟閺侀亶鏌ㄥ☉妯煎ⅵ闁逞屽墯閻熴倗绮笟鈧Λ鍡涘川椤旇棄鐦滄繝闈涘€归〃鍫ュ极閵堝绀?rejetto/thumbnails 婵犮垼鍩栭悧妤冩暜閵夆晜鏅璺烘閺佹﹢鏌嶉崗澶婁壕闂佸啿鍘滈崑鎾绘煃閸忓浜鹃梺鍐插帨閸嬫捇鏌嶉崗澶婁壕闂佸啿鍘滈崑鎾绘煃閸忓浜鹃梺鍐插帨閸嬫捇鏌嶉崗澶婁壕
    // Image-browser 闂佹眹鍔岀€氼厼袙閸ヮ剙鐤鹃柛宀€鍋熼崺濠囨偡閺団剝顥夋繝鈧幒鏂剧剨閺夊牄鍔嶇瑧 thumbnails 闂??get=thumb闂?
    // 闂佸湱顣介崑鎾趁归悩顔煎姎婵犫偓椤忓牊鐒绘繛鍡樺釜缁辨帡鏌ｉ埡浣烘憼閻㈩垰顕幊銏ゅ箰鎼搭澀绮梺鍝勫€块埀顒佺〒閳规帡鏌曢崱妤€鈧攱绂嶉幒鏃備笉闁挎稑瀚崐鐐烘煕濠㈡稏鍊濋悡鈺呮煕閹烘垶顥＄紒杈ㄥ哺瀹曟濡烽敂鎯у簥濠碘剝顨呴悧鎾绘偉濠婂牊顥堥柕蹇婂墲椤庡鏌?
    // 闂佸憡鎸哥粔鍫曨敂椤掑嫬瀚夐柛鎰典簼閺嗗繘鎮楃憴鍕嗘垿寮?get_plugin / set_plugin API 闂佺娉涢敃顏堝焵椤掍胶鎳嗛柨娑楃窔閹啴宕熼鐔蜂壕闁绘挸瀛╅崐銈吤归敐澶嬫锭妞ゆ洜濞€閺?
    // thumbnails 婵犮垼鍩栭悧妤冩暜閵夆晜鏅柛顐ｇ矌閻熸繈鏌￠崼婵嗘殭閻庢艾锕畷姘跺级閸喖绶繛瀵稿У閻楁鎮烽幒鎾村鐎广儱绻掔粈鍡涙煏?
    pixels: {
        showIf: x => x.config_tab === 'large',
        type: 'number', defaultValue: 800, min: 10, max: 2000,
        unit: 'pixels',
        label: "pixels - thumbnail size (preview source)",
        helperText: "Longest side of the thumbnails that the browser reuses as " +
                    "temporary previews. Recommended: pixels 600~800 - " +
                    "sharp enough for the preview, still fast to generate. " +
                    "Values above ~1000 slow down the first generation and grow " +
                    "the cache.",
        frontend: true
    },

    quality: {
        showIf: x => x.config_tab === 'large',
        type: 'number', defaultValue: 95, min: 1, max: 100,
        label: "quality - thumbnail JPEG quality",
        helperText: "JPEG quality of the generated thumbnails. " +
                    "Recommended: quality 80~95 - 100 is best quality but " +
                    "bigger files and slower generation.",
        frontend: true
    },

    regenerateBefore: {
        showIf: x => x.config_tab === 'large',
        type: 'date_time', defaultValue: '2026-11-12T00:34:25.652Z',
        label: "regenerateBefore - thumbnail cache invalidation",
        helperText: "Thumbnails older than this are regenerated on the next " +
                    "request. After changing pixels or quality, set it to now " +
                    "(or clear the thumbnail cache in the thumbnails plugin) so " +
                    "existing thumbnails are rebuilt.",
        frontend: true
    },

    largeImagesHint: {
        showIf: x => x.config_tab === 'large',
        type: 'select',
        defaultValue: 'ok',
        options: [
            { value: 'ok', label: 'About temporary preview quality...' }
        ],
        label: "Temporary preview quality",
         helperText: "The three values above are applied to the 'thumbnails' plugin " +
                    "(the browser reuses its ?get=thumb images as progressive " +
                    "previews). Recommended: pixels 600~800, quality 80~95. " +
                    "Turning EXIF OFF in the thumbnails plugin also helps clarity. " +
                    "After changing them, refresh 'regenerateBefore' so old " +
                    "thumbnails are rebuilt. Changes take effect after reloading " +
                    "the file browser page.",
        frontend: true
    },

    hugeImageThresholdMb: {
        showIf: x => x.config_tab === 'large',
        type: 'number', defaultValue: 6, min: 1, max: 4096,
        label: "Large Image Threshold (MB)",
        helperText: "Images at or above this size (MB) will show a countdown " +
                    "overlay before the original is loaded. Keep this in sync with " +
                    "rejetto/thumbnails' own huge-image threshold if you use it. " +
                    "Default 8 MB.",
        frontend: true
    },

    hugeCountdownSeconds: {
        showIf: x => x.config_tab === 'large',
        type: 'number', defaultValue: 3, min: 1, max: 60,
        label: "Large Image Countdown (seconds)",
        helperText: "Countdown shown before loading an image whose size is at " +
                    "or above 'Large Image Threshold'. Applies uniformly to all " +
                    "large images. Default 3 seconds.",
        frontend: true
    },

    canvasThresholdMb: {
        showIf: x => x.config_tab === 'large',
        type: 'number', defaultValue: 60, min: 1, max: 4096,
        label: "Super Huge Image Threshold (MB)",
        helperText: "Images at or above this size (MB) still follow the normal " +
                    "countdown/gate flow, but after the gate opens they are " +
                    "rendered with Canvas local drawing for smooth zoom/pan. " +
                    "Independent from 'Large Image Threshold'. Default 60 MB.",
        frontend: true
    },

    directOpenViewer: {
        showIf: x => x.config_tab === 'large',
        type: 'boolean', defaultValue: true,
        label: "Open TIFF / BMP / PSD in the browser instead of downloading",
        helperText: "When one of these files is opened as a page (refresh, " +
                    "new tab, HFS's Open, or an accidental browser reload), HFS " +
                    "would send image/tiff / application/octet-stream, so " +
                    "Chrome and Safari download the file instead of showing it. " +
                    "With this on, a small viewer page is served instead, using " +
                    "the '?convert=' conversion of the TIFF-Support / " +
                    "Bmp-support / Psd-support plugins. Explicit downloads " +
                    "('?dl') are never affected.",
        frontend: true
    },

    // ============================================
    // === 2. Thumbnails ===
    // ============================================
    thumbnailSize: {
        showIf: x => x.config_tab === 'thumbs',
        type: 'number', defaultValue: 54, min: 1, max: 200,
        label: "Thumbnail Size (desktop)",
        helperText: "Height of each thumbnail in the strip (desktop only). " +
                    "Unit is controlled by 'Thumbnail Size Unit' below. " +
                    "You can also use vh or vw. Default 54 px .",
        frontend: true
    },

    thumbnailSizeUnit: {
        showIf: x => x.config_tab === 'thumbs',
        type: 'select',
        defaultValue: 'px',
        options: [
            { value: 'px', label: 'px (pixels)' },
            { value: 'vh', label: 'vh (viewport height)' },
            { value: 'vw', label: 'vw (viewport width)' }
        ],
        label: "Thumbnail Size Unit (desktop)",
        helperText: "Unit for the desktop thumbnail height. Choose px, vh, or vw.",
        frontend: true
    },

    mobileThumbnailSize: {
        showIf: x => x.config_tab === 'thumbs',
        type: 'number', defaultValue: 48, min: 1, max: 160,
        label: "Thumbnail Size (mobile)",
        helperText: "Height of each thumbnail in the strip on mobile screens " +
                    "(width <= 640px). Unit is controlled by " +
                    "'Mobile Thumbnail Size Unit' below. " +
                    "You can also use vh or vw. Default 48 px .",
        frontend: true
    },

    mobileThumbnailSizeUnit: {
        showIf: x => x.config_tab === 'thumbs',
        type: 'select',
        defaultValue: 'px',
        options: [
            { value: 'px', label: 'px (pixels)' },
            { value: 'vh', label: 'vh (viewport height)' },
            { value: 'vw', label: 'vw (viewport width)' }
        ],
        label: "Mobile Thumbnail Size Unit",
        helperText: "Unit for the mobile thumbnail height. Choose px, vh, or vw.",
        frontend: true
    }
};

exports.configDialog = {
    maxWidth: 'md',
};

exports.changelog = [
    { version: 9.5, message: "Portrait keeps the comment visible. The comment is now the only rigid item in the row (flex:0 0 auto, capped at 35%, and 28% below 360px), while the filename became the single shrinkable one (flex:0 1 auto, min-width 3.5em / 3em, ellipsis) - so a long name is truncated first and the comment stays readable. Measured: at 390px a 60-character filename ellipsizes to 157px while the comment keeps its full 73px and the last button still ends at x=388 of 390; at 320px with a very long comment the comment keeps 89px (visible, clipped with an ellipsis) and nothing overflows the bar (buttons end at 319 of 321). All cases stay on one 27px row." },
    { version: 9.4, message: "Portrait top-bar order fixed: filename, then the comment, then the size/time tags (then the buttons). On narrow screens the controls container becomes display:contents, and the comment - which had no explicit order - defaulted to 0 and jumped in front of the filename; all three groups now carry explicit orders (filename 1, comment 2, details 3, buttons 4). The filename no longer stretches across the row either: it shrinks with an ellipsis and the leftover space sits between the tags and the right-aligned buttons, so no big empty gap shows inside the title area. Measured at 390px wide: filename x=2, comment x=81, tags x=156, buttons x=272..388, all in one 27px row." },
    { version: 9.3, message: "Top-bar button polish. (1) The Auto-play group never wraps: HFS renders the circled A and the seconds number inside one wrapper div, which could push the number under the A - that wrapper is now display:contents, so both are ordinary flex items and the seconds button always sits to the right of the A. (2) The A now lines up with the countdown button: HFS gives .icon-button a margin-top of 2px for optical centring but not .small, which left the A 1px high; the same margin is applied now, and both boxes stay 21.6 x 19.4 px. (3) Button spacing is a flat 2px: the 4px right margin on the countdown button is gone and .bar / .controls use gap 2px. Measured on desktop and 390px portrait: all buttons 21.6 x 19.4 at the same y, gaps 2px, bar still a single 27px row." },
    { version: 9.2, message: "Top-bar refinements. (1) The circled A is now really centred inside its button: HFS ships button .label { margin-left: .4em } (meant for icon+text buttons), which pushed the single glyph 2.16 px to the right, so the label now gets margin 0 plus width/height 100% - the measured offset is dx 0 / dy 0, and the remaining -0.9 px is just the font glyph box, identical to the countdown glyph. (2) Portrait and narrow screens stay on a single row (27 px bar instead of 47 px): the size/time tags come first, the filename follows with a 10 px indent and shrinks with an ellipsis, and the buttons remain right-aligned. The controls container switches to display: contents on those widths so the details, filename and buttons can be ordered on one line." },
    { version: 9.1, message: "Auto-play now matches the neighbouring icon buttons exactly: width 2em, height 1.8em, padding .1em and font-size 108% (HFS's own .icon-button recipe), plus min-height:0 to defeat the theme's button.small rule (Orange-theme sets min-height:22px/height:22px), which made it 3px taller than the rest. Measured 21.6 x 19.4 px in both landscape and portrait - pixel-identical to the help / countdown / fullscreen buttons - and clicking still toggles aria-pressed while the label stays the circled A." },
    { version: 9.0, message: "Top bar follows the video player's layout, scoped to the image viewer (via :has(.ib-strip-container)) so videos and audio are untouched: the filename sits on the left with ellipsis, the controls stay right-aligned in one 6px-gapped row, and on screens at or below 720px the controls take the first row (right aligned) while the filename wraps to its own row - saving width in portrait. The Auto-play button stays fully functional but its label is now the circled A (U+FE0E + U+24B6), shrinking it from about 84px to 28px; the label is re-applied whenever HFS re-renders the button. Measured: desktop bar 28px high in a single row, phone 48px with controls on row 1 and filename on row 2; Auto-play still toggles aria-pressed." },
    { version: 8.9, message: "Zooming in now starts the original download immediately. Pressing the + button, keyboard + / =, or pinching no longer waits for the settle delay and no longer runs the huge-image countdown: the plugin calls forceHugeLoad() directly (which clears any countdown overlay and opens the gate), so the original starts downloading the moment you zoom and the thumbnail only stands in while it loads. Repeated triggers are ignored - an image that is already loading or displayed is skipped, so holding + does not restart the download. Verified with a 35.5 MB image: 250 ms after the zoom the showing src is already the original and no countdown overlay appeared." },
    { version: 8.8, message: "Two drag fixes on touch devices. (1) The file-info bar now follows the drag: it updates on every switch in a light mode that reuses the list metadata (size / created / modified) instead of firing network requests, and the resolution / aspect / megapixels fill in after the release navigation. (2) No more strip twitch on release: navigateTo() reaches the target by clicking HFS's previous/next button one image at a time, and the strip used to follow every intermediate render - centering back and forth for a frame before settling. A new dragCommitting flag freezes the strip while that commit runs, so the only motion after release is the single smooth centering animation onto the committed image." },
    { version: 8.7, message: "Mouse wheel acceleration is calmer: the fast-scroll threshold rises from 2.2 to 4.5 px/ms and the acceleration curve only starts at 0.6 px/ms, so ordinary notches - and even moderately quick ones - stay at one image per notch. Only genuinely fast spinning reaches the accelerated path, where the per-image threshold is 18 px, the minimum gap 60 ms and at most 3 images per event (a burst also resets after 220 ms). Slow scrolling is unchanged." },
    { version: 8.6, message: "Stronger flick inertia and a velocity-aware mouse wheel. The glide now uses an explicit distance instead of exponential decay: travel = release speed x 90 ms, clamped to 0.35-2.6 items, animated with ease-out over 180-520 ms (a normal flick crosses one or two more images, a very fast one up to 2.6). The wheel now accumulates delta instead of one step per event: slow notches still switch exactly one image, while fast scrolling lowers the per-image threshold (55px -> 16px) and the gap between switches (110ms -> 55ms), up to 3 images per event - measured 4 notches at 260ms => +4 images, 10 notches at 25ms => +19 images." },
    { version: 8.5, message: "Flick inertia on the thumbnail strip: releasing a fast drag now glides a little further instead of stopping dead. Velocity is sampled over the last ~120 ms, then the strip keeps moving with exponential damping (max ~1.6 items, ~420 ms), still updating the highlight / drag preview / counter and the Click-sounds + Click-vibration feedback as it crosses images; the single navigation commit happens only once it settles. A new touch during the glide finishes it immediately, and if the strip is removed mid-glide the state is cleaned up without committing." },
    { version: 8.4, message: "Per-switch feedback while dragging the thumbnail strip: Click-sounds and Click-vibration only react to real pointerup/click events, so a touch drag stayed silent until release. The drag preview now calls window.clickVibration.tap() and window.clickSounds.click() on every index change (vibration first, then sound, matching a real tap so the delay sync still works). Click-sounds 1.8 exposes that small API (click / hover / load); both plugins are optional - when missing the calls are skipped silently." },
    { version: 8.3, message: "Version bump plus the upstream fixes this investigation led to: Page-Tag-Record 2.5 no longer rewrites the pager buttons' titles unless the text changes (it was emitting ~260 title mutations per second while a viewer was open), and List-Cache 6.2 only writes its pager 'data-current' / header CSS variable when the value changes. Those mutation storms were what starved the viewer mount on page 2+; Image-browser 8.1/8.2 already made the plugin immune, and these fixes remove the churn at its source." },
    { version: 8.2, message: "Mutation-storm hardening: syncCountdownButton now compares before writing (class / aria-pressed / title / glyph), because the button is re-synced on every DOM change and unconditional writes themselves produce MutationRecords that can feed other plugins' observers. Measured with the List-cache frontend blocked: the paging buttons are still rewritten by other plugins (Page-Tag-Record re-titles them, Hotkey adds data-hotkey-tabindex), and serving the pre-8.1 main.js in that configuration still failed to mount on page 2 - so disabling List-cache is not a workaround. With 8.1/8.2 the viewer mounts on page 2 in both configurations." },
    { version: 8.1, message: "Paging fix: opening an image on page 2 or later could leave HFS's native viewer without the thumbnail strip (no plugin). HFS paging is client-side and the List-cache plugin re-applies the pager buttons' toggled class on every DOM change while the viewer opens; that mutation stream kept resetting the plugin's 60 ms mount timer, so mount() never ran. A pending mount is now coalesced (no longer reset by further mutations) and a 250 ms watchdog remounts whenever an image viewer is open without a mounted strip. Verified with headless Chrome on a 613-file folder at page size 50: page-1 and page-2+ images both open with the strip (counter 51 / 613)." },
    { version: 8.0, message: "Resolution / aspect / megapixels in the file-info bar: (1) they now update the moment the original image finishes loading - previously the info was only recomputed on the next click; (2) while the original is not loaded the plugin asks the backend for the size - a new ?ib_meta=1 endpoint reads only the first 256 KB of the file header (jpg/png/gif/webp/bmp/tif/psd, cached per path+size+mtime), so the values appear immediately even in thumbnail mode; (3) until they are known the three fields render dimmed (.ib-meta-unknown) and switch back to the normal colour once known. The canvas path records the decoded dimensions too, and the comparison now uses the effective URL so ?convert= formats (tif/bmp/psd) work." },
    { version: 7.9, message: "Viewer backdrop is now an opaque solid colour that follows the active theme's light/dark palette. HFS painted .file-show as rgba(136,136,136,.933) and the Orange theme paints the showing container as rgba(0,0,0,.8), so the whole screen was blended every frame. The plugin now paints both with the theme's own --deepprevew (light #dbdbdb, dark #000) and, when that variable is missing, derives a neutral tone from --bg / --text (near-white in light mode, near-black in dark mode), with a fixed fallback for older browsers. backdrop-filter stays off and the thumbnail strip is solid black instead of 95% black." },
    { version: 7.8, message: "Delete-then-advance fix: after deleting an image HFS switches the <img class=showing> to the next file, but the previous progressive-preview layer was still bound to that same <img> with the deleted image as its target, so its finalize never matched the new image and the main area kept showing the old one. The plugin now hands the preview over whenever HFS changes the image itself (new src detected in the DOM): stale previews are cleared and the new image gets its own thumbnail, or is revealed directly when already loaded. It also notices that HFS's folder list changed (deletion/addition), re-fetches the image list, re-resolves the current index from the displayed file name and rebuilds the strip, so the dead thumbnail no longer lingers and indices stay aligned." },
    { version: 7.7, message: "Config wording: dropped the Chinese word from the thumbnail settings' helper texts. They now simply read 'Recommended: pixels 600~800' and 'Recommended: quality 80~95', and the note under them says 'Recommended: pixels 600~800, quality 80~95'." },
    { version: 7.6, message: "Thumbnail preview settings in the panel: three new fields at the top of the Large Images tab (above the temporary-preview note) - pixels (default 800, recommended 600~800), quality (default 95, recommended 80~95) and regenerateBefore. They are the thumbnails plugin's settings, whose ?get=thumb images the browser reuses as temporary previews. On page load an admin session merges them into the thumbnails plugin through the official get_plugin / set_plugin API - only when they differ, and without touching its other keys - so they can be tuned here. After changing pixels or quality, bump regenerateBefore (or clear the thumbnail cache) so existing thumbnails are rebuilt." },
    { version: 7.5, message: "Countdown-load button styling: removed the custom semi-transparent 'off' look. Both modes now use HFS's native button appearance only - the countdown mode (\u24B8) uses the native toggled/pressed style, the thumbnail mode (\u24C9) is a plain native button - and the glyph alone tells you which mode is active." },
    { version: 7.4, message: "Countdown-load is now a two-state mode switch whose icon shows the active mode: circled-C = countdown mode (large images count down, then the original loads), circled-T = thumbnail mode (countdown disabled, nothing preloaded). The default is now thumbnail mode and the choice is stored under ib.loadMode; the old ib.countdownLoad key is no longer read, so every browser starts in thumbnail mode once and then remembers what you pick. The help page documents both glyphs, the new default and how to get the high-resolution image in thumbnail mode." },
    { version: 7.3, message: "Turning Countdown-load back on now starts the countdown for the current image immediately (it used to wait for the settle delay first). With the toggle off, navigating to a large image still shows only the thumbnail; pressing the button then pops the countdown right away, and the original loads when it finishes. Non-huge images are loaded directly when the toggle is turned back on." },
    { version: 7.2, message: "Zoom now pulls in the high-resolution image: pressing the toolbar + / keyboard + or pinching in triggers the normal loading flow for the current image even while Countdown-load is off (huge images show the countdown first, other images load after the settle delay). The progressive-preview layer receives the same zoom transform, so zooming a thumbnail gives immediate feedback instead of nothing until the full image arrives. Already-loaded, already-scheduled or already-counting-down images are not re-triggered, and a pinch requests it only once per gesture." },
    { version: 7.1, message: "Countdown-load glyph centering: the circled-C is now wrapped in its own flex-centred <span> (and the redundant font-size / line-height overrides are gone), so it sits exactly in the middle of the toolbar button like the help button's '?'. The stray leading variation selector (U+FE0E) was dropped, so the icon is a single character and cannot be nudged sideways by an invisible advance." },
    { version: 7.0, message: "Countdown-load polish: the toolbar button's title and aria-label are now capitalised ('Countdown-load'), and the in-app File Show help documents it - a new row plus notes in 'Large Images' (what ON/OFF do, and that the state is remembered in this browser) and a 'Touch Devices' row explaining that tapping the main preview loads the high-resolution image while Countdown-load is off." },
    { version: 6.9, message: "New Countdown-load toggle: a circled-C button (title 'Countdown-load') sits just left of the Auto-play button in the file-show toolbar and is remembered in localStorage. ON (default) keeps the current behaviour (settle delay / huge-image countdown, then automatic load). OFF: no countdown and no preloading at all - every image stays on its thumbnail as the temporary main image, and clicking the main area (or the same thumbnail again) loads the original immediately without a countdown. The drag preview's 'dwell upgrade' is disabled while off too, and the button is re-inserted automatically if HFS re-renders the toolbar." },
    { version: 6.8, message: "Regression fix: 6.7 made the drag preview invisible. The drag layer used to carry the ib-progressive-preview style class, so the new 'other layers yield while dragging' rule also matched the drag layer itself and hid it - dragging then showed no image change at all. The drag layer now has its own .ib-drag-preview class (full styling included), so the yielding rule can only affect the real progressive preview, the canvas layer and HFS's .cover. The drag preview is visible again and the previous image can no longer leak through its letterbox." },
    { version: 6.7, message: "Drag artefact fix: while the drag-preview layer owns the main area, the previous image's progressive-preview layer, the super-huge canvas layer and HFS's .cover underlay are now hidden too (new .ib-drag-owned class on .file-show), and the drag layer paints the container background (background: inherit) so its letterbox is a clean backdrop. Previously, dragging onto an image with a different aspect ratio could reveal the still-alive previous layer through the letterbox, which looked like two differently-proportioned images stacked together." },
    { version: 6.6, message: "Stale-image artefact fix: the main <img class=showing> used to be un-hidden in several places (interceptShowingWithThumb, the native loader's onReady and the progressive-preview finalize) even while a preview layer was responsible for the display. During fast switching between images of different aspect ratios, a late 'image ready' event could therefore re-show the previously loaded big image, which appeared stacked behind/around the new preview. Every reveal now goes through one gate (revealShowingIfIdle), and while a preview layer is active a .ib-showing-hidden class on .file-show keeps every .showing hidden - including <img> nodes HFS inserts after a re-render. The class is re-synced on DOM changes and removed on unmount." },
    { version: 6.5, message: "No more accidental downloads for TIFF/TIFF/BMP/PSD: HFS serves those as image/tiff or application/octet-stream, so any document-level open (refresh, pull-to-refresh, new tab from HFS's Open link, or HFS's own location.reload()) made Chrome/Safari save the file instead of showing it. The plugin now answers such document requests (Accept: text/html) with a small viewer page that displays the '?convert=' JPEG; explicit '?dl' downloads and all ?get= / ?convert= resource requests are untouched. New option 'Open TIFF / BMP / PSD in the browser instead of downloading' (Large Images tab) to turn it off." },
    { version: 6.3, message: "Orientation / viewport fix: thumbnail geometry now comes from a single metrics snapshot (CSS variables and pad/centering math can no longer disagree), centerOnIndex() measures the real cell position, and every strip rebuild re-injects the CSS variables first. Rotating now resets zoom, drops the drag preview, waits for iOS to report the new size and rebuilds the strip for the new orientation; plain toolbar resizes only re-center. The super-huge Canvas layer survives the rebuild, so a rotated canvas image no longer goes black. Resize work is deferred while dragging." },
    { version: 6.1, message: "Touch drag vs. huge-image countdown: starting a drag now suspends any pending deferred load and any running huge-image countdown of the previously selected image (countdown disappears, nothing is downloaded), re-arms it on release only if you stay on that image, and lets navigateTo() start a fresh countdown for the image actually selected. doLoadMainImage() is now hardened: it refuses to load while dragging or when the requested index is no longer the selected one, so a stale schedule can never pull in the pre-drag image." },
    { version: 5.8, message: "Dragging the thumbnail strip updates the main viewer live again, but through a single reused overlay <img> instead of a full navigateTo(): images already shown in this session display at full resolution from cache, unseen ones show their already-decoded thumbnail instantly and upgrade to the original after a 180ms dwell (huge images stay on the thumbnail). The overlay is handed over to the normal loader and removed only once the real image is painted." },
    { version: 5.7, message: "Touch/mobile fix: dragging the thumbnail strip no longer runs a full navigation (pushState + HFS redraw + image swap + HEAD request) on every 60ms tick, no longer reads getBoundingClientRect() for every rendered thumb on each move, and no longer fights centerOnIndex()'s centering transition." },
    { version: 4.6, message: "Added 'Super Huge Image Threshold (MB)': images >= this size still follow countdown/gate, then render via Canvas local drawing for smooth zoom/pan. Configurable in backend." },
    { version: 4.4, message: "Removed preloadCount (conflicts with gate/countdown throttling)." },
    { version: 4.3, message: "Rearranged config dialog: 'Large Images' (threshold + countdown) first, 'Thumbnails' second." },
    { version: 4.2, message: "Added tabbed configuration dialog (General / Huge Images)." },
];

exports.init = api => {
    const IMG_EXTS = [
        '.jpg', '.jpeg', '.png', '.gif', '.webp',
        '.bmp', '.svg', '.avif'
    ];

    // 闂佽楠哥换妤呪€栨径鎰棷闁靛ě鍐ㄎ﹀┑鐐差槹濞叉粌煤閸ф绠抽柕澶嗘杹閳ь剚鐟х划鍫ュ箒閹哄棗浜惧ù锝呮憸缁犳垿姊荤€ｎ亞澧曢柛妯荤⊕濞碱亝寰勭€ｎ剙搴婇梺姹囧妼鐎氼參鎮х粙娆惧殨闊洤顑傞崑?
    // 闁哄鍋涢ˇ浼存偘閵忋倖鍋?TIFF-Support / Bmp-support / Psd-support 闂??convert= 闂佸湱绮崝鎺旀閻㈢违?
    const CONVERTIBLE = {
        '.tif': 'tiff',
        '.tiff': 'tiff',
        '.bmp': 'bmp',
        '.psd': 'psd'
    };

    function extOf(p) {
        const s = String(p || '');
        const i = s.lastIndexOf('.');
        return i < 0 ? '' : s.slice(i).toLowerCase();
    }

    function esc(s) {
        return String(s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function baseName(p) {
        const s = String(p || '');
        const name = s.slice(s.lastIndexOf('/') + 1);
        try { return decodeURIComponent(name); } catch (e) { return name; }
    }

    // ============================================================
    // 閻熸粍婢樺畷顒勫磿濮樺彉鐒婇柛婵嗗閸ょ喖鏌＄仦璇插姤妞ゎ厼娼￠弫宥咁潩椤掆偓濞懷囨偣娴ｆ彃浜惧┑锛勫亾濡啴鎮ч悩缁樻櫖閻忕偠鍋愰悷婵嗏槈閹惧啿绾х紒渚婄畵瀵偊寮堕幋鏂夸壕閻庯綆鍋嗗畷鍙変繆?
    //
    // 闂佸憡鎸哥粔鍫曨敂椤掑嫬鎹堕柕濠忕岛閸嬫挾浠﹂挊澶嬫灳闂侀潻闄勯悧鐘诲磹閹炬枼鏌﹂柟鐑樻礈缁€鍡涙煕韫囧鍔橀柍褜鍓欑粔闈涱瀶椤忓棔鐒婇弶鍫涘妼閸樻帡鎮?闂?闂?闂佸磭顭堥幏鎴犳濞嗘垶鍠嗛柨婵嗘閳ь剝濮ら幆鏃堟晜閼测晝顢呭┑顕嗙稻閺屟呮閵夆晜鏅煫鍥ㄦ礃椤忋儵鏌﹂埀顒勵敆閳ь剟宕曞杈潟闁绘瑥鎳愮粈鍡涙煏?
    // 闂備緡鍋呴悷銊╂晬娓氣偓閹嫮鈧稒锚婢跺秹鎮规担鎻掍壕濠碉紕鍋撳Λ鍐偋閻樼粯鏅柛顐ゅ枑娴犳ê顭?256 KB闂佹寧绋戦ˇ瀹狀暰闂佸搫顑嗛崝鏇㈠及閸屾壕鍋撻悽鍛婁氦缂佽鲸鎹?O 濠德板€濆褔鎯冮鍕ュù锝夘棑閻﹀秴鈽夐幘宕囆㈢紒鐑╁亾闂佺娉涢敃銈囨暜椤愶箑鎹?
    // 婵炴垶鎸搁鍫㈡濮樿泛绀嗛柟娈垮枓閸嬫捁绠涘鑲┾偓鎾煕閿濆啫濡搁柍褜鍓欓崐褰掑极椤曗偓楠?jpg / png / gif / webp / bmp / tif / psd闂?
    // 闂佹椿娼块崝宥囨兜閸洘鏅繛鍡欘€奣 <濠碉紕鍋撳褰掋€佸鍥ㄥ磯妞ゆ牗姘ㄧ敮??ib_meta=1 闂?{"w":4072,"h":2280}闂佹寧绋戦悧鍡涘Φ閹达箑鏋佹俊銈傚亾婵?{}闂?
    // ============================================================
    const META_HEAD_BYTES = 256 * 1024;
    const META_CACHE_MAX = 800;
    const metaCache = new Map();

    function jpegSize(buf) {
        let off = 2;                                    // skip SOI (FFD8)
        while (off + 4 < buf.length) {
            if (buf[off] !== 0xFF) { off++; continue; }
            const m = buf[off + 1];
            if (m === 0xFF) { off++; continue; }        // fill byte
            if (m === 0x01 || m === 0xD8 || (m >= 0xD0 && m <= 0xD7)) { off += 2; continue; }
            if (off + 4 > buf.length) return null;
            const len = buf.readUInt16BE(off + 2);
            const isSOF = m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC;
            if (isSOF) {
                if (off + 9 > buf.length) return null;
                return { h: buf.readUInt16BE(off + 5), w: buf.readUInt16BE(off + 7) };
            }
            if (len < 2) return null;
            off += 2 + len;
        }
        return null;
    }

    function webpSize(buf) {
        if (buf.length < 30) return null;
        if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
        const type = buf.toString('ascii', 12, 16);
        if (type === 'VP8 ') {
            return {
                w: buf.readUInt16LE(26) & 0x3fff,
                h: buf.readUInt16LE(28) & 0x3fff,
            };
        }
        if (type === 'VP8L' && buf.length >= 25) {
            const bits = buf.readUInt32LE(21);
            return {
                w: (bits & 0x3fff) + 1,
                h: ((bits >> 14) & 0x3fff) + 1,
            };
        }
        if (type === 'VP8X' && buf.length >= 30) {
            return {
                w: buf.readUIntLE(24, 3) + 1,
                h: buf.readUIntLE(27, 3) + 1,
            };
        }
        return null;
    }

    function tiffSize(buf) {
        if (buf.length < 8) return null;
        const le = buf.toString('ascii', 0, 2) === 'II';
        const u16 = o => (le ? buf.readUInt16LE(o) : buf.readUInt16BE(o));
        const u32 = o => (le ? buf.readUInt32LE(o) : buf.readUInt32BE(o));
        if (u16(2) !== 42) return null;
        const ifd = u32(4);
        if (ifd + 2 > buf.length) return null;
        const n = u16(ifd);
        let w = 0, h = 0;
        for (let i = 0; i < n; i++) {
            const e = ifd + 2 + i * 12;
            if (e + 12 > buf.length) break;
            const tag = u16(e);
            if (tag !== 256 && tag !== 257) continue;
            const type = u16(e + 2);
            let val = 0;
            if (type === 3) val = u16(e + 8);
            else if (type === 4) val = u32(e + 8);
            else continue;
            if (tag === 256) w = val; else h = val;
        }
        return (w && h) ? { w, h } : null;
    }

    function parseImageSize(ext, buf) {
        try {
            if (!buf || buf.length < 16) return null;
            if (ext === '.jpg' || ext === '.jpeg') return jpegSize(buf);
            if (ext === '.png') return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
            if (ext === '.gif') return { w: buf.readUInt16LE(6), h: buf.readUInt16LE(8) };
            if (ext === '.webp') return webpSize(buf);
            if (ext === '.bmp' && buf.length >= 26) {
                return { w: buf.readInt32LE(18), h: Math.abs(buf.readInt32LE(22)) };
            }
            if (ext === '.tif' || ext === '.tiff') return tiffSize(buf);
            if (ext === '.psd' && buf.length >= 22) {
                return { w: buf.readUInt32BE(18), h: buf.readUInt32BE(14) };
            }
        } catch (e) { }
        return null;
    }

    async function readImageSize(ctx) {
        const src = ctx.state && ctx.state.fileSource;
        if (!src) return null;
        const ext = extOf(ctx.path || '');
        const stats = (ctx.state && ctx.state.fileStats) || null;
        const key = String(src) + '|' + (stats ? (stats.size + '|' + stats.mtimeMs) : '');
        if (metaCache.has(key)) return metaCache.get(key);

        let res = null;
        try {
            const fs = api.require('fs');
            const fh = await fs.promises.open(src, 'r');
            try {
                const size = (stats && stats.size) ? stats.size : (await fh.stat()).size;
                const want = Math.max(16, Math.min(Number(size) || META_HEAD_BYTES, META_HEAD_BYTES));
                const buf = Buffer.alloc(want);
                await fh.read(buf, 0, want, 0);
                res = parseImageSize(ext, buf);
            } finally {
                try { await fh.close(); } catch (e) { }
            }
        } catch (e) {
            res = null;
        }
        if (res && !(res.w > 0 && res.h > 0 && res.w < 200000 && res.h < 200000)) res = null;
        if (metaCache.size >= META_CACHE_MAX) metaCache.clear();
        metaCache.set(key, res);
        return res;
    }

    // ============================================================
    // 闂佺儵鏅涢悺銊ф暜閹绢喗鈷戦悗锝庝簼濞?TIFF / BMP / PSD 闂佸搫鎳庨崐椋庣箔婢跺本鍟哄ù锝囨櫕閺嗐倝鏌ｆ惔锛勭妞ゎ剙顦靛畷鎶藉Ω閿濆倸浜鹃悘鐐跺亹閻熸捇寮堕幘鎰佹Ф闁?
    //
    // HFS 闁诲繐绻愮粔褰掑焵椤掍胶鎳佺紒銊ユ惈椤﹪寮埀顒勩€佸澶婄倞闁绘劕鐏氶悾閬嶆煛?image/tiff闂侀潧妫斿锕巃ge/vnd.adobe.photoshop 缂?
    // 闂佽楠哥换妤呪€栨径鎰棷闁靛ě鍐ㄎ﹀┑鐐差槹濞茬喖鍨惧▎鎴犵焼闁惧繗顫夐悾鍗烆渻閵堝洤浠滈柣搴ｅ厴婵℃挳宕掑☉娆愭緬闂?<img> 闁荤喍璁查崜婵嬫儗閹达箑鐤煫鍥ㄤ緱閺€浠嬫煥濞戞澧涢柛銊︾矒瀹曟劙骞嬮悩宕囨殸 viewer 闂佹椿娼块崝搴♀枔閹达箑鍙?
    // ?convert= 闁哄鍋涢ˇ顖炲吹椤撶喓鐟归柛鈩冪懄閻?JPEG闂佹寧绋戦¨鈧紒杈ㄧ箖閹峰懘宕卞Δ鈧☉褔鎮烽弴姘冲厡婵炲拑绠撻幃浠嬫偄缁懓浜鹃悘鐐靛亾閻庮喖霉閻樼儤纭鹃柛顐磿濡叉劕顫濋妷銏犱壕鐎广儱娲﹂悾閬嶆⒒娴ｅ壊鍎忛柡鍡楊樀閺?
    //   - 闂備焦褰冪粔鐢稿蓟婵犲洤鏋侀悗闈涙啞閸?/ 婵炴垶鎸搁鍡樺垔濞差亝鐓傜€广儱妫欓悡鈧柡澶嬫尭椤︻垶宕?
    //   - 闂佸憡鐟辩粻鎾诲几婵犲洤绀嗛柛鈩冪〒閸ㄦ娊鏌ㄥ☉妯荤FS 闂?Open 闂?<a target="_blank" href="x.tif">闂?
    //   - HFS 闂佺厧顨庢禍婊呮崲娓氣偓閹?location.reload()闂佹寧绋戦悧鍛閵夛缚绻?405 download_starting闂?
    // Chrome / Safari 闁诲繐绻楁ご绋裤€掓繝姘濠电姴鍊搁弬褎淇婇悙顒佺叆闁宦板妽缁嬪鈧絺鏅濈粣?闂?婵炶揪缍€濞夋洟寮妶澶嬪殌闁告侗鍨辩粻娆撴煕閹烘洖鐒介柍褜鍓欓惌浣烘暜閸ф瑙︾€广儱鎳庡鎾斥攽閳╁啰鎳呮繛鍫熷灦缁嬪鈧綆鍘剧粈鍡涙煏閸℃袪闁?
    // 闂備緡鍋呴悷銊╂晬娓氣偓瀹曠兘濡搁敐鍌氫壕閻忕偟鍋撻悗顔济归悩鐑樼【闁活煈鍋嗛幉鐗堟叏閹般劌浜?Accept: text/html) 闂佸搫鎳庨崐褰掑极婵傜鐐婇柣鎰椤忛亶鏌涙繝鍌ゅ剱闁靛牏鏁搁懞閬嶅焺閸愰敮鍋撴担鐑樺暫闁哄稁鍘鹃崹鎶芥煥?
    // 婵＄偑鍊ら崹鎶藉Φ濮橆厽濮滃璺侯儑瀹曡尙鈧灚婢橀惉鐓庘枔?JPEG闂佹寧绋戦張顒€顩奸崼銉︾劶闁绘浜悷婵嬫煛閸繂鏆㈢粭鎴︽煟瑜斿Λ璺ㄧ箔閸涱喗缍撳璺虹墐閸?
    // ============================================================
    function directOpenHtml(path, kind) {
        const sep = path.includes('?') ? '&' : '?';
        const src = esc(path + sep + 'convert=' + kind);
        const dl = esc(path + sep + 'dl');
        const name = esc(baseName(path));
        return '<!doctype html>\n' +
            '<html lang="zh-Hant"><head>\n' +
            '<meta charset="utf-8">\n' +
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n' +
            '<title>' + name + '</title>\n' +
            '<style>\n' +
            'html,body{margin:0;height:100%;background:#111;color:#eaeaea;' +
            'font:14px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif}\n' +
            'body{display:flex;align-items:center;justify-content:center;overflow:hidden}\n' +
            'img{max-width:100%;max-height:100%;object-fit:contain;display:block}\n' +
            '.fail{position:fixed;inset:0;display:none;flex-direction:column;align-items:center;' +
            'justify-content:center;gap:.5em;padding:1em;text-align:center}\n' +
            'body.failed .fail{display:flex}\n' +
            'body.failed img{display:none}\n' +
            'a{color:#6ab0ff}\n' +
            '</style></head><body>\n' +
            '<img id="v" src="' + src + '" alt="' + name + '">\n' +
            '<div class="fail"><div>闂佺粯宸婚崜婵堟兜閸洘顥嬮柟閭﹀灱閻?' + name + '</div>' +
            '<div><a href="' + dl + '">婵炴垶鎸搁鍫㈡濮樿泛鍌ㄩ柣鏂款殠濞兼淇?/a></div></div>\n' +
            '<script>var v=document.getElementById("v");' +
            'v.onerror=function(){document.body.className="failed"};</script>\n' +
            '</body></html>';
    }

    function wantsViewerFor(ext, query, accept) {
        if (!CONVERTIBLE[ext]) return '';
        // 闂佸搫瀚ù鐑藉煕閹达附鍎嶉柛鏇ㄤ簽閻熸捇寮堕幘鎰佹缂?dl闂佹寧绋戦ˇ鎶藉垂韫囨洘灏欓柛銉ｅ妿閻栭亶鎮瑰鍐惧剱闁活亙鍗抽弫?get= / ?convert=闂佹寧绋戦ˇ顔剧博閺夋埈鍤楅悗锝庡亝閺夊綊鎮?
        if (query.dl !== undefined) return '';
        if (query.get !== undefined) return '';
        if (query.convert !== undefined) return '';
        // 闂佸憡鐟禍婵嗭耿娓氣偓婵″浠﹂悙顒傗偓顔济归悩鐑樼【闁活煈鍋嗛幉鐗堟叏閹般劌浜剧€广儱妫楅·鍛存煛閳ь剟寮幘鍓佺崶<img> / fetch / XHR 婵炴垶鎸哥粔闈涖€掗懡銈嗘殰?text/html
        if (!String(accept || '').toLowerCase().includes('text/html')) return '';
        return CONVERTIBLE[ext];
    }

    return {
        middleware: ctx => async () => {
            // 闂佽桨绀侀悺銊╊敊瀹€鍕?try/catch闂佹寧绋掑畝鎼佸焵椤掍胶鎳嗛柨娑楃窔瀹曪綁顢旈崨顔э箓鏌曢崱妤冪劯濞村皷鏅犲畷妤€顓奸崟顓犳啴闁哄鎸搁ˇ顓㈠焵椤掆偓缁夎泛鈻撻幋锕€绀夐柣妯诲絻閻庡鏌涢弮鍌氭灆闁稿繑锕㈤弫?
            // 婵炲濮鹃濠勭礊瀹ュ棛鐟归悗锝庝憾濡棝姊洪钘夌亰缂佹顦遍幊搴ㄦ嚑閸撲焦娈煎┑顔界箰缁蹭粙鎮ラ崼鏇熷剭闁告洦鍓涘畷鍙変繆濡も偓閻楁劙鎮靛☉妯炑囧磼濮樸儰鏉梺杞扮劍閵囨粓鍩€?
            try {
                const path = ctx.path || '';
                const ext = extOf(path);

                // 閻熸粍婢樺畷顒勫磿濮樺彉鐒婇柛婵嗗閸ょ喖鏌＄仦璇插姤妞ゎ厼娼￠弫?ib_meta=1闂佹寧绋戦¨鈧紒鍙樺嵆瀹曪綁顢旈崶鈺傛畷濠碉紕鍋撳Λ鍐偋閻樼粯鏅悘鐐舵缁插灝霉閻欏懐鍒伴悽顖ｅ亰瀵敻顢楅崒娑氭殸婵炴垶鎸搁鍫㈡濮樿泛鏋侀柡澶嬪灥閻濇﹢鏌?
                if (ctx.query && ctx.query.ib_meta !== undefined) {
                    const size = await readImageSize(ctx);
                    if (ctx.body && typeof ctx.body.destroy === 'function') {
                        try { ctx.body.destroy(); } catch (e) { }
                    }
                    try { ctx.state.dontLog = true; } catch (e) { }
                    const json = JSON.stringify(size || {});
                    ctx.status = 200;
                    ctx.type = 'application/json; charset=utf-8';
                    ctx.set('Cache-Control', 'no-store');
                    ctx.set('Content-Length', String(Buffer.byteLength(json)));
                    ctx.body = json;
                    return ctx.stop();
                }

                if (IMG_EXTS.includes(ext)) {
                    ctx.set('X-Image-Viewer', '1');
                }

                let conf = {};
                try { conf = api.getConfig() || {}; } catch (e) { }
                if (conf.directOpenViewer === false) return;

                let accept = '';
                try { accept = ctx.get('accept') || ''; } catch (e) {
                    accept = (ctx.request && ctx.request.headers && ctx.request.headers.accept) || '';
                }

                const kind = wantsViewerFor(ext, ctx.query || {}, accept);
                if (!kind) return;

                // 闁?HFS 閻庤鐡曠亸娆戠矙婢舵劖鈷戦悗锝庝簵閸嬨劑鏌ｉ妸銉ヮ仾闁绘稏鍨归々濂稿醇濠婂棭娲┑鐐电節閻掞箓寮ぐ鎺戠濠㈣埖绋撶粈澶愭⒑椤掆偓閻忔繈宕㈤妶鍜佺€堕柡鍐ｅ亾妞ゃ垹绉瑰畷锝夊Ψ閿旀儳濮跺┑鐐茬墛椤洭寮抽埀?
                if (ctx.body && typeof ctx.body.destroy === 'function') {
                    try { ctx.body.destroy(); } catch (e) { }
                }

                const html = directOpenHtml(path, kind);
                ctx.status = 200;
                ctx.type = 'text/html; charset=utf-8';
                ctx.set('Content-Disposition', 'inline');
                ctx.set('Cache-Control', 'no-store');
                ctx.set('Content-Length', String(Buffer.byteLength(html)));
                ctx.body = html;
                return ctx.stop();
            } catch (e) {
                try { api.log('Image-browser: direct-open viewer failed', e); } catch (e2) { }
            }
        }
    };
};