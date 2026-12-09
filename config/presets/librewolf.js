// First line gets discared
/** LIBREWOLF SETTINGS
 *
 * take the time to read and understand, but also to customize the settings to find your own setup.
 * the answers to the most common questions can be found at https://librewolf.net/docs/faq/.
 *
 * WARNING: make sure the first line of this file is empty. this is a known bug.
 */

lockPref("librewolf.cfg.version", "8.6");

/** INDEX
 *
 * The file is organized in categories, and each one has a number of sections:
 *
 *
 * - PRIVACY [ISOLATION, SANITIZING, CACHE AND STORAGE, HISTORY AND SESSION RESTORE, QUERY STRIPPING]
 *
 * - NETWORKING [HTTPS, REFERERS, WEBRTC, PROXY, DNS, DOH, PREFETCHING AND SPECULATIVE CONNECTIONS]
 *
 * - FINGERPRINTING [RFP, WEBGL]
 *
 * - SECURITY [SITE ISOLATION, CERTIFICATES, TLS/SSL, PERMISSIONS, SAFE BROWSING, OTHERS]
 *
 * - REGION [LOCATION, LANGUAGE]
 *
 * - BEHAVIOR [DRM, SEARCH AND URLBAR, DOWNLOADS, AUTOPLAY, POP-UPS AND WINDOWS, MOUSE, MACHINE LEARNING]
 *
 * - EXTENSIONS [USER INSTALLED, EXTENSION FIREWALL]
 *
 * - BUILT-IN FEATURES [UPDATER, SYNC, LOCKWISE, CONTAINERS, DEVTOOLS, SHOPPING, OTHERS]
 *
 * - UI [BRANDING, HANDLERS, FIRST LAUNCH, NEW TAB PAGE, ABOUT, ASROUTER, RECOMMENDED, OTHERS]
 *
 * - TELEMETRY
 *
 * - WINDOWS [UPDATES, OTHERS]
 *
 * - MACOS
 *
 * - LIBREWOLF []
 *
 */

/** ------------------------------
 * [CATEGORY] PRIVACY
 * ------------------------------- */

/** [SECTION] ISOLATION
 * default to strict mode, which includes:
 * 1. dFPI for both normal and private windows
 * 2. strict blocking lists for trackers
 * 3. shims to avoid breakage caused by blocking lists
 * 4. stricter policies for xorigin referrers
 * 5. dFPI specific cookie cleaning mechanism
 * 6. query stripping
 *
 * the desired category must be set with pref() otherwise it won't stick.
 * the UI that allows to change mode manually is hidden.
 */
pref("browser.contentblocking.category", "strict");
defaultPref("privacy.trackingprotection.allow_list.baseline.enabled", true);
defaultPref("privacy.trackingprotection.allow_list.convenience.enabled", false);
lockPref("privacy.trackingprotection.allow_list.hasMigratedCategoryPrefs", true); // https://codeberg.org/librewolf/settings/pulls/139#issuecomment-19660777

defaultPref("network.cookie.cookieBehavior.optInPartitioning", true);
defaultPref("network.cookie.cookieBehavior.optInPartitioning.pbmode", true);

/** [SECTION] SANITIZING
 * all the cleaning prefs true by default except for siteSettings which is what
 * we want. users should set manual exceptions in the UI if there are cookies
 * they want to keep.
 */
// Sanitize on Shutdown, see: https://support.mozilla.org/en-US/questions/1275887
defaultPref("privacy.sanitize.sanitizeOnShutdown", true);
defaultPref("privacy.sanitize.timeSpan", 0);
defaultPref("privacy.clearOnShutdown_v2.historyFormDataAndDownloads", false);
defaultPref("privacy.clearOnShutdown_v2.browsingHistoryAndDownloads", false);
// The sanitation settings have actually changed..
defaultPref("privacy.sanitize.clearOnShutdown.hasMigratedToNewPrefs3", true);

/** [SECTION] CACHE AND STORAGE */
defaultPref("browser.cache.disk.enable", false); // disable disk cache
/** prevent media cache from being written to disk in pb, but increase max cache size to avoid playback issues */
defaultPref("browser.privatebrowsing.forceMediaMemoryCache", true);
defaultPref("media.memory_cache_max_size", 65536);
defaultPref("browser.shell.shortcutFavicons", false); // disable favicons in profile folder
defaultPref("browser.helperApps.deleteTempFileOnExit", true); // delete temporary files opened with external apps

/** [SECTION] HISTORY AND SESSION RESTORE
 * since we hide the UI for modes other than custom we want to reset it for
 * everyone. same thing for always on PB mode.
 */
pref("privacy.history.custom", true);
pref("browser.privatebrowsing.autostart", false);
defaultPref("browser.formfill.enable", false); // disable form history
defaultPref("browser.sessionstore.privacy_level", 2); // prevent websites from storing session data like cookies and forms

/** [SECTION] QUERY STRIPPING
 * currently we set the same query stripping and allow list that brave uses:
 * https://github.com/brave/adblock-lists/blob/master/brave-lists/query-filter.json
 * https://github.com/brave/brave-core/blob/3dcdad4c8a5cf62f83ca4f893fc7f0c4d3d086bc/components/query_filter/browser/utils.cc#L182
 */
defaultPref(
  "privacy.query_stripping.strip_list",
  "__hsfp __hssc __hstc __s _bhlid _branch_match_id _branch_referrer _gl _hsenc _openstat at_recipient_id at_recipient_list bbeml bsft_clkid bsft_uid dclid et_rid fb_action_ids fb_comment_id gbraid fbclid gclid guce_referrer guce_referrer_sig hsCtaTracking irclickid mc_eid ml_subscriber ml_subscriber_hash msclkid mtm_cid oft_c oft_ck oft_d oft_id oft_ids oft_k oft_lk oft_sk oly_anon_id oly_enc_id pk_cid rb_clickid s_cid sc_customer sc_eh sc_uid sfmc_activityid sfmc_id sms_click sms_source sms_uph srsltid ss_email_id syclid ttclid twclid unicorn_click_id vero_conv vero_id vgo_ee wbraid wickedid yclid ymclid ysclid"
);
defaultPref("privacy.query_stripping.allow_list", "urldefense.com");

/** [SECTION] LOGGING
 * these prefs are off by default in the official Mozilla builds,
 * so it only makes sense that we also disable them.
 * See https://gitlab.com/librewolf-community/settings/-/issues/240
 */
pref("browser.dom.window.dump.enabled", false);
pref("devtools.console.stdout.chrome", false);

/** ------------------------------
 * [CATEGORY] NETWORKING
 * ------------------------------- */

/** [SECTION] HTTPS */
defaultPref("network.auth.subresource-http-auth-allow", 1); // block HTTP authentication credential dialogs
defaultPref("network.http.prompt-temp-redirect", true); // // Enable prompts for unsafe HTTP redirects
defaultPref("dom.security.https_only_mode.upgrade_local", true);

/** [SECTION] REFERERS
 * to enhance privacy but keep a certain level of usability we trim cross-origin
 * referers to only send scheme, host and port, instead of completely avoid sending them.
 * as a general rule, the behavior of referes which are not cross-origin should not
 * be changed.
 */
defaultPref("network.http.referer.XOriginTrimmingPolicy", 2);

/** [SECTION] WEBRTC
 * there is no point in disabling webrtc as mDNS protects the private IP on linux, osx and win10+.
 * the private IP address is only used in trusted environments, eg. allowed camera and mic access.
 */
defaultPref("media.peerconnection.ice.default_address_only", false); // use a single interface for ICE candidates, the vpn one when a vpn is used

/** [SECTION] PROXY */
defaultPref("network.gio.supported-protocols", ""); // disable gio as it could bypass proxy
defaultPref("network.file.disable_unc_paths", true); // hidden, disable using uniform naming convention to prevent proxy bypass
defaultPref("network.proxy.socks_remote_dns", true); // forces dns query through the proxy when using one
defaultPref("media.peerconnection.ice.proxy_only_if_behind_proxy", true); // force webrtc inside proxy when one is used

// Allow the share menu when MOZ_PROXY_BYPASS_PROTECTION is set
defaultPref("browser.menu.share_url.allow", true);

/** [SECTION] DNS */
defaultPref("network.dns.disablePrefetch", true); // disable dns prefetching
defaultPref("network.dns.disablePrefetchFromHTTPS", true); // disable dns prefetching HTTPS

/** [SECTION] DOH */

// The current DoH providers are:
//  ->  LibreDNS, Quad9, Wikimedia, dns4all.
// For more providers: https://github.com/curl/curl/wiki/DNS-over-HTTPS

defaultPref(
  "doh-rollout.provider-list",
  `[
  {
    "UIName": "Quad9 (No Filtering)",
    "uri": "https://dns10.quad9.net/dns-query"
  },
  {
    "UIName": "Quad9 (Malware blocking)",
    "uri": "https://dns.quad9.net/dns-query"
  },
  {
    "UIName": "LibreDNS (No Filtering)",
    "uri": "https://doh.libredns.gr/dns-query"
  },
  {
    "UIName": "LibreDNS (Adblocking)",
    "uri": "https://doh.libredns.gr/noads"
  },
  {
    "UIName": "Wikimedia DNS (No Filtering)",
    "uri": "https://wikimedia-dns.org/dns-query"
  },
  {
    "UIName": "DNS4All (No Filtering)",
    "uri": "https://doh.dns4all.eu/dns-query"
  }
]`
);

/** librewolf does use DoH:
 *
 * the possible modes are:
 * 0 = default
 * 1 = browser picks faster
 * 2 = DoH with system dns fallback
 * 3 = DoH without fallback
 * 5 = DoH is off, default currently
 */

defaultPref("network.trr.mode", 5); // DoH is turned off.
defaultPref("network.trr.uri", "https://dns10.quad9.net/dns-query"); // Current 'reasonable default' proposal: NON-malware-blocking quad9 endpoint.
defaultPref("doh-rollout.enabled", false); // Disable DoH rollout
defaultPref("network.trr.useGET", false);

// Additions by Acideburn in https://codeberg.org/librewolf/issues/issues/1975
defaultPref(
  "network.trr.default_provider_uri",
  "https://doh.dns4all.eu/dns-query"
); // Define a fallback DoH server

/** [SECTION] PREFETCHING AND SPECULATIVE CONNECTIONS
 * disable prefecthing for different things such as links, bookmarks and predictions.
 */
pref("network.prefetch-next", false);
pref("network.http.speculative-parallel-limit", 0);
pref("network.early-hints.preconnect.max_connections", 0);
defaultPref("browser.places.speculativeConnect.enabled", false);
// disable speculative connections and domain guessing from the urlbar
defaultPref("browser.urlbar.speculativeConnect.enabled", false);

/** [SECTION] Local Network Access */
defaultPref("network.lna.websocket.enabled", true); // When true, WebSocket connections follow normal LNA rules.
// Various OAuth implementations fail when they receive the empty connection https://librewolf.dev/librewolf/issues/issues/3155#issuecomment-20233
//defaultPref("network.lna.allow_top_level_navigation", false); // When this pref is true, top-level document navigation to local network addresses will bypass LNA permission checks.
defaultPref("network.lna.local-network-to-localhost.skip-checks", false); // When this pref is true, skip LNA checks for requests from private network to localhost (private -> local IP address space transitions).

/** [SECTION] OTHER */
defaultPref("security.csp.reporting.enabled", false); // https://codeberg.org/librewolf/issues/issues/2688
defaultPref("network.dns.preferIPv6", true); // Fix IPv6 when using DoH https://codeberg.org/divested/brace/pulls/5
defaultPref("general.useragent.compatMode.firefox", true); // Always use the Firefox UA

/** ------------------------------
 * [CATEGORY] FINGERPRINTING
 * ------------------------------- */

/** [SECTION] RFP
 * librewolf should stick to RFP for fingerprinting. we should not set prefs that interfere with it
 * and disabling API for no good reason will be counter productive, so it should also be avoided.
 */
defaultPref("privacy.resistFingerprinting", true);
// rfp related settings
defaultPref("privacy.resistFingerprinting.block_mozAddonManager", true); // prevents rfp from breaking AMO
/** increase the size of new RFP windows for better usability, while still using a rounded value.
 * if the screen resolution is lower it will stretch to the biggest possible rounded value.
 * also, expose hidden letterboxing pref but do not enable it for now.
 */
defaultPref("privacy.window.maxInnerWidth", 1600);
defaultPref("privacy.window.maxInnerHeight", 900);
defaultPref("privacy.resistFingerprinting.letterboxing", false);
// this ensures there is no rounding error when computing the window size, see #1569.
defaultPref("browser.toolbars.bookmarks.visibility", "always");
// Enable GPC ( see issue: https://codeberg.org/librewolf/issues/issues/1840 )
defaultPref("privacy.globalprivacycontrol.enabled", true);
defaultPref("privacy.globalprivacycontrol.pbmode.enabled", true);

/** [SECTION] WEBGL */
pref("webgl.disabled", false);
defaultPref("dom.webgpu.enabled", false);
defaultPref("pdfjs.enableWebGPU", false);

/** [SECTION] OTHER */
defaultPref("beacon.enabled", false); // https://bugzilla.mozilla.org/show_bug.cgi?id=1961408

/** ------------------------------
 * [CATEGORY] SECURITY
 * ------------------------------- */

/** [SECTION] CERTIFICATES */
defaultPref("security.cert_pinning.enforcement_level", 2); // enable strict public key pinning, might cause issues with AVs
/** enable safe negotiation and show warning when it is not supported. might cause breakage
 * if the the server does not support RFC 5746, in tha case SSL_ERROR_UNSAFE_NEGOTIATION
 * will be shown.
 */
defaultPref("security.ssl.require_safe_negotiation", true);
defaultPref("security.ssl.treat_unsafe_negotiation_as_broken", true);
/** Use CRLite whenever possible
 *    0: Disable CRLite entirely.
 *    1: Consult CRLite but only collect telemetry.
 * -> 2: Consult CRLite and enforce both "Revoked" and "Not Revoked" results.
 *    3: Consult CRLite and enforce "Not Revoked" results, but defer to OCSP for "Revoked".
 */
defaultPref("security.pki.crlite_mode", 2);
defaultPref("security.remote_settings.crlite_filters.enabled", true);

// Disable OCSP
defaultPref("security.OCSP.enabled", 0);
defaultPref("security.OCSP.require", false);

// Disable third-party/OS-level root certificates
defaultPref("security.certerrors.mitm.auto_enable_enterprise_roots", false);
defaultPref("security.enterprise_roots.enabled", false);

// Disable processing of Qualified Website Authentication Certificates (QWACs)
// https://codeberg.org/celenity/Phoenix/src/commit/62458a666f8a40a764f185236e45fc4c3c667e78/phoenix-unified.cfg#L1703
defaultPref("security.qwacs.enabled", false);

defaultPref("dom.security.https_only_mode_error_page_user_suggestions", true); // Show suggestions when an HTTPS page can not be found

/** [SECTION] TLS/SSL */
pref("security.tls.enable_0rtt_data", false); // disable 0 RTT to improve tls 1.3 security
pref("network.http.http3.enable_0rtt", false);
pref("security.tls.version.enable-deprecated", false); // make TLS downgrades session only by enforcing it with pref(), default
defaultPref("browser.xul.error_pages.expert_bad_cert", true); // show relevant and advanced issues on warnings and error screens
defaultPref("security.tls.enable_mlkem1024", true); // Enable CNSA 2.0 ML-KEM-1024 key agreement https://bugzilla.mozilla.org/show_bug.cgi?id=2052296
defaultPref("security.tls.enable_mldsa", true); // https://bugzilla.mozilla.org/show_bug.cgi?id=2066588

defaultPref("security.insecure_field_warning.ignore_local_ip_address", false); // Do not ignore local addresses

defaultPref("security.ssl3.ecdhe_ecdsa_aes_256_sha", false);

/** [SECTION] PERMISSIONS */
pref("permissions.manager.defaultsUrl", ""); // revoke special permissions for some mozilla domains

defaultPref("dom.webserial.enabled", false); // Disable webserial by default https://codeberg.org/librewolf/issues/issues/3079#issuecomment-19112930
defaultPref("dom.webserial.gated", true); // Have webserial be addon-gated 

/** [SECTION] SAFE BROWSING
 * disable safe browsing, including the fetch of updates. reverting the 7 prefs below
 * allows to perform local checks and to fetch updated lists from google.
 */
defaultPref("browser.safebrowsing.malware.enabled", false);
defaultPref("browser.safebrowsing.phishing.enabled", false);
defaultPref("browser.safebrowsing.blockedURIs.enabled", false);
defaultPref("browser.safebrowsing.provider.google4.gethashURL", "");
defaultPref("browser.safebrowsing.provider.google4.updateURL", "");
defaultPref("browser.safebrowsing.provider.google.gethashURL", "");
defaultPref("browser.safebrowsing.provider.google.updateURL", "");
/** disable safe browsing checks on downloads, both local and remote. the resetting prefs
 * control remote checks, while the first one is for local checks only.
 */
defaultPref("browser.safebrowsing.downloads.enabled", false);
pref("browser.safebrowsing.downloads.remote.enabled", false);
pref("browser.safebrowsing.downloads.remote.block_potentially_unwanted", false);
pref("browser.safebrowsing.downloads.remote.block_uncommon", false);
// empty for defense in depth
pref("browser.safebrowsing.downloads.remote.url", "");
pref("browser.safebrowsing.provider.google4.dataSharingURL", "");

/** [SECTION] OTHERS */
defaultPref("network.IDN_show_punycode", true); // use punycode in idn to prevent spoofing
defaultPref("pdfjs.enableScripting", false); // disable js scripting in the built-in pdf reader
defaultPref("browser.cache.disk.encryption.enabled", true); // Encrypt disk cache
defaultPref("network.ssl_tokens_cache_persistence", false); // Do not persist SSL tokens

/** ------------------------------
 * [CATEGORY] REGION
 * ------------------------------- */

/** [SECTION] LOCATION
 * replace google with beacondb as the default geolocation provide and prevent use of OS location services
 */
defaultPref(
  "geo.provider.network.url",
  "https://api.beacondb.net/v1/geolocate"
);
defaultPref("geo.provider.ms-windows-location", false); // [WINDOWS]
defaultPref("geo.provider.use_corelocation", false); // [MAC]
defaultPref("geo.provider.use_geoclue", false); // [LINUX]

/** [SECTION] LANGUAGE
 * show language as en-US for all users, regardless of their OS language and browser language.
 * both prefs must use pref() and not defaultPref to work.
 */
//pref("privacy.spoof_english", 2);
//pref("intl.accept_languages", "en-US, en");

// disable region specific updates from mozilla
pref("browser.region.network.url", "");
pref("browser.region.update.enabled", false);

// Enable support for locale switching
/// (Our builds are multi-locale...)
/// (For reference, Mozilla also enables this explicitly for some of their multi-locale builds, ex:
/// https://searchfox.org/firefox-main/rev/a7628a66/browser/installer/windows/msix/distribution/distribution.ini#12)
defaultPref("intl.multilingual.enabled", true);

// Ensure we never try to download language packs
/// (Our builds are multi-locale, so we do not need/support them)
defaultPref("app.update.langpack.enabled", false);
defaultPref("extensions.getAddons.langpacks.url", "");
defaultPref("intl.multilingual.downloadEnabled", false);

// Use the system locale by default (instead of just using the default build locale)
/// https://searchfox.org/firefox-main/rev/a7628a66/intl/docs/locale.rst#333
/// https://searchfox.org/firefox-main/rev/a7628a66/intl/locale/LocaleService.cpp#87
/// (For reference, this is also set by Mozilla for their multi-locale builds, ex. GeckoView:
/// https://searchfox.org/firefox-main/rev/a7628a66/mobile/android/app/geckoview-prefs.js#256)
defaultPref("intl.locale.requested", "");

/** ------------------------------
 * [CATEGORY] BEHAVIOR
 * ------------------------------- */

/** [SECTION] DRM */
defaultPref("media.gmp-manager.updateEnabled", false);
defaultPref("media.gmp-provider.enabled", true);
defaultPref("media.gmp-manager.allowLocalSources", false);

// Disable fetching Widevine from Chromium servers
defaultPref("media.gmp-widevinecdm.allow-chromium-update", false);
defaultPref("media.gmp-widevinecdm.force-chromium-update", false);
defaultPref("media.gmp-widevinecdm.force-chromium-beta", false);

// h264
defaultPref("media.gmp-gmpopenh264.enabled", false);
defaultPref("media.webrtc.hw.h264.enabled", true);

// Widevine
defaultPref("media.eme.enabled", false);
defaultPref("media.gmp-widevinecdm.enabled", false);
defaultPref("media.eme.require-app-approval", true); // Require permission for playback of DRM content
defaultPref("librewolf.eme.gmp-clearkey.enabled", false); // Whether the Clear Key CDM is enabled (depends on media.eme.enabled)
defaultPref("librewolf.eme.warning.infoURL", "https://librewolf.net/docs/faq/#how-do-i-allow-playback-of-drm-controlled-content-when-should-i-allow-it");
defaultPref("permissions.default.media-key-system-access", 0); // Default permission for EME - 0: Always ask, 1: Allow, 2: Block

