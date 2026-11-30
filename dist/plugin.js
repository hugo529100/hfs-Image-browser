exports.version = 8.9;
exports.apiRequired = 10.1;
exports.repo = "hugo529100/hfs-Image-browser";
exports.description = "High-efficiency Picasa-style image browser with thumbnail strip, progressive preview, and smart deferred loading.";
exports.depend = [{ "repo": "rejetto/thumbnails", "version": 4 }]
exports.frontend_js = ['main.js', 'fileshow-help-image.js'];
exports.frontend_css = ['style.css'];
exports.changelog = [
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
    // 鈹€鈹€ 绺湒鍝佽唱锛堥€欎笁闋呮渻濂楃敤鍒?rejetto/thumbnails 澶栨帥锛夆攢鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€
    // Image-browser 鐨勬毇鏅傞爯瑕藉湒灏辨槸 thumbnails 鐨??get=thumb锛?
    // 鎵€浠ュ湪閫欒！鐩存帴瑾挎渶鏂逛究銆備互绠＄悊鍝¤韩鍒嗚級鍏ユ獢妗堥爜闈㈡檪锛?
    // 鍓嶇鏈冪敤瀹樻柟 get_plugin / set_plugin API 鎶婇€欒！鐨勫€煎悎浣靛閫?
    // thumbnails 澶栨帥锛堜笉鏈冨嫊鍒板叾浠栨瑒浣嶏級銆?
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

    // 鐎忚鍣ㄧ劇娉曠洿鎺ラ’绀恒€佸繀闋堝厛杞夋獢鐨勬牸寮忋€?
    // 杞夋獢鐢?TIFF-Support / Bmp-support / Psd-support 鐨??convert= 鎻愪緵銆?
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
    // 褰卞儚灏哄鏌ヨ锛氬彧璁€妾旈牠锛屼笉涓叉祦鏁村€嬫獢妗?
    //
    // 鍓嶇鍦ㄣ€屽師鍦栭倓娌掕級鍏ャ€嶆檪灏辨兂瑕?鈸?鈷?鈸咃紙瑙ｆ瀽搴︼紡姣斾緥锛忕櫨钀儚绱狅級銆?
    // 閫欒！鐩存帴璁€妾旈牠锛堟渶澶?256 KB锛夎В鏋愬昂瀵革紝I/O 妤靛皬銆佷篃涓嶅繀鎶婂師鍦?
    // 涓嬭級鍒扮€忚鍣ㄣ€傛敮鎻?jpg / png / gif / webp / bmp / tif / psd銆?
    // 鐢ㄦ硶锛欸ET <妾旀璺緫>?ib_meta=1 鈫?{"w":4072,"h":2280}锛堝け鏁楀洖 {}锛?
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
    // 鐩存帴闁嬪暉 TIFF / BMP / PSD 鏅備笉瑕佽畵鐎忚鍣ㄣ€屼笅杓夈€?
    //
    // HFS 灏嶉€欎簺妾旀鍥炵殑鏄?image/tiff銆乮mage/vnd.adobe.photoshop 绛?
    // 鐎忚鍣ㄧ劇娉曢’绀虹殑椤炲瀷銆傛斁鍦?<img> 瑁℃矑鍟忛锛堟垜鍊戠殑 viewer 鐢ㄧ殑鏄?
    // ?convert= 杞夊嚭渚嗙殑 JPEG锛夛紝浣嗗彧瑕佺櫦鐢熴€屾枃浠跺堡绱氥€嶇殑闁嬪暉锛?
    //   - 閲嶆柊鏁寸悊 / 涓嬫媺閲嶆柊杓夊叆
    //   - 鍙﹂枊鍒嗛爜锛圚FS 鐨?Open 鏄?<a target="_blank" href="x.tif">锛?
    //   - HFS 鑷繁鐨?location.reload()锛堜緥濡?405 download_starting锛?
    // Chrome / Safari 灏辨渻鎶婂師妾斿瓨涓嬩締 鈫?浣跨敤鑰呯湅鍒般€岃帿鍚嶅叾濡欑殑涓嬭級銆嶃€?
    // 閫欒！鍦ㄣ€屾枃浠跺皫瑕姐€?Accept: text/html) 鏅傛敼鍥炰竴鍊嬫サ绨℃瑕栭爜锛?
    // 椤ず杞夋獢寰岀殑 JPEG锛屾案閬犱笉鏈冭Ц鐧间笅杓夈€?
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
            '<div class="fail"><div>鐒℃硶闋愯 ' + name + '</div>' +
            '<div><a href="' + dl + '">涓嬭級鍘熷妾?/a></div></div>\n' +
            '<script>var v=document.getElementById("v");' +
            'v.onerror=function(){document.body.className="failed"};</script>\n' +
            '</body></html>';
    }

    function wantsViewerFor(ext, query, accept) {
        if (!CONVERTIBLE[ext]) return '';
        // 鏄庣⒑鐨勪笅杓夛紙?dl锛夎垏璩囨簮璜嬫眰锛?get= / ?convert=锛変竴寰嬫斁琛?
        if (query.dl !== undefined) return '';
        if (query.get !== undefined) return '';
        if (query.convert !== undefined) return '';
        // 鍙湁銆屾枃浠跺皫瑕姐€嶆墠鏀旓細<img> / fetch / XHR 涓嶆渻甯?text/html
        if (!String(accept || '').toLowerCase().includes('text/html')) return '';
        return CONVERTIBLE[ext];
    }

    return {
        middleware: ctx => async () => {
            // 鏁存鍖?try/catch锛氶€欒！鍙槸銆岄伩鍏嶄笅杓夈€嶇殑鍔犲垎鍔熻兘锛?
            // 浠讳綍渚嬪閮戒笉瑭茶畵姝ｅ父鐨勬獢妗堣珛姹傚け鏁椼€?
            try {
                const path = ctx.path || '';
                const ext = extOf(path);

                // 褰卞儚灏哄鏌ヨ锛?ib_meta=1锛夛細鍙畝妾旈牠锛屽彇浠ｅ師鏈殑涓嬭級鏁村嫉鍦?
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

                // 璁?HFS 宸茬稉闁嬪ソ鐨勬獢妗堜覆娴佹敹鎺夛紝閬垮厤妾旀鍙ユ焺娈樼暀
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