# Quorion Tech AOS Implementation Proposal

**Status:** Research and planning only. No application code or dependencies were changed for this audit. AOS is not currently installed. This proposal is based on the React Router configuration, JSX/data structures, CSS, assets, and a rendered review of the current pages at desktop, tablet, and phone widths.

## 1. Website inventory

### Routes and rendered page outcomes

| Route | Current rendered outcome | Notes |
| --- | --- | --- |
| `/` | Home | Hero, stats, About, Services cards, Impact, Testimonials, CTA. |
| `/contact` | Contact | Hero, contact details/social links, message form, decorative lower illustration. |
| `/services/ai-automation` | AI & Automation | Breadcrumb, benefit hero, solutions, service cards, industry cards, process, CTA. |
| `/services/cybersecurity` | Cybersecurity | Breadcrumb, benefit hero, service grid, feature split, process, statistics, CTA. |
| `/services/digital-business-services` | Digital Business Services | Breadcrumb, benefit hero, service grid, partner split, process, statistics, CTA. |
| Any unmatched path (`*`) | Not-found/error page | `ErrorPage` renders the not-found message and home link. Loader/render failures can use `RouteErrorBoundary`. |

The shared navbar/footer link lists also point to `/about`, `/services`, `/case-studies`, `/privacy`, `/terms`, and `/sitemap`. Those paths are not defined as pages in `routeConfig.jsx`; at present, they render the catch-all error page. This proposal treats them as error-page outcomes and does not propose creating pages.

### Shared structure and behavior

- `RootLayout` wraps every defined page with `NavBar`, the route outlet, `Footer`, the floating consultation popup, and the conditionally rendered consultation modal.
- The navbar is fixed at the top (`z-index: 50`) and changes styling after scrolling. It has desktop navigation and a toggleable mobile menu.
- The consultation popup is fixed near the lower-right (`z-index: 60`). The modal is a fixed, scrollable dialog (`z-index: 100`) with focus handling, calendar, time selection, and form controls.
- The footer has a brand/social column, two link columns, and a legal-link bottom row. Its columns stack on narrow screens.
- There is no Team page/section, no standalone About page, and no reusable generic card or button component. Most service/process cards are rendered from local arrays inside their page components. `TestimonialCard` is the reusable card and is rendered inside Swiper.
- The contact form and consultation modal have interactive fields and buttons. Do not put AOS attributes on individual controls.

### Assets and current animation behavior

Rendered visuals include the home hero background (`hero.png`), About image (`aboutus.png`), Impact image/background (`ourtimpactleft.png`, `ourtimpactleft2.png`), CTA background (`tags.png`), testimonial backdrop (`review.png`), service-page feature images (`outAISol.png`, `cyber-sec.png`, `digital-secvices.png`), AI industry photos, Contact background/illustration (`top-about.png`, `bottom-about.png`), and the consultation avatar (`farhad-bhai.jpg`). Files such as `services.png`, `testi-sec-bg.png`, `bddottom-about.png`, `Neon Orbital Mail Interface.png`, `full-logo.png`, and `icon.webp` are present but not referenced by current source imports/styles (the page favicon comes from `public/favicon.png`). Decorative backgrounds and the Contact lower illustration should remain static.

There is no existing AOS, GSAP/ScrollTrigger, or Framer Motion setup. Current motion is CSS hover/focus feedback, the navbar scroll-state transition, Swiper slide movement, and small icon/card transforms. Global `prefers-reduced-motion` CSS already reduces transition/animation durations and disables smooth scrolling; Navbar, Footer, and several home styles also have reduced-motion rules. The current reduced-motion styles do not by themselves disable a future AOS reveal.

## 2. Section-by-section plan

The durations below are per-target AOS durations. `once` means reveal one time when the target enters its scroll threshold; no section should repeat or mirror. Stagger delays are short and only for sibling items. Keep the section/layout wrapper itself unanimated.

### Home (`/`)