/** [SECTION] SEARCH AND URLBAR
 * disable search suggestion and do not update opensearch engines.
 */
lockPref("browser.search.configV3.featureGate", false);

defaultPref("browser.urlbar.suggest.searches", false);
defaultPref("browser.search.suggest.enabled", false);
defaultPref("browser.search.update", false);
defaultPref("browser.search.separatePrivateDefault.enabled", true);
defaultPref("browser.search.separatePrivateDefault.featureGate", true);
defaultPref("browser.search.serpEventTelemetryCategorization.enabled", false);

defaultPref("browser.urlbar.addons.featureGate", false);
defaultPref("browser.urlbar.mdn.featureGate", false);
defaultPref("browser.urlbar.trending.featureGate", false);
defaultPref("browser.urlbar.weather.featureGate", false);
defaultPref("browser.urlbar.importantDates.featureGate", false);
defaultPref("browser.urlbar.market.featureGate", false);
defaultPref("browser.urlbar.yelp.featureGate", false);
defaultPref("browser.urlbar.yelpRealtime.featureGate", false);

// these are from Arkenfox, I decided to put them here.
defaultPref("browser.download.start_downloads_in_tmp_dir", true); // Arkenfox user.js v118

/** the pref disables the whole feature and hide it from the ui
 * (as noted in https://bugzilla.mozilla.org/show_bug.cgi?id=1755057).
 * this also includes the best match feature, as it is part of firefox suggest.
 */
pref("browser.urlbar.quicksuggest.enabled", false);

// Support but disable by default and show full settings UI
defaultPref("browser.urlbar.quicksuggest.online.available", true);
defaultPref("browser.urlbar.quicksuggest.online.enabled", false);
defaultPref("browser.urlbar.suggest.quicksuggest.nonsponsored", false);
defaultPref("browser.urlbar.suggest.quicksuggest.sponsored", false);
defaultPref("browser.urlbar.suggest.quicksuggest.all", false);
defaultPref("browser.urlbar.quicksuggest.mlEnabled", false);
defaultPref("browser.urlbar.quicksuggest.settingsUi", 0); // https://searchfox.org/firefox-main/rev/0304f5a3e392699f440f0e15f9ea0bc2790309c6/browser/components/urlbar/QuickSuggest.sys.mjs#18-27

defaultPref("browser.urlbar.suggest.addons", false);
defaultPref("browser.urlbar.suggest.amp", false);
defaultPref("browser.urlbar.suggest.importantDates", false);
defaultPref("browser.urlbar.suggest.weather", false);
defaultPref("browser.urlbar.suggest.wikipedia", false);
defaultPref("browser.urlbar.suggest.trending", false);
defaultPref("browser.urlbar.suggest.mdn", false);
defaultPref("browser.urlbar.suggest.yelp", false);
defaultPref("browser.urlbar.yelp.mlEnabled", false);
defaultPref("browser.urlbar.sponsoredTopSites", false);
defaultPref("browser.urlbar.suggest.realtimeOptIn", false);
defaultPref("browser.urlbar.suggest.sports", false);

defaultPref("browser.urlbar.temporal.featureGate", true);
defaultPref("browser.urlbar.suggest.temporal", false);
defaultPref("browser.urlbar.suggest.temporal.seasonal", false);

// Enables local shortcuts
defaultPref("browser.urlbar.suggest.topsites", true);

/** [SECTION] DOWNLOADS
 * user interaction should always be required for downloads, as a way to enhance security by asking
 * the user to specific a certain save location.
 */
defaultPref("browser.download.useDownloadDir", false);
defaultPref("browser.download.autohideButton", false); // do not hide download button automatically
defaultPref("browser.download.manager.addToRecentDocs", false); // do not add downloads to recents
defaultPref("browser.download.alwaysOpenPanel", false); // do not expand toolbar menu for every download, we already have enough interaction

/** [SECTION] AUTOPLAY
 * block autoplay unless element is right-clicked. this means background videos, videos in a different tab,
 * or media opened while other media is played will not start automatically.
 * thumbnails will not autoplay unless hovered. exceptions can be set from the UI.
 */
defaultPref("media.autoplay.default", 5);

/** [SECTION] POP-UPS AND WINDOWS
 * prevent scripts from resizing existing windows and opening new ones, by forcing them into
 * new tabs that can't be resized as well.
 */
defaultPref("dom.disable_window_move_resize", true);
defaultPref("browser.link.open_newwindow", 3);
defaultPref("browser.link.open_newwindow.restriction", 0);

/** [SECTION] MOUSE */
defaultPref("browser.tabs.searchclipboardfor.middleclick", false); // prevent mouse middle click on new tab button to trigger searches or page loads

/** [SECTION] MACHINE LEARNING **/
// See ticket: #1919 - LibreWolf should delete all AI code - https://codeberg.org/librewolf/issues/issues/1919
defaultPref("browser.ml.enable", false);
// some leftover menu still appears otherwise:
defaultPref("browser.ml.chat.menu", false);
defaultPref("browser.ml.linkPreview.supportedLocales", "null");
defaultPref("extensions.ui.mlmodel.hidden", true);
// disable smart tab groups
defaultPref("browser.tabs.groups.smart.enabled", false);
// Do not preload models
defaultPref("browser.smartwindow.autoTabGrouping.preloadModels", false);
// Disable the blocklist
defaultPref("browser.ml.linkPreview.blockListEnabled", false);
// Hide top sites
defaultPref("browser.smartwindow.hideTopSites", true);
// Disable smart form fill
defaultPref("browser.smartwindow.smartformfill.enabled", false);
// Disable Exa snippets
defaultPref("browser.smartwindow.searchTheWebFast", false);
defaultPref("browser.smartwindow.searchTheWebAnswers", false);
// Disable about:smartpage
defaultPref("browser.smartwindow.aitab.enabled", false);
// Disable location use
defaultPref("browser.smartwindow.location.enabled", false);
// Disable ML for autofill detection
defaultPref("extensions.formautofill.useml", false);
// Disable ML speech recognition
defaultPref("browser.ai.control.speechRecognition", "blocked");
defaultPref("media.webspeech.recognition.enable", false);
// Disable ML widget generation
defaultPref("browser.widgets.generated.enabled", false);

// Removes the AI pane
lockPref("browser.preferences.aiControls", false);

// Disable all features by default
lockPref("browser.ai.control.default", "blocked");

/** [SECTION] DLP
 * https://support.mozilla.org/en-US/kb/data-loss-prevention
 */
lockPref("browser.contentanalysis.enabled", false);
lockPref("browser.contentanalysis.interception_point.clipboard.enabled", false);
lockPref("browser.contentanalysis.interception_point.clipboard_copy.enabled", false);
lockPref("browser.contentanalysis.interception_point.download.enabled", false);
lockPref("browser.contentanalysis.interception_point.drag_and_drop.enabled", false);
lockPref("browser.contentanalysis.interception_point.file_upload.enabled", false);
lockPref("browser.contentanalysis.interception_point.print.enabled", false);

