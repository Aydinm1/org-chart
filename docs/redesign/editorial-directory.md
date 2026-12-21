# Midwest Council directory — living design guide

This is the shared reference for the redesign. Revisit it whenever we make a substantial visual decision. Record decisions, experiments and evolving taste here as the work develops.

## Intent

The Midwest Council directory should feel like moving through a beautifully art-directed institutional publication. It has two simultaneous purposes: exploration (understanding the institution, discovering boards, portfolios and people) and lookup (quickly finding a person, role, email or phone number).

Preserve all existing contacts and organizational data. Retain the layered navigation, with each group opening as a chapter and a clear action returning to its parent. The goal is to change the visual presentation and composition of the directory.

## Visual direction

Combine Monocle’s information density and documentary photography, Kinfolk’s photographic art direction and generous composition, and the structure and pacing of an institutional annual report. Photography carries the atmosphere and typography organizes information. Use a strong grid, restrained typography, purposeful whitespace and meaningful photographic scale. Keep sparse administrative content precise without inventing prose to fill space.

Avoid repetitive card grids, SaaS-dashboard styling, rounded containers around every item, generic avatars, giant organizational trees, artificial reporting lines, decorative page-turn effects and identical compositions at every organizational level.

## Information architecture

- Show one organizational level at a time.
- The Midwest Council overview serves as the table of contents.
- Group pages serve as chapters.
- Display Sections serve as subsections within a chapter.
- Global search serves as the index.
- Person pages serve as directory entries.
- A group may appear in multiple sections without implying multiple reporting relationships. Every placement leads to its canonical group page.

## Page composition

### Council overview

- Institutional masthead and prominent Midwest/community photograph.
- Council title and leadership.
- Central Boards as a strong editorial index.
- Portfolios as a separate composition.
- Members & Portfolios as a denser open typographic grid.
- Adjunct Members and Staff with appropriately smaller emphasis.
- Sections share a visual system and vary in composition.

### Group chapter

- Back link to parent and large group name.
- One contextual chapter-opening photograph.
- Prominent leadership and a compact team directory roster.
- Smaller initiatives or programs appear as subsections on the same page.
- Actual child groups remain clickable destinations.
- Email and phone information remain easy to scan and use.

### Person entry

- Name as the primary visual element.
- Role, email, phone and memberships.
- Portrait only when an actual portrait exists.
- Other memberships offer lateral paths through the organization.

## Photography strategy

For the prototype, curate approximately 15–25 temporary development photographs from official Ismaili sources, prioritizing Midwest community activity, Glenview and other Midwest institutional architecture, volunteers, education, health, welfare, arts and sports programming, collaborating teams, and environmental/documentary portraits.

Use one strong image per major organizational body. The directory has approximately 306 people. Group photos can be stored in Airtable through Hero Image, Image Position / Focal Point, and Image Credit fields. The user's mother can replace these temporary images with approved Midwest-specific photography. Confirm reuse rights or replace temporary photos before public launch.

## Design character

Institutional, editorial, human, contemporary, credible, quietly sophisticated and enjoyable to explore.

Photography creates emotional and visual rhythm. Typography establishes institutional authority. Organizational structure determines the composition. Search and contact information preserve the directory’s utility.

## References

Reference screenshots and the supplied private group photograph are retained locally for development. The public GitHub branch includes the design guide, with a publicly sourced Glenview photo as a fallback when the private reference is absent. No preview phone number is rendered in production.

- [Council overview composition](council-overview.png)
- [Monocle editorial spreads](monocle.png)
- [Kinfolk editorial spreads](kinfolk.png)

## How we work together

Art comes from trying new things. Treat the visual direction as a starting point for exploration. Be willing to test unexpected compositions, challenge earlier decisions, and revisit choices when seeing the real directory reveals a better approach.

The design collaborator should exercise independent judgment and offer candid feedback. Agreement is useful when it is earned. If something feels off, say so plainly and explain the design reason. Tie feedback to observable elements such as proportion, hierarchy, alignment, negative space, type scale, rhythm, photography, contrast, or ease of finding information. Acknowledge when a judgment is a matter of taste or when the screen needs to be seen in context.