| Section | Elements and proposed attributes | Duration / delay; stagger; repeat | Mobile | Why it fits / constraints |
| --- | --- | --- | --- | --- |
| Hero | Heading `fade-up`, 650ms / 0ms; supporting paragraph `fade-up`, 650ms / 100ms. Leave badge and action buttons static. | No stagger beyond the heading/subtitle sequence; once. | Keep the short fade, or disable AOS under the mobile cutoff in the global `disable` callback. | Gives the headline a clear entrance while CTA controls remain immediately available. Hero has `overflow:hidden` and a large background image, so avoid zooming or animating the entire hero. |
| Hero statistics (`HeroStats`) | Each of the four stat items `fade-up`, 550ms / 0, 50, 100, 150ms. | Yes, small capped stagger; once. | Zero delay or disable AOS under the mobile cutoff. | The four stats form a compact row on desktop and a 2×2 block on phones; individual opacity/vertical reveals preserve the grid. Do not animate the `<ul>` and its children together. |
| About | Image `fade-right`; content group `fade-left`; 650ms / 0 and 100ms. | Two-element sequence; once. | Prefer static content or the same light fade with delays removed. | The image/copy are a balanced split on wide screens and stack at the existing breakpoints. Keep animation on the two columns, not the whole section and nested text. |
| Services | Three mapped `.quorion-services__card` elements `fade`, 600ms / 0, 50, 100ms. | Yes; once. | Remove stagger or disable on narrow phones. | `fade` animates opacity without competing with the card's existing hover `translateY(-3px)`. The current section has cards only; its `aria-labelledby` references an ID that is not present, so there is no rendered section heading to animate. |
| Our Impact | Image `fade-right`; copy group `fade-left`; 650ms / 0 and 100ms. | Two-element sequence; once. | Remove delay/disable under mobile cutoff. | Mirrors the About split pattern for consistency. The section uses `overflow:hidden`; keep the target within its existing visual column and do not add an AOS target to the inner content as well. |
| Testimonials | Heading `fade-up`, 600ms / 0; stable `.quorion-testimonials__slider-wrap` `fade-up`, 600ms / 100ms. | Two-element sequence; once. | Remove delay/disable on narrow phones. | Animate the stable slider container, not every `SwiperSlide`/card. Swiper controls slide transforms and loops slides; AOS on individual or cloned slides can miss later slides or compete with carousel movement. The data currently contains one real testimonial and three placeholders. |
| CTA (“Ready to transform…”) | Inner content group `zoom-in-up`, 650ms / 0. Leave the CTA link itself interactive and static. | No internal stagger; once. | Disable on narrow phones or keep only a short opacity fade. | This is one compact visual callout over a background image. Target the inner group, not the overflow-clipped outer panel. |

### AI & Automation (`/services/ai-automation`)