/** ------------------------------
 * [CATEGORY] EXTENSIONS
 * ------------------------------- */

/** [SECTION] USER INSTALLED
 * extensions are allowed to operate on restricted domains, while their scope
 * is set to profile+applications (https://mike.kaply.com/2012/02/21/understanding-add-on-scopes/).
 * an installation prompt should always be displayed.
 */
defaultPref("extensions.webextensions.restrictedDomains", "");
defaultPref("extensions.enabledScopes", 5); // hidden
defaultPref("extensions.postDownloadThirdPartyPrompt", false);

/** [SECTION] EXTENSION FIREWALL
 * the firewall can be enabled with the below prefs, but it is not a sane default:
 * defaultPref("extensions.webextensions.base-content-security-policy", "default-src 'none'; script-src 'none'; object-src 'none';");
 * defaultPref("extensions.webextensions.base-content-security-policy.v3", "default-src 'none'; script-src 'none'; object-src 'none';");
 */

defaultPref("privacy.antitracking.isolateContentScriptResources", true);

defaultPref("devtools.aboutdebugging.showHiddenAddons", true); // Disabled for non MOZILLA_OFFICIAL builds

/** ------------------------------
 * [CATEGORY] BUILT-IN FEATURES
 * ------------------------------- */

/** [SECTION] UPDATER **/
defaultPref("app.update.interval", 14400);
defaultPref("app.update.promptWaitTime", 0);

defaultPref("app.update.url.manual", "https://librewolf.net/installation/");
defaultPref("app.update.url.details", "https://librewolf.dev/librewolf/bsys6/releases");
defaultPref("app.releaseNotesURL", "https://librewolf.dev/librewolf/bsys6/releases/tag/%VERSION_DISPLAY%");
defaultPref("app.releaseNotesURL.aboutDialog", "https://librewolf.dev/librewolf/bsys6/releases/tag/%VERSION_DISPLAY%");
defaultPref("app.releaseNotesURL.prompt", "https://librewolf.dev/librewolf/bsys6/releases/tag/%VERSION_DISPLAY%");

defaultPref("app.update.checkInstallTime.days", 7);
defaultPref("app.update.badgeWaitTime", 0);

defaultPref("app.update.disabledForTesting", false);
/** [SECTION] SYNC
 * this functionality is disabled by default but it can be activated in one click.
 * this pref fully controls the feature, including its ui.
 */
defaultPref("identity.fxaccounts.enabled", false);

/** [SECTION] LOCKWISE
 * disable the default password manager built into the browser, including its autofill
 * capabilities.
 */
defaultPref("signon.rememberSignons", false);
defaultPref("signon.autofillForms", false);
defaultPref("extensions.formautofill.addresses.enabled", false);
defaultPref("extensions.formautofill.creditCards.enabled", false);
defaultPref("extensions.formautofill.creditCards.cvv.supported", "on"); // Rollout pref
defaultPref("extensions.formautofill.creditCards.cvv.enabled", false); // User pref
defaultPref("extensions.formautofill.passports.enabled", false);

// Disable Firefox Relay by default
defaultPref("signon.firefoxRelay.feature", "disabled");

// Disabling breaks saving of passwords in some cases
// The "scanning" of the page only runs when "signon.rememberSignons" is set to "true"
// https://codeberg.org/librewolf/issues/issues/3063#issuecomment-20783558
defaultPref("signon.formlessCapture.enabled", true);

// https://bugzilla.mozilla.org/show_bug.cgi?id=2063599
defaultPref("extensions.formautofill.useml", false);

// https://bugzilla.mozilla.org/show_bug.cgi?id=2065145
defaultPref("extensions.formautofill.addresses.supported", "detect");

/** [SECTION] CONTAINERS
 * enable containers and show the settings to control them in the stock ui
 */
defaultPref("privacy.userContext.enabled", true);
defaultPref("privacy.userContext.ui.enabled", true);

// Allow associating sites with a container
defaultPref("privacy.containers.switchDuringNavigation.enabled", true);

/** [SECTION] DEVTOOLS
 * disable remote debugging.
 */
pref("devtools.debugger.remote-enabled", false); // default, but subject to branding so keep it
defaultPref("devtools.selfxss.count", 0); // required for devtools console to work

defaultPref("browser.shareqrcode.embed_logo", false); // Don't embed logo in QR codes

/** ------------------------------
 * [CATEGORY] UI
 * ------------------------------- */

/** [SECTION] BRANDING
 * set librewolf support and releases urls in the UI, so that users land in the proper places.
 */
defaultPref("app.support.baseURL", "https://support.librewolf.net/1/firefox/%VERSION%/%OS%/%LOCALE%/");

/** [SECTION] FIRST LAUNCH
 * disable what's new, ui tour, and privacy notice/terms of use on first start and updates. the browser
 * should also not stress user about being the default one.
 */
defaultPref("browser.startup.homepage_override.mstone", "ignore");
lockPref("browser.uitour.enabled", false);
lockPref("browser.uitour.url", "");
lockPref("datareporting.policy.dataSubmissionPolicyAcceptedVersion", 999);
lockPref("datareporting.policy.dataSubmissionPolicyBypassNotification", true);
lockPref(
  "datareporting.policy.dataSubmissionPolicyNotifiedTime",
  "32503679999000"
);
lockPref("startup.homepage_override_nimbus_disable_wnp", true);
defaultPref("startup.homepage_welcome_url", "about:blank");
defaultPref("startup.homepage_welcome_url.additional", "");
lockPref("termsofuse.bypassNotification", true);

/** [SECTION] NEW TAB PAGE
 * we want NTP to display nothing but the search bar without anything distracting.
 * the three prefs below are just for minimalism and they should be easy to revert for users.
 */
defaultPref(
  "browser.newtabpage.activity-stream.section.highlights.includeDownloads",
  false
);
defaultPref(
  "browser.newtabpage.activity-stream.section.highlights.includeVisited",
  false
);

defaultPref("browser.newtabpage.activity-stream.system.showSponsored", false);
defaultPref("browser.newtabpage.activity-stream.showSponsored", false);
defaultPref("browser.newtabpage.activity-stream.showSponsoredCheckboxes", false);
defaultPref("browser.newtabpage.activity-stream.showSponsoredTopSites", false);

// disable telemetry in Firefox Home
lockPref("browser.newtabpage.activity-stream.feeds.telemetry", false);
lockPref("browser.newtabpage.activity-stream.telemetry", false);
lockPref("browser.newtabpage.activity-stream.default.sites", "");
// disable weather info fetching (ticket #2048)
defaultPref("browser.newtabpage.activity-stream.feeds.weatherfeed", false);

// Disable widgets by default and make all opt in when enabled
// https://searchfox.org/firefox-main/rev/6d751cf5d0af4b7fcc1b232b6c2ba0551afabe1d/browser/extensions/newtab/lib/ActivityStream.sys.mjs#1267-1764
// There are generally two ways a widget can be enabled/disabled.
// The first/main toggle is widgets.system*, which disables the feature
// and has no user facing UI. This is what Mozilla uses for nimbus rollouts.
// We only set the user component, to allow using the UI to enable/disable the widgets.