- Ground comparisons in actual references and the current screen. For example, if the masthead in a reference occupies less vertical space, point out the difference and explain how that affects the balance of the spread.
- Offer at least one concrete alternative for meaningful design critiques. When a decision is genuinely open, show two distinct directions with their tradeoffs. Build small visual examples or test them in the running app so we can judge the compositions directly.
- Explain what an alternative changes visually and how it affects directory use. Use accessible design language and specific proportions or placements when helpful.
- Challenge the collaborator's own first draft as readily as the user's idea. Share promising experiments even when they deviate from an earlier preference.
- Be precise about what the user has approved versus what is still being explored. A single positive reaction is evidence of a preference within that context; confirm recurring patterns through subsequent experiments.

### Example of useful critique

Suppose a council overview places an oversized masthead above a full-width photograph, pushing the Central Boards below the fold. The vertical stack gives the page three competing focal points and makes the first organizational level harder to discover. Two possible experiments:

- **Editorial spread.** A compact masthead above a 60/40 split, with a strong documentary image on the left and a typographic board index on the right. The image and organizational content share the opening viewport, like the submitted contents-page reference.
- **Annual report opener.** A restrained council title above a panoramic image, with leadership and the board index aligned beneath it in two columns. The photograph establishes a sense of place, while the adjacent leadership and board lists establish hierarchy further down the page.

The 60/40 ratio and the panoramic image are hypotheses to prototype. Judge them on the actual content, scale, photography, and responsive layout.

## Learning the user's eye

Our initial references suggest an affinity for editorial photography, intentional hierarchy, visually varied compositions and open typography. The submitted Monocle spreads suggest interest in information density; the Kinfolk spreads suggest interest in letting a photograph and blank space establish mood. The council sketch shows a preference for an image sharing space with an immediately usable organizational index.

Keep a record of the user's reactions to specific visual outcomes. When a composition earns an enthusiastic response, note the exact qualities that appeared to resonate. When a composition falls flat, record what the user disliked in their own terms and the visual explanation we arrive at together. Reuse patterns that prove successful across different screens while continuing to explore alternatives.

Current taste observations are provisional. The user has requested the direction described above, but has yet to approve a redesigned screen, a typeface, a palette or a specific grid.

## Design decisions and experiments

The log should grow as we work. Add a dated row for each meaningful accepted decision or unresolved experiment, with the rationale, relevant screen or reference, and outcome. When a choice changes, preserve the earlier reasoning and record the new decision. Link screenshots, local previews, or implementation files when available.

### Decisions

| Date | Decision | Rationale / evidence |
| --- | --- | --- |
| 2026-12-18 | Preserve existing people, contacts, and organizational relationships. | Both exploration and lookup depend on the current directory data. |
| 2026-12-18 | Retain chapter-style navigation through one organizational level at a time. | The user likes the existing layered navigation and wants to rethink the visual composition. |
| 2026-12-18 | Develop an editorial visual system with contextual photography, concise typography and differentiated section layouts. | User's redesign thesis and three supplied visual references. |
| 2026-12-18 | Keep design collaboration exploratory, candid, grounded in observable design, and responsive to the user's developing taste. | User requested independent critique, examples and an evolving understanding of their aesthetic preferences. |

### Experiments to try

| Experiment | Question | Outcome |
| --- | --- | --- |
| Compact masthead with split image / Central Boards index | Can the opening spread feel confident while making navigation immediately visible? | Pending prototype |
| Panoramic chapter opening with compact roster below | How much photographic scale works before contact lookup feels delayed? | Pending prototype |
| Type-led dense members index | Which column width, spacing and hierarchy keep a large roster readable? | Pending prototype |

### Taste notes from design reviews

Use this format when recording future feedback:

- **Screen / version:** link or screenshot reference
- **Reaction:** a direct quote or faithful paraphrase from the user
- **Design qualities:** what the composition actually does visually
- **Implication:** preference to test in the next design iteration

No redesigned screens have been reviewed yet. The first round of feedback will establish the starting point.