| Section | Elements and proposed attributes | Duration / delay; stagger; repeat | Mobile | Why it fits / constraints |
| --- | --- | --- | --- | --- |
| Breadcrumb | No AOS. | — | — | Navigation is at the top of the page and should be immediately available. |
| Hero: “Smarter Solutions. Greater Possibilities.” | H1 `fade-up` 650ms / 0; descriptive paragraph `fade-up` 600ms / 50ms; four benefit items `fade` 550ms / 0, 50, 100, 150ms. | Benefits stagger lightly; once. | Remove benefit delays or disable AOS under the phone cutoff. | The rendered hero has text plus a four-item benefits panel. Keep headline/copy and benefit items as sibling targets; do not animate their containing hero section. |
| AI solutions: “From Intelligent Automation to Generative AI” | Text/copy group `fade-right`, 650ms / 0; AI processor illustration `fade-left`, 650ms / 100ms. | Two-column sequence; once. | Use opacity-only fade or disable on phones where the columns stack. | The section pairs explanatory copy/CTA with a large AI illustration. Avoid animating individual text children inside the copy group. |
| Comprehensive AI & Automation Services | Four service cards `fade`, 600ms / 0, 50, 100, 150ms. | Yes; once. | Zero delay/disable on phones. | Cards have hover elevation and icon scale transitions. Opacity-only `fade` avoids transform conflicts. The grid changes from two columns to one at the existing narrow breakpoint. |
| Industry Applications | Four image cards `fade`, 600ms / 0, 50, 100, 150ms. | Yes; once. | Zero delay/disable on phones. | The photos already scale on hover and cards rise on hover. Do not zoom the card or animate the image itself; that would compete with existing image/card transforms. |
| Process: “A Seamless Journey from Idea to Impact” | Four step cards `fade`, 600ms / 0, 50, 100, 150ms; leave connector arrows static. | Yes; once. | Zero delay/disable on phones, where cards become a vertical list. | Step cards have hover transforms and decorative glows; opacity-only entrance preserves both. Do not animate the outer per-step connector wrapper. |
| CTA: “Ready to Automate & Innovate?” | Copy group `zoom-in-up`, 650ms / 0; CTA link `fade-up`, 600ms / 100ms. | Two-part reveal; once. | Remove delay or disable on phones. | Separate copy and action are siblings within a colorful CTA band; keep the background/wave layers static and avoid animating the section wrapper. |

### Cybersecurity (`/services/cybersecurity`)

| Section | Elements and proposed attributes | Duration / delay; stagger; repeat | Mobile | Why it fits / constraints |
| --- | --- | --- | --- | --- |
| Breadcrumb | No AOS. | — | — | Keep top-level navigation instant. |
| Hero: “Comprehensive Cybersecurity Services” | H1 `fade-up` 650ms / 0; description `fade-up` 600ms / 50ms; four benefit items `fade` 550ms / 0, 50, 100, 150ms. | Benefits stagger lightly; once. | Zero delays or disable AOS under the phone cutoff. | The four icon/benefit items are grouped below the headline. Keep each item separate from its parent panel. |
| Services: “Protect. Detect. Respond. Recover.” | Left heading/description group `fade-up`, 600ms / 0; four right-side service cards `fade`, 600ms / 0, 50, 100, 150ms. | Cards stagger; once. | Zero card delay/disable on phones, where the columns become one. | Cards and CTA have existing hover movement. Use opacity on cards; keep the CTA button and card content clickable without individual AOS targets. |
| Feature: “Protect Against Evolving Threats” | Security illustration `fade-right`, 650ms / 0; copy/list group `fade-left`, 650ms / 100ms. | Two-column sequence; once. | Opacity-only fade or disable on phones after the split stacks. | The image and protection copy form one clear two-column feature, with three benefit bullets. Animate the image and copy once each, not the section and nested copy. |
| Process: “A Simple Path to Stronger Security” | Four step cards `fade`, 600ms / 0, 50, 100, 150ms; connector arrows remain static. | Yes; once. | Zero delay/disable on phones. | Process cards use hover lift; `fade` avoids the existing card transform. |
| Cybersecurity results | Four statistic items `fade-up`, 550ms / 0, 50, 100, 150ms. | Yes; once. | Zero delay/disable on phones, where stats form a single column. | The compact metric strip is a natural reveal, but its outer section is overflow-clipped and contains decorative glows; animate the four items only. |
| CTA: “Ready to Strengthen Your Security?” | Copy group `zoom-in-up`, 650ms / 0; CTA link `fade-up`, 600ms / 100ms. | Two-part reveal; once. | Remove delay or disable on phones. | Gives the action band a finish without animating its wave/glow background or the whole page section. |

### Digital Business Services (`/services/digital-business-services`)