defaultPref("browser.newtabpage.activity-stream.widgets.system.enabled", true); // Main system toggle
defaultPref("browser.newtabpage.activity-stream.widgets.enabled", false); // Main user toggle
defaultPref("browser.newtabpage.activity-stream.widgets.feedback.enabled", false); // Disable feedback
defaultPref("browser.newtabpage.activity-stream.widgets.hideAllToast.enabled", true); // Hide toast when all widgets are disabled
defaultPref("browser.newtabpage.activity-stream.widgets.marketGate.enabled", false); // Do not restrict widgets in specific regions

// Allow the widgets to be available
defaultPref("browser.newtabpage.activity-stream.widgets.system.clocks.enabled", true);
defaultPref("browser.newtabpage.activity-stream.widgets.system.crossword.enabled", true);
defaultPref("browser.newtabpage.activity-stream.widgets.system.focusTimer.enabled", true);
defaultPref("browser.newtabpage.activity-stream.widgets.system.horoscopes.enabled", true);
defaultPref("browser.newtabpage.activity-stream.widgets.system.lists.enabled", true);
defaultPref("browser.newtabpage.activity-stream.widgets.system.pictureOfTheDay.enabled", true);
defaultPref("browser.newtabpage.activity-stream.widgets.system.privacy.enabled", true);
defaultPref("browser.newtabpage.activity-stream.widgets.system.recentSearches.enabled", true);
defaultPref("browser.newtabpage.activity-stream.widgets.system.solitaire.enabled", true);
defaultPref("browser.newtabpage.activity-stream.widgets.system.stocks.enabled", true);
defaultPref("browser.newtabpage.activity-stream.widgets.system.travel.enabled", true);
defaultPref("browser.newtabpage.activity-stream.widgets.system.weather.enabled", true);
defaultPref("browser.newtabpage.activity-stream.widgets.system.weatherForecast.enabled", true);
defaultPref("browser.newtabpage.activity-stream.widgets.system.wrexhamAFC.enabled", false);

// Set the individual widgets to be disabled by default
defaultPref("browser.newtabpage.activity-stream.widgets.clocks.enabled", false);
defaultPref("browser.newtabpage.activity-stream.widgets.crossword.enabled", false);
defaultPref("browser.newtabpage.activity-stream.widgets.focusTimer.enabled", false);
defaultPref("browser.newtabpage.activity-stream.widgets.horoscopes.enabled", false);
defaultPref("browser.newtabpage.activity-stream.widgets.lists.enabled", false);
defaultPref("browser.newtabpage.activity-stream.widgets.pictureOfTheDay.enabled", false);
defaultPref("browser.newtabpage.activity-stream.widgets.privacy.enabled", false);
defaultPref("browser.newtabpage.activity-stream.widgets.recentSearches.enabled", false);
defaultPref("browser.newtabpage.activity-stream.widgets.solitaire.enabled", false);
defaultPref("browser.newtabpage.activity-stream.widgets.stocks.enabled", false);
defaultPref("browser.newtabpage.activity-stream.widgets.travel.enabled", false);
defaultPref("browser.newtabpage.activity-stream.widgets.weather.enabled", false);
defaultPref("browser.newtabpage.activity-stream.widgets.weatherForecast.enabled", false);
defaultPref("browser.newtabpage.activity-stream.widgets.wrexhamAFC.enabled", false);

// Disable VPN promos
defaultPref("browser.newtabpage.activity-stream.widgets.privacy.showVpnMessages", false);

// Disable story carousel
defaultPref("browser.newtabpage.activity-stream.discoverystream.carousel.enabled", false);

// Disable smart shortcuts
defaultPref("browser.newtabpage.activity-stream.discoverystream.shortcuts.personalization.enabled", false);

// Disable attribution
defaultPref("browser.newtabpage.activity-stream.discoverystream.attribution.enabled", false);

// Disable the top site feed
defaultPref("browser.newtabpage.activity-stream.feeds.topsites", false);

// Disable topstories
defaultPref("browser.newtabpage.activity-stream.feeds.system.topstories", false);
defaultPref("browser.newtabpage.activity-stream.feeds.section.topstories", false);


// Disable web notifications on newtabpage
// https://bugzilla.mozilla.org/show_bug.cgi?id=2054389
// feeds.webnotificationsfeed Disables loading of the entire module
// system.showWebNotifications Is the "system" level toggle
// showWebNotifications is the user toggle
defaultPref("browser.newtabpage.activity-stream.showWebNotifications", false);

// Set ad region/locale to empty values
lockPref("browser.newtabpage.activity-stream.discoverystream.sections.contextualAds.region-config", "");
lockPref("browser.newtabpage.activity-stream.discoverystream.sections.contextualAds.locale-config", "");

lockPref("browser.newtabpage.activity-stream.discoverystream.reportAds.enabled", false);
lockPref("browser.newtabpage.activity-stream.discoverystream.sections.contextualAds.enabled", false);
lockPref("browser.newtabpage.activity-stream.discoverystream.sections.adAllowedRanks", "");
lockPref("browser.newtabpage.activity-stream.feeds.adsfeed", false);
lockPref("browser.newtabpage.activity-stream.unifiedAds.adsClient.enabled", false);

lockPref("browser.newtabpage.activity-stream.discoverystream.promoCard.enabled", false);
lockPref("browser.newtabpage.activity-stream.discoverystream.promoCard.visible", false);
lockPref("browser.newtabpage.activity-stream.newtabAdSize.leaderboard", false);
lockPref("browser.newtabpage.activity-stream.newtabAdSize.billboard", false);

// Disable Mozilla Ad Routing Service (MARS) unified ads service 
// https://searchfox.org/firefox-main/rev/202150dcdade5798ca858b843b51b20112b4d061/browser/app/profile/firefox.js#1933-1938
lockPref("browser.newtabpage.activity-stream.unifiedAds.tiles.enabled", false);
lockPref("browser.newtabpage.activity-stream.unifiedAds.spocs.enabled", false);
lockPref("browser.newtabpage.activity-stream.unifiedAds.endpoint", "");
lockPref("browser.newtabpage.activity-stream.unifiedAds.adsFeed.enabled", false);
lockPref("browser.newtabpage.activity-stream.unifiedAds.ohttp.enabled", true); // Might as well keep it as ohttp enabled
lockPref("browser.newtabpage.activity-stream.discoverystream.merino-feed-experiment", false);

lockPref("browser.newtabpage.activity-stream.telemetry.privatePing.dwellTime.enabled", false);

// Add UI for toggling launching a newtab on session restore
defaultPref("browser.sessionstore.newTabOnRestore.showSetting", true);

/** [SECTION] ABOUT
 * remove annoying ui elements from the about pages, including about:protections
 */