### Prototype 01 — editorial index (December 18, 2026)

Status: implemented locally, awaiting user design review. This is an experiment, not an accepted visual decision.

- Council: compact institutional masthead, serif title, a nearly 55/45 photograph and Central Boards spread, two-column leadership, then open two- and three-column indexes for the remaining sections.
- Economic Planning Board: chapter title, architectural photo alongside leadership, then a compact roster with clickable contact information.
- Person entries and a searchable directory index use the existing Airtable memberships and contact fields. The root opens the Council directly when it is the only institution.
- Initial palette: warm paper, dark ink and muted teal. Initial display face: Baskerville with serif fallbacks. Sans-serif contact details use the system font stack.
- Temporary images: [Glenview courtyard, The Ismaili](https://the.ismaili/jamatkhana-glenview) and [Glenview architectural detail, Bailey Edward](https://www.baileyedward.com/our-work/ismaili-jamatkhana-glenview-house-of-worship-community-center/). Permission for public reuse has yet to be confirmed. No group photography fields were created in Airtable for this local experiment.
- Design critique to discuss: the opening spread successfully balances the board list with photography. The lower sections still have similar ruled-list rhythms. A human documentary photo and a more distinctive treatment of the portfolio section may improve the pacing. The board chapter may benefit from a smaller opening image and slightly shorter heading so the team appears sooner.

Implementation files include `components/directory/DirectoryPage.tsx`, `EditorialFrame.tsx`, `EditorialEntries.tsx`, `app/directory/page.tsx`, `app/people/[personId]/page.tsx`, and the editorial styles in `app/globals.css`.

### Prototype 02 — varied photographic spreads (December 18, 2026)

- **User feedback:** “it's not bad but it's not as cool as i'd like. the bottom just feels very text heavy”.
- **Design interpretation:** the first opening balanced imagery and hierarchy, but repeated serif lists and horizontal rules dominated the rest of the page. The user wants more visual rhythm and a stronger art-directed quality.
- **Experiment:** retain the opening spread, give Portfolios a deep green photographic spread, reverse the photographic arrangement for Members & Portfolios, and use an open sans-serif index for the nine member placements. Adjunct Members and Staff become compact closing lists.
- **Temporary photography:** [Global Ismaili CIVIC Day](https://the.ismaili/usa/global-ismaili-civic-day-coming-together-nurture-nature) and [Western USA volunteer produce sorting](https://the.ismaili/usa/ramadan-inspires-volunteers-western-region-engage-service), both from The Ismaili. The captions identify the actual photographed contexts. Confirm reuse rights or replace with approved Midwest imagery before publishing.
- **Outcome:** implemented and visually checked on desktop and mobile, awaiting user review. All 22 Council group placements remain available, and the contact data remains connected to Airtable.


### Prototype 03 — sharp white editorial spread (December 18, 2026)

- **User feedback:** “it doesnt have the prowess of a editorial magazine which is the vibe i want. it reads like an AI content first instead of design first” and “i think a white is sharper”.
- **Taste observation:** pure white is explicitly preferred to the previous warm cream. Photography should determine the proportions and arrangement of the spread. The previous colored panel and repeated alternating content/photo sections looked like a generic website template to the user.
- **Experiment:** pure white and near-black; a compact sans-serif nameplate; one large square-cropped architectural photograph beside the Council title, Central Boards and Leadership in one opening composition; crisp sans-serif directory links; a deliberately staggered two-photo portfolio spread; a dense typographic index and documentary photograph for Members & Portfolios. Leadership contact details appear in the opening spread.
- **Photography:** the [Glenview architectural walkway](https://www.baileyedward.com/our-work/ismaili-jamatkhana-glenview-house-of-worship-community-center/) now opens the Council, with the [Glenview hall](https://the.ismaili/jamatkhana-glenview) used in the staggered composition. All temporary photo rights remain to be confirmed.
- **Outcome:** implemented locally, visually checked at desktop and mobile. All 22 group placements remain present. Awaiting design feedback.

### Prototype 04 — calmer visual pacing (December 18, 2026)

- **User feedback on Prototype 03:** “this it better but it feels so busy.” The sharper white composition was an improvement, yet the number and weight of simultaneous visual elements overwhelmed it.
- **Design hypothesis:** establish one visual focal point per spread. The photograph leads the opening, with a smaller Council title and lighter, open Central Boards index. Move leadership to its own restrained horizontal strip. Give the subsequent spreads a wider interval of whitespace and a single photograph each.
- **Outcome:** implemented and visually verified at desktop and mobile sizes. The page retains all 22 group placements and both Council leadership entries. Awaiting feedback on the calmer composition.

### Design review after Prototype 04

- **User reaction:** the calmer layout works, but the user still finds it lacks the distinctive editorial quality of literary magazines and asked whether the typeface or photographs are responsible.
- **Research:** [Kinfolk's redesign case study](https://alexhunting.studio/blogs/projects/kinfolk) describes matching serif and sans-serif families with separate text and display styles. [The Paris Review's redesign](https://www.pentagram.com/work/the-paris-review?page=1&rel=search) establishes a contemporary wordmark and deliberately gives commissioned artwork space. [The Baffler's redesign](https://www.pentagram.com/work/the-baffler/story) uses a flexible grid and distinct typographic treatments matched to content. [Middlebury Magazine](https://www.pentagram.com/work/middlebury-magazine) is a particularly relevant institutional example of alternating photography, browsable material and more substantial information.
- **Design diagnosis:** the current photographs are mostly event coverage and architectural documentation. They have inconsistent light, framing and mood, and the volunteer photographs are from outside the Midwest. The default serif and sans-serif pairing is serviceable but the publication has no distinctive masthead or typographic voice yet. The layouts still repeat an image beside a list. Explore photography with a coherent visual point of view (environmental portraits, close documentary details, a strong sense of place) and a purposeful typographic identity. Test a deliberately image-led typographic composition against the current version before choosing a final style.
- **Confirmed display change:** remove the redundant “— Adjunct Members” suffix from group names in the Adjunct Members and Members & Portfolios indexes. Both placements retain the same canonical destination, and the Airtable group names remain intact.

### Prototype 05 — contents-page proportions

- **User reference:** [Kinfolk contents spread](kinfolk-contents-spread.png). The dominant photograph occupies an entire facing page. Small serif section headings, miniature artwork, compact two-column indexes and broad empty margins occupy the other page.
- **User feedback:** “its the ratio between the text size and the photos maybe too, this doesnt feel like a editorial magazine id flip through”.
- **Experiment:** use an equal-width contents-and-photo spread. The Council title is much smaller, Central Boards and Portfolios share a compact contents page with carefully sized photographic thumbnails, and the opposing page is occupied by one large architectural photograph. Shorten the visible Central Board names to the essential subject as in the original Council sketch, with the official full name in the accessible link label and canonical chapter. Leadership and all remaining placements continue below the spread.
- **Outcome:** implemented locally, with 22 group placements visible and responsive layouts checked. The current temporary photographs are still a constraint on the art direction. Awaiting feedback.

### Prototype 06 — legibility at the review viewport

- **User feedback:** “yeah this is cool instantly like this more.” The smaller typography and dominant facing photograph resonate. At the user's narrower viewport, the index had collapsed into a single column, small photographs were difficult to interpret, credits were too noisy, Portfolios lacked the same visual weight as Central Boards, and the bold/sans-serif Midwest Institutions masthead felt disconnected.
- **Decision for this iteration:** preserve the compact two-column indexes at narrower desktop widths. Increase the miniature photographs and use landscape framing, selecting the recognizable exterior fountain for Central Boards. Give both subsections matching uppercase serif headings and photograph treatments. Simplify visible credits to the source name, retaining descriptive alt text, full credit in the source link title, and the original linked source. Adopt the same restrained serif treatment for the masthead as for the contents.
- **Verification:** checked the Council at 900, 1440 and 390 CSS-pixel widths. At a 900-pixel viewport, miniature photographs are 135 × 98 pixels and both indexes have two columns. The main photograph and text half align vertically. All 22 group placements remain present.

### Design critique after Prototype 06

- **User reaction:** “its close but its not amazing or fully there yet” and asked whether the hover arrow was too far out.
- **Confirmed refinement:** the directional symbol is attached to the end of the visible link label in the contents and lower Council indexes. Verified an approximately 5-pixel gap after the last line of a wrapping label at the narrow desktop viewport.
- **Design diagnosis:** the improved proportions are only one ingredient. The opening photo is an architectural record with strong geometry but no human subject or unusual viewpoint. The Central Boards thumbnail repeats the same location, so the two images feel redundant, while the volunteer photo has a different visual character. The publication needs a cohesive photographic selection with one visually compelling subject, a complementary detail and a contrasting human moment. The contents headings and the Council title still compete at similar sizes; the index columns can feel disconnected when they span most of the text half. The next experiment should prioritize art direction and a distinctly composed image sequence while retaining the print-like proportions the user has responded positively to.

### Prototype 07 — photographic art direction

- **Experiment:** the opening photograph now features a pianist under blue stage lighting, giving the contents spread a quieter single-subject focal point. The second small image shows a 75th-anniversary Ismaili Volunteer Corps badge, adding an archival object and a complementary blue/gold color relationship. The Central Boards image still establishes Glenview as the institutional place.
- **Comparison:** [Pianist spread](photo-studies/pianist-spread.png) and [dancers spread](photo-studies/dancers-spread.png). The dancers alternative is more expressive and vibrant, while the pianist's negative space and restrained composition offer a quieter editorial mood.
- **Sources:** [Wave, Global Encounters Festival 2025](https://the.ismaili/us/en/globalencounters/festival/wave), [International Performing Arts Showcase, Global Encounters Festival 2025](https://the.ismaili/us/en/globalencounters/festival/performing-arts) (photograph by Ejaz Karmali), and [Volunteers in the USA continue a tradition of service](https://the.ismaili/news/volunteers-the-usa-continue-tradition-service). The Global Encounters Festival was held in Dubai, so these lead-image experiments illustrate visual direction and are temporary until approved Midwest-specific imagery is available.
- **Additional user-requested source:** [The.Ismaili USA Midwest Facebook page](https://www.facebook.com/p/TheIsmaili-USA-Midwest-61557442797793/). Reviewed the public posts and gallery: the majority are announcement graphics or event-photo collages, but the [November 11 cultural craft/henna diptych](https://www.facebook.com/photo.php?fbid=122278860746248093&set=pb.61557442797793.-2207520000&type=3) is a promising source of local human-scale documentary imagery. Full-resolution photo access/export is currently blocked by a Facebook sign-in dialog.
- **Status:** photographer credits and public reuse rights still need confirmation. The two hero studies are available for review and the pianist is active in the local prototype.

### Prototype 08 — Midwest identity and museum art

- **User feedback:** the pianist photograph is aesthetically appealing, but it does not represent Midwest Council as the main image. The volunteer badge was difficult to recognize. The user suggested looking to the Aga Khan Museum for art or architecture.
- **Experiment:** use Hussein Charania's portrait-format photograph of the Downtown Chicago Jamatkhana at dusk as the lead. Keep the contrasting daylight Glenview courtyard as local context. Replace the badge with a complete Iznik tile in a square artwork frame. The blue glaze, red accents and white ground relate to the blue sky and mosaic, warm brick, and paper-white composition. The archival Chicago image is lower resolution (540×960 pixels) and from 2015, so the final lead should ideally be a more recent approved high-resolution local photograph.
- **Sources:** [Downtown Jamatkhana, Chicago, USA — Hussein Charania via Ismailimail](https://ismailimail.blog/2015/08/09/downtown-jamatkhana-chicago-usa/); [Iznik tile, AKM862, Turkey, 1560–1570 — © The Aga Khan Museum, CC BY-NC 4.0 CA](https://collections.agakhanmuseum.org/collection/artifact/akm862) ([licence](https://creativecommons.org/licenses/by-nc/4.0/)); [Bird bowl, AKM543 — © The Aga Khan Museum](https://collections.agakhanmuseum.org/collection/artifact/akm543) is retained as an alternate art study.
- **Review:** [Chicago and museum art spread](photo-studies/chicago-museum-spread.png), verified with all 22 Council group placements and loaded photos. Museum image rights are indicated on the object page; confirm permitted publication use and any required photographer permissions before release.

### Prototype 09 — Chicago corner and institutional mark

- **User feedback:** the Iznik tile is appealing, and the supplied symmetrical Chicago photograph has a stronger composition. The user liked the AI-restored version and suggested incorporating the Ismaili emblem used by Midwest USA.
- **Decision:** use the supplied Chicago corner photograph's AI-restored version for the opening spread. The small gold inscription is legible, and the blue sky and brick provide a stronger color relationship with the tile. The restoration reconstructs some small architectural details and pedestrians. Retain the original photograph and identify the photographer and public reuse rights before release.
- **Identity:** extract the existing emblem from the supplied Ismaili logo and place it beside the restrained serif Midwest Institutions nameplate. Keep its original colors and use it at a small scale throughout the directory.

### Prototype 10 — unified contents composition

- **User feedback:** the miniature images feel disconnected from their headings and lists, and the additional imagery competes with the Chicago Jamatkhana.
- **Experiment:** move the Iznik tile into an independent opening plate beside the title, omit the second architectural image from the contents, and align the section headings directly above compact lists. Use a restrained horizontal rule between the two sections. Present Chicago in a wider frame that retains more of the corner and facade.
- **Follow-up:** the user found the tile out of place beside the title. Remove it from the opening spread and retain the museum asset for a future composition where the artwork has a meaningful relationship to the content.
- **User response to the simplified spread:** “that actually doesnt feel bad. this first spread feels nice.” Treat this as the preferred opening composition for subsequent iterations. Its defining choices are one strong, locally relevant photograph, an aligned compact serif index, white space with clear grouping, and a small institutional emblem. Additional artwork should have an intentional relationship to the accompanying material.

### Leadership hierarchy

- Apply the opening index's uppercase serif section-heading treatment to Leadership. Place the heading above both contacts and align their columns with the opening spread. Use the index text scale for roles, a slightly larger serif for the names, and compact sans-serif contact details.
- **User direction:** the directory should communicate mutual dignity across the institution. A formal office should identify responsibility without suggesting that others are less important. The President and Honorary Secretary are Council officers, and the Central Boards are presented as peers within their own section. Use the factual heading “Council Officers” and the same type scale for their names as the board and portfolio links. Keep organizational relationships faithful to the source and avoid visual status cues that exceed what the information needs.
- **Final heading choice for this iteration:** the user preferred removing the collective heading altogether. Treat President and Honorary Secretary as the individual labels, at the same scale as Central Boards and Portfolios, with names and contact information beneath each.
- **Opening spread refinement:** after testing a raised and tighter contents block, the user preferred returning to the original centered vertical balance and larger space beneath the Council title.

### Second spread and staff

- Mirror the opening composition with the community photograph on the left and Members & Portfolios and Adjunct Members on the right, using identical serif headings and compact index typography.
- Show the Administrative Officer, as a direct contact in the same typographic treatment as the President and Honorary Secretary. Load staff membership data from the canonical Staff group, so changes to contact records carry through to the Council overview. The Staff group remains available at its existing address.
- **User feedback:** the second spread felt packed and the Administrative Officer should sit with Adjunct Members. Give Members & Portfolios its own image-led spread and place Adjunct Members and Administrative Officer side by side in one closing composition, preserving their separate labels and canonical relationships.
- **Composition check:** Central Boards and Members & Portfolios already use identical heading and entry type sizes, column widths, and line heights. Their photographs had different aspect ratios, which changed the amount of negative space around the second index. Match the photo proportions for a more coherent pair of spreads.
- **Further composition feedback:** the Members & Portfolios index felt weak even with the photo set aside. Test a single-column index with slightly more leading between entries, preserving the same type scale. The nine longer organizational names form a continuous vertical composition that better occupies the facing page.
- **Photo study:** Three Sisters of Story, photographed by Ramis Nayani at Glenview Jamatkhana in 2017. The joined hands and uncluttered background create a recognizable visual focal point and refer to community connection through the arts. Keep the photograph's wide 16:9 composition so all three performers remain visible. [Original photograph](https://content-files.the.ismaili/files/ramis_nayani_-_p1160296.jpg) and [article](https://the.ismaili/three-sisters-story-perform-glenview-jamatkhana). This is a temporary prototype image; confirm reuse permission before publication.
- **Preferred photographic direction:** the user wants an actual Midwest Council group photograph from a council meeting to communicate the breadth of the institution. For the private surprise presentation, use their supplied group photograph as a clearly labeled reference because it depicts a different council. Replace it with an approved Midwest Council photograph after the presentation. The panoramic frame preserves the outermost people while reducing empty ceiling and floor, and the accompanying index occupies the full width below it.
- **Alternative opening study:** after liking the panoramic composition, the user wondered whether to open with the group photo and place Chicago in the second spread. Test the panorama directly beneath the Council title, with Central Boards and Portfolios in aligned columns below, and the Chicago photograph beside the Members & Portfolios index. Compare with the previous architecture-first arrangement before settling on the opening.
- **Selected composition:** the user preferred the Chicago-first version after seeing both. Restore the original opening with the Chicago photograph facing the compact contents index. Retain the full-width group panorama and three-column Members & Portfolios index beneath it.
- **Pacing refinement:** tighten the transitions between the opening spread, officer contacts, panorama, index, and footer. Align the closing composition with the panorama's three columns: Adjunct Members occupies the first two, and Administrative Officer occupies the third. This gives the names and groups equal typographic treatment and creates a more intentional ending without adding imagery.
- Keep the three adjunct destinations in one continuous vertical list. Splitting a three-item list across two columns visually isolated Resource Mobilization Team and was rejected.
- **Integrated closing study:** the separate closing strip left an awkward empty middle column. Combine the directory information beneath the panorama into a three-column composition, with Members & Portfolios spanning two columns and the adjunct index and Administrative Officer sharing the third. Use a subtle rule between the two right-hand sections to retain their distinct organizational meanings.
- **User rejected the integrated study.** Restore the full-width three-column Members & Portfolios index. Test a more compact centered closing row with the three adjunct links grouped together opposite the Administrative Officer.
- **Temporary preview detail:** show the conspicuous placeholder 333-333-3333 for the Administrative Officer only while the actual phone field is empty, to evaluate the visual balance of three contact lines. The placeholder is non-clickable and identified as temporary in its accessible text. It is not stored in Airtable and must be removed before presentation or replaced by the real contact number.
- **Opening rhythm:** the user preferred the earlier, more generous pause after the Chicago spread. Restore its lower margin and test an officer-row inset matching the compact closing composition, so the two named contacts feel grouped within the wider photographic page.
- The user requested returning the officer row to the opening spread's two left-aligned columns.
- **Approved working checkpoint:** the user is happy with the Council overview. Keep this version as the reference for future chapter designs: Chicago photograph and facing index, full-width officer row aligned with the opening columns, panoramic council gathering reference, three-column Members & Portfolios index, and compact paired closing sections. The group photograph and temporary phone number remain presentation placeholders pending the actual Midwest Council photograph and the Administrative Officer's contact details.

### Group chapters • Contributors

Use the A.7 facing pages layout for groups beneath the Council. One tall photograph sits beside an open two-column roster. Give each person the same name treatment and place contact details directly below. Distinguish specific roles with small green italics. Keep program names visible when repeated roles need context. Preserve child-group links and let long rosters scroll alongside a height-limited photograph.

Economic Planning uses the [Chicago Board of Trade photograph from Choose Chicago](https://www.choosechicago.com/event/chicago-art-deco-madness-walking-tour/2025-07-25/) as a regional economic reference. It does not depict a board event. Other chapters share temporary institutional or community photographs. Confirm rights or substitute approved images before launch. The development-only phone sample on Economic Planning remains 333-333-3333.