| Section | Elements and proposed attributes | Duration / delay; stagger; repeat | Mobile | Why it fits / constraints |
| --- | --- | --- | --- | --- |
| Breadcrumb | No AOS. | — | — | Keep navigation immediate. |
| Hero: “Grow Your Business in the Digital World” | H1 `fade-up` 650ms / 0; description `fade-up` 600ms / 50ms; four benefit items `fade` 550ms / 0, 50, 100, 150ms. | Benefits stagger lightly; once. | Zero delays or disable AOS under the phone cutoff. | The benefit panel is a responsive 2×2 arrangement at tablet and a single-column list on phones. Avoid animating its parent and the items together. |
| End-to-End Digital Solutions | Six service cards `fade`, 600ms / 0, 50, 100ms by visual row, repeated for the next row (use a row-based delay, not an unbounded six-card cascade). | Yes, repeated row pattern; once. | Zero delays/disable on phones. | The grid is 3 columns, 2 columns on tablet, and 1 on phones. Cards have hover lift and icon scale, so avoid zoom/translation. |
| Trusted Digital Growth Partner | Illustration `fade-right`, 650ms / 0; copy group `fade-left`, 650ms / 100ms. | Two-column sequence; once. | Opacity-only fade or disable on phones when stacked. | The illustration and copy/list/CTA form a clear split. Keep the image's own crop and the CTA hover behavior intact. |
| Process: “A Simple Path to Digital Success” | Four step cards `fade`, 600ms / 0, 50, 100, 150ms; connector arrows remain static. | Yes; once. | Zero delay/disable on phones. | Step cards use hover lift; the opacity-only effect avoids composing two transforms. |
| Results/statistics | Four statistic items `fade-up`, 550ms / 0, 50, 100, 150ms. | Yes; once. | Zero delay/disable on phones, where the grid becomes one column. | The compact four-metric band benefits from a small coordinated entrance. Animate its items, not the overflow-hidden band and ambient glows. |
| CTA: “Ready to Transform Your Digital Presence?” | Copy group `zoom-in-up`, 650ms / 0; CTA link `fade-up`, 600ms / 100ms. | Two-part reveal; once. | Remove delay/disable on phones. | The CTA has a decorative wave background and gradient. Keep those layers static and animate only the content. |

### Contact (`/contact`)

| Section | Elements and proposed attributes | Duration / delay; stagger; repeat | Mobile | Why it fits / constraints |
| --- | --- | --- | --- | --- |
| Contact hero | H1 `fade-up`, 650ms / 0; subtitle `fade-up`, 600ms / 100ms. Keep eyebrow static. | Short sequence; once. | Disable AOS under the phone cutoff or zero delays. | The text is centered over a decorative background; fade-up stays centered and avoids horizontal movement into the clipped page background. |
| Contact information | Three mapped contact links `fade`, 550ms / 0, 50, 100ms. | Small stagger; once. | Zero delay/disable on phones. | The links have hover/border transitions. Opacity-only `fade` leaves arrow and hover feedback alone. |
| Follow Us | No separate AOS recommended. | — | — | It is a small group immediately after the contact links; animating each social button adds motion without improving hierarchy. |
| Message form panel | Panel container `fade`, 600ms / 0. Do not animate its fields, status text, or submit button. | No stagger; once. | Disable under phone cutoff; content stays visible and the form remains usable. | The panel has `overflow:hidden`, focus styles, and an interactive form. Opacity-only on the panel avoids moving focused controls or clipping glows. |
| Lower illustration | No AOS. | — | — | Decorative image uses empty alt and the containing page clips overflow; scroll reveal adds no useful information and can crop its edges. |

### Not found and route-error outcomes (`*` / boundary)

| Section | Elements and proposed attributes | Duration / delay; stagger; repeat | Mobile | Why it fits / constraints |
| --- | --- | --- | --- | --- |
| Error message | H1 `fade-up`, 550ms / 0; explanatory paragraph and “Return home” link `fade-up`, 550ms / 50ms. | Brief two-step sequence; once. | Disable on phones or remove delay. | This is a sparse, text-only result, not a full promotional page. Keep the return link readily available and never animate the entire `main`/route wrapper. |
| Route error boundary | Same treatment as the not-found content. | Same. | Same. | Boundary output is a small fallback message within the shared layout. Do not animate the shared layout outlet or the navbar/footer as page parents. |