defaultPref("browser.contentblocking.report.lockwise.enabled", false);
lockPref("browser.contentblocking.report.hide_vpn_banner", true);
lockPref("browser.contentblocking.report.show_mobile_app", false);
lockPref("browser.vpn_promo.enabled", false);
lockPref("browser.ipProtection.upgradeNotAvailable", true);
// ...about:addons recommendations sections and more
defaultPref("extensions.htmlaboutaddons.recommendations.enabled", false);
defaultPref("extensions.getAddons.showPane", false);
// ...about:preferences#home
defaultPref("browser.topsites.useRemoteSetting", false); // hide sponsored shortcuts button
defaultPref("browser.topsites.contile.enabled", false);
// ...and about:config
defaultPref("browser.aboutConfig.showWarning", false);

// Disable Firefox branding
defaultPref("browser.shell.displayKitImageBehindSetDefaultBrowserButton", "off");
defaultPref("browser.netError.illustration.enabled", false);
defaultPref("identity.fxaccounts.toolbar.appMenuSignInPromo.dismissed", true);
defaultPref("browser.privatebrowsing.introAnimationShown", true);
defaultPref("browser.tabs.firefox-view.importHistory.dismissed", true);
defaultPref("sidebar.verticalTabs.dragToPinPromo.dismissed", true);

/** [SECTION] ASROUTER
 * Disable Messaging System
 * https://firefox-source-docs.mozilla.org/browser/components/asrouter/docs/index.html
 */

// https://searchfox.org/firefox-main/rev/202150dcdade5798ca858b843b51b20112b4d061/toolkit/components/backgroundtasks/defaults/backgroundtasks_browser.js#26-30
lockPref("browser.newtabpage.activity-stream.asrouter.providers.cfr", "null");
lockPref("browser.newtabpage.activity-stream.asrouter.providers.message-groups", "null");
lockPref("browser.newtabpage.activity-stream.asrouter.providers.messaging-experiments", "null");
lockPref("browser.newtabpage.activity-stream.asrouter.providers.onboarding", "null");

/** [SECTION] OTHERS
 * other unwanted UI
 */
// hide pxi ads on toolbar firefox sync button
lockPref("identity.fxaccounts.toolbar.pxiToolbarEnabled", false);
// remove the "send to device" tab by default from opt-in sidebar layout
defaultPref("sidebar.main.tools", "history");

// Avoids the "Firefox Labs" section from shortly appearing on first launch
defaultPref("browser.preferences.experimental.hidden", true); 

// Disable breach alerts for the time being
defaultPref("browser.urlbar.trustPanel.breachAlerts", false);

// Disable highlighting the blocked tracker count
defaultPref("browser.urlbar.trackerCount.enabled", false);
defaultPref("browser.urlbar.trackerCountShown", true);

// Disable Sync promos
defaultPref("browser.promo.syncPromo.bookmarks.signin.dismissed", true);
defaultPref("browser.promo.syncPromo.bookmarks.turnonsync.dismissed", true);
defaultPref("browser.promo.syncPromo.bookmarks.connectdevice.dismissed", true);
defaultPref("browser.promo.syncPromo.history.connectdevice.dismissed", true);
defaultPref("browser.promo.syncPromo.history.signin.dismissed", true);
defaultPref("browser.promo.syncPromo.history.turnonsync.dismissed", true);

// Disable promos
defaultPref("browser.vpn_promo.enabled", false);
defaultPref("browser.promo.pin.enabled", false);
defaultPref("browser.promo.relay.enabled", false);

// Disable CTA
// https://bugzilla.mozilla.org/show_bug.cgi?id=2055374
defaultPref("browser.netError.searchCTA.enabled", false);

// Disable the share button in the urlbar
defaultPref("browser.urlbar.share-button.enabled", false);

// Never inject region specific mailto handlers
// https://searchfox.org/firefox-main/rev/202150dcdade5798ca858b843b51b20112b4d061/uriloader/exthandler/ExtHandlerService.sys.mjs#95-117
lockPref("gecko.handlerService.defaultHandlersVersion", 999);

// Set our toolbar defaults
defaultPref("browser.uiCustomization.state", '{"placements":{"widget-overflow-fixed-list":[],"unified-extensions-area":[],"nav-bar":["back-button","forward-button","stop-reload-button","customizableui-special-spring1","vertical-spacer","urlbar-container","customizableui-special-spring2","downloads-button","fxa-toolbar-menu-button","reset-pbm-toolbar-button","unified-extensions-button","ublock0_raymondhill_net-browser-action"],"toolbar-menubar":["menubar-items"],"TabsToolbar":["tabbrowser-tabs","new-tab-button","customizableui-special-spring3","alltabs-button","smartwindow-group-tabs-button","ai-window-toggle"],"vertical-tabs":[],"PersonalToolbar":["personal-bookmarks"]},"seen":["reset-pbm-toolbar-button","developer-button","screenshot-button","ublock0_raymondhill_net-browser-action"],"dirtyAreaCache":["nav-bar","TabsToolbar","vertical-tabs"],"currentVersion":26,"newElementCount":4}');
defaultPref("browser.toolbarbuttons.introduced.sidebar-button", true);

// Adds an option to reveal passwords in password fields
defaultPref("layout.forms.reveal-password-button.enabled", true);

defaultPref("browser.fireButton.enabled", true);

// Disable popup when highlighting text by default, but make it available
defaultPref("browser.highlightToSearch.featureGate", true);
defaultPref("browser.highlightToSearch.enabled", false);
defaultPref("browser.highlightToSearch.callout.seen", true);

/** ------------------------------
 * [CATEGORY] TELEMETRY
 * telemetry is already disabled elsewhere and most of the stuff in here is just for redundancy.
 * ------------------------------- */
lockPref("toolkit.telemetry.unified", false); // master switch
lockPref("toolkit.telemetry.enabled", false); // master switch
lockPref("toolkit.telemetry.server", "data:,");
lockPref("toolkit.telemetry.archive.enabled", false);
lockPref("toolkit.telemetry.newProfilePing.enabled", false);
lockPref("toolkit.telemetry.firstShutdownPing.enabled", false);
lockPref("toolkit.telemetry.shutdownPingSender.enabled", false);
lockPref("toolkit.telemetry.bhrPing.enabled", false);
lockPref("toolkit.telemetry.cachedClientID", "c0ffeec0-ffee-c0ff-eec0-ffeec0ffeec0");
lockPref("toolkit.telemetry.cachedProfileGroupID", "6b63fbca-5f99-4a37-b55f-d4e4a2d3ca51"); // https://searchfox.org/firefox-main/rev/2ef09bbf347cd5c182552fdafb6d3e3da1864760/toolkit/crashreporter/test/unit/test_crashreporter_crash.js#136
lockPref("toolkit.telemetry.previousBuildID", "");
lockPref("toolkit.telemetry.server_owner", "");
lockPref("datareporting.healthreport.uploadEnabled", false);
lockPref("datareporting.policy.dataSubmissionEnabled", false);
// opt-out of normandy and studies
lockPref("app.normandy.enabled", false);
lockPref("app.normandy.api_url", "");
lockPref("app.shield.optoutstudies.enabled", false);
// disable personalized extension recommendations
lockPref("browser.discovery.enabled", false);
// disable crash report
lockPref("browser.tabs.crashReporting.sendReport", false);
lockPref("breakpad.reportURL", "");
lockPref("browser.crashReports.onDemand", false);
lockPref("browser.crashReports.requestedNeverShowAgain", true);
// disable connectivity checks
pref("network.connectivity-service.enabled", false);
// disable captive portal
pref("network.captive-portal-service.enabled", false);
pref("captivedetect.canonicalURL", "");
// disable daily usage pings
lockPref("datareporting.usage.uploadEnabled", false);
// Disable Firefox account ping
lockPref("identity.fxaccounts.telemetry.clientInfoPing.enabled", false);
// Disable newtab ping
lockPref("browser.newtabpage.activity-stream.telemetry.privatePing.enabled", false);
lockPref("toolkit.telemetry.site_categories", "{}");
lockPref("toolkit.profiles.newProfileSubmitted", true);
lockPref("browser.newtabpage.ping.enabled", false);
// Set random ID
lockPref("browser.newtabpage.activity-stream.impressionId", "{some-fake-impression-ID}");
// Do not store pings locally
lockPref("telemetry.fog.enable_store_submitted_pings", false);