## 3. Shared component strategy

| Shared component | Proposed behavior |
| --- | --- |
| Fixed Navbar | **No AOS.** It is fixed, reacts to scroll, controls route navigation, and contains the responsive menu. Its current style transition should remain the only scroll response. |
| Footer | On every route, animate the brand/social group and the two link columns with `fade-up`, 600ms and 0/50/100ms. Animate the legal bottom row with `fade-up`, 550ms / 0 only if it enters separately; otherwise leave it static. At phone widths, remove delays. Do not animate the `<footer>` wrapper. |
| Floating consultation popup | **No AOS.** It is fixed, dismissible, and opens a modal; an entrance tied to document scroll could obscure page content or compete with its own state. |
| Consultation modal/calendar | **No AOS.** It appears on user action rather than scroll and contains focus-managed, scrollable, interactive controls. Preserve its current open/close and keyboard behavior. |
| Buttons/links/forms | Do not animate controls individually. Animate the non-interactive content group or a non-hover-transforming card surface; keep all click/focus/validation states unchanged. |
| Reusable `TestimonialCard` | Do not attach AOS to each card/slide. Use one stable slider-wrap entrance on Home, then let Swiper control slide movement. |
| Route layout | Do not apply AOS to `RootLayout`, `<Outlet>`, page `<main>` wrappers, or page sections as blanket targets. Refresh AOS after route swaps so targets in lazy-loaded pages are discovered. |

## 4. Global configuration recommendation

Initialize AOS once from the application entry point, import its CSS once, and use route-aware refresh from the router layout. Suggested baseline:

```js
AOS.init({
  duration: 650,
  easing: "ease-out",
  once: true,
  offset: 70,
  mirror: false,
  disableMutationObserver: false,
  disable: () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(max-width: 620px)").matches,
});
```

Use per-target `data-aos-duration` and `data-aos-delay` only where listed in the tables. Keep the maximum stagger at 150ms and reset delays to zero on tablets/phones if those widths remain animated. The callback shown disables scroll motion for reduced-motion users and narrow phones; all content still renders normally. If the chosen mobile policy is to keep a small number of fades instead, use only opacity fades with no stagger rather than re-enabling all transforms.

For route changes, invoke one `AOS.refreshHard()` after the pathname changes. The app uses lazy route modules and replaces route content while keeping the root layout mounted. Leave MutationObserver enabled for DOM changes; do not call refresh from individual section components or on every scroll/render. AOS v2 duration and delay values are emitted from CSS in 50ms increments, so keep all proposed values on those increments.

**No-JavaScript / initialization fallback:** AOS's stylesheet can set initial states on `[data-aos]` targets. Add a visible fallback override such as `html:not(.aos-enabled) [data-aos] { opacity: 1 !important; transform: none !important; }`, then add `.aos-enabled` only after successful initialization. This keeps targets visible when JavaScript or AOS initialization fails, while allowing AOS to control them after startup. Do not add global hidden/opacity/transform rules. The reduced-motion callback should bypass AOS before it applies hidden states.

## 5. Responsive and performance considerations

- The inspected layout adapts at several existing breakpoints: navbar around 900px; home hero at 767px/479px, About/Services/Impact around 900px/767px; service pages around 960px/900px/820px/768px/620px/420px; Contact around 900px/700px/520px/430px; Footer at 1023px/767px/374px. Tablet service cards form two columns; phone layouts stack.
- Rendered review covered desktop (about 1265px), tablet (768px), and phone (390px). The AI page's benefit/service/industry/process grids become vertical on phone; Digital Services remains two-column at tablet before stacking at its phone breakpoint. Keep all AOS targets on the actual card/column nodes after the responsive layout changes; never add fixed widths or adjust the existing grid to fit motion.
- The service cards and process cards already use hover translations; the AI industry cards additionally scale their background images. Use `fade` (opacity only) for these cards. AOS zoom/slide transforms on the same node could override or fight the current hover transform.
- Several page roots/sections use `overflow:hidden` for backgrounds and ambient effects. Prefer opacity fades for CTAs/contact cards, avoid `zoom-out`, flips, large horizontal movement, and targets on the outer clipped wrapper. Keep split-column directional fades limited to the existing inner columns.
- Swiper moves slides with transforms and loops. Do not animate every slide or `SwiperSlide`; animate only its stable outer region once when the testimonials section enters.
- AOS transforms do not change normal-flow dimensions, but delayed opacity can leave content visually absent before its threshold or if the observer fails. Use a conservative offset, once-only animation, no cascade across a whole page, and a visible pre-init fallback.
- Large background images are already used in hero, CTA, and feature panels. Animate text/card surfaces rather than large backgrounds or decorative glow layers to avoid unnecessary repaints and perceived image movement.
- Existing `prefers-reduced-motion` CSS reduces transitions globally but does not ensure a new scroll library is disabled. The AOS `disable` callback should honor the preference directly.

## 6. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| AOS and hover transforms overwrite each other | Use opacity-only `fade` on cards with existing hover translations/scales; avoid AOS and hover transforms on the same element. |
| Content remains hidden if AOS CSS loads but JS/init fails | Keep pre-init targets visible and only enable AOS's hidden starting styles after successful initialization; verify with JS disabled and reduced motion. |
| Route content is lazy-mounted after AOS initialization | Initialize once at app level, keep mutation observation enabled, and perform one `refreshHard()` on pathname changes. |
| Swiper loop/cloned slides do not receive consistent reveal state | Animate the stable slider wrapper once; leave slide transitions to Swiper. |
| Side motion is clipped or causes horizontal scroll | Avoid side/zoom motion on clipped outer sections; use inner split columns only or use opacity fades. Check scroll width at each breakpoint during implementation. |
| Long stagger makes later cards seem missing | Keep delays capped at 150ms, reset on narrow widths, and avoid per-character or per-child animation. |
| Interactive controls shift while users focus/click | Animate surrounding card/content groups only. Never put AOS on form fields, buttons, navigation, fixed popup/modal, or the entire page. |
| AOS refresh work becomes excessive | Refresh once on route pathname changes; do not refresh on scroll, every React render, or per component. |

## 7. Recommended implementation order

1. Agree on the mobile policy and global configuration, especially whether AOS is disabled at widths up to 620px.
2. Add the one-time app initialization, one stylesheet import, reduced-motion callback, and visible pre-init fallback; verify navigation/route refresh before adding targets.
3. Add low-risk static page targets first: Home hero, About/Impact split columns, CTA, and footer groups.
4. Add opacity-only reveals to static data-driven service, process, benefit, and statistics items; preserve all hover transforms and connector decorations.
5. Add Contact hero, contact cards, and outer form-panel fade; leave fields and decorative lower image alone.
6. Add the stable Testimonials slider-wrap reveal; do not target individual Swiper slides.
7. Verify every defined route and catch-all, top-to-bottom scrolling, desktop/tablet/phone layouts, reduced-motion mode, JavaScript/init fallback, link/form interaction, console output, and horizontal overflow. Review every animated target for clipping and unintended parent/child double animation.

## Overall direction

Use a restrained, opacity-led system. Use `fade-up` for reading order and section starts, `fade-left`/`fade-right` only for the existing split image/copy layouts, `fade` for cards with active hover transforms, and `zoom-in-up` only for compact CTA content. Reveal once, keep delays short, leave fixed/navigation/interactive overlays static, and let the existing card hover, navbar, and Swiper behavior remain in control of their transforms.

## AOS reference

Configuration options, animation names, responsive `disable` conditions, per-element `data-aos-*` attributes, and the `refreshHard()` API are documented in the [AOS v2 project README](https://github.com/michalsnik/aos/tree/v2#readme).