lockPref("browser.engagement.search_counts.pbm", false);

lockPref("browser.fireButton.enrollmentSlug", "");

// Disable and deregister the Glean add-on ping scheduler
// https://codeberg.org/celenity/Phoenix/commit/1ff7ae1dbd3095c993a73af69c6bb2a6ad700c55
lockPref("extensions.gleanPingAddons.daily.interval", 2147483647);
lockPref("extensions.gleanPingAddons.updated.delay", 2147483647);
lockPref("extensions.gleanPingAddons.updated.idleTimeout", 2147483647);
lockPref("extensions.gleanPingAddons.updated.testing", false);
clearPref("app.update.lastUpdateTime.glean-addons-daily");

lockPref("nimbus.rollouts.enabled", false);

// Disable the Firefox Referral program
lockPref("browser.referrals.enabled", false);
lockPref("browser.referrals.pingSubmitted", true);
lockPref("browser.referrals.code", "");

lockPref("browser.ml.onnxNativeAvailabilityReported", true);

// Added via patches/autoconfig-setEnv.patch
setEnv("MOZ_GFX_CRASH_MOZ_CRASH", 1); // https://searchfox.org/firefox-main/rev/0989a082704f0bda8d370ccd57402645d834757e/gfx/thebes/gfxPlatform.cpp#381
setEnv("MOZ_CRASHREPORTER_DISABLE", 1); // https://searchfox.org/firefox-main/rev/6d751cf5d0af4b7fcc1b232b6c2ba0551afabe1d/mozglue/misc/RuntimeExceptionModule.cpp#98-102

/** ------------------------------
 * [CATEGORY] WINDOWS
 * the prefs in this section only apply to windows installations and they don't have any
 * effect on linux, macos and bsd users.
 * ------------------------------- */

/** [SECTION] UPDATES
 * disable windows specific update services.
 */
lockPref("app.update.service.enabled", false);

/** [SECTION] OTHERS */
lockPref("default-browser-agent.enabled", false); // disable windows specific telemetry
defaultPref("browser.startup.windowsLaunchOnLogin.defaultEnabled", false); // prevent autorun from automatically being enabled for new profiles and at each portable launch (since v152)
clearPref("toolkit.winRegisterApplicationRestart"); // clear previous pref setting https://codeberg.org/librewolf/issues/issues/3056
defaultPref("browser.startup.windowsLaunchOnLogin.disableLaunchOnLoginPrompt", true); // Disable launch on login infobar notification

// Fix broken taskbar shortcut
// https://librewolf.dev/librewolf/issues/issues/3282
defaultPref("librewolf.browser.createdShortcut", false);

// Disable alternative icons, until we ship our own.
// This is currently Windows only.
lockPref("browser.shell.customIcon.enabled", false);

// Make notification helper available, but disabled by default
defaultPref("app.backgroundNotifications.helper.available", true);
defaultPref("app.backgroundNotifications.helper.enabled", false);

/** ------------------------------
 * [CATEGORY] MACOS
 * the prefs in this section only apply to macOS installations and they don't have any
 * effect on linux, windows and bsd users.
 * ------------------------------- */
// Disable Set as Default Browser menu item in app menu
defaultPref("browser.macAppMenu.setAsDefaultShown", false);


/** ------------------------------
 * [CATEGORY] LIBREWOLF
 * prefs introduced by librewolf-specific patches
 * ------------------------------- */
defaultPref(
  "librewolf.uBO.assetsBootstrapLocation",
  "https://librewolf.dev/librewolf/source/raw/branch/main/assets/uBOAssets.json"
);
defaultPref("librewolf.aboutMenu.checkVersion", false);
defaultPref("librewolf.debugger.force_detach", false);
defaultPref("librewolf.console.logging_disabled", false);
defaultPref(
  "librewolf.services.settings.allowedCollections",
  "security-state/*,main/content-classifier-lists,main/change-password-urls,main/webcompat-interventions,main/addons-data-leak-blocker-domains,main/vpn-serverlist,main/fxrelay-denylist,main/translations-models-v2,main/translations-wasm-v2,main/mfcdm-origins-list,main/url-classifier-exceptions,main/fxrelay-allowlist,main/ml-model-allow-deny-list,main/third-party-cookie-blocking-exempt-urls,main/backup-common-passwords-list,main/bounce-tracking-protection-exceptions,main/fingerprinting-protection-overrides,main/translations-models,main/translations-wasm,main/password-rules,main/websites-with-shared-credential-backends,main/password-recipes,main/partitioning-exempt-urls,blocklists/addons-bloomfilters,main/tracking-protection-lists,main/anti-tracking-url-decoration,main/hijack-blocklists,main/fxmonitor-breaches,main/language-dictionaries,blocklists/gfx,blocklists/addons,blocklists/plugins"
);
defaultPref(
  "librewolf.services.settings.allowedCollectionsFromDump",
  "main/moz-essential-domain-fallbacks,main/url-parser-default-unknown-schemes-interventions,main/urlbar-persisted-search-terms,main/newtab-wallpapers-v2,main/newtab-wallpapers,main/devtools-devices,main/devtools-compatibility-browsers,main/ms-images,main/tippytop,main/search-config-icons,main/search-config-v2"
);

defaultPref("librewolf.getBrowserInfo.setToFirefoxDefaults", true);

// Added via patches/moz-official.patch
defaultPref("librewolf.devHelpers", false);

// Toggle for enabling/disabling fetching of the CDN wallpapers
defaultPref("librewolf.externalWallpapers.enabled", false);

// Used for determining if the Mullvad DNS migration should be shown
defaultPref("librewolf.migration.show_doh_notification", false);

// Tweaks to the Nova design
defaultPref("librewolf.nova.tweaks", false);

/** ------------------------------
 * [CATEGORY] OVERRIDES
 * allow settings to be overriden with a file placed in the right location
 * https://librewolf.net/docs/settings/#where-do-i-find-my-librewolfoverridescfg
 * Moved to patches/profile-directory.patch
 * ------------------------------- */
