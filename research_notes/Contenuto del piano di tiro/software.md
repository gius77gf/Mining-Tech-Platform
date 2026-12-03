# What commercial blast-design software puts in its printed/exported blast plan, loading sheet and shot report

Scope: the "world" half only. No code of our repository was opened. Every claim is marked:
**[letto]** = I fetched and read the page/PDF/image myself; **[seconda mano]** = from a search-result snippet only (page not opened, usually because the vendor site returned 403); **[dedotto]** = my inference.

Access notes (measured during this research, 02/12/2026):
- WebSearch worked. WebFetch worked on most domains, but **support.blastiq.com (Orica SHOTPlus/BlastIQ knowledge base), orica.com, e-mj.com and help.o-pitblast.com returned HTTP 403** to the fetcher. Everything about Orica below is therefore [seconda mano] from search snippets of those KB pages, never read in full.
- ecfr.gov redirected to a bot-check page, so the US blast-record regulation (30 CFR 816.68) was NOT read; not used.
- Two products in the brief could not be confirmed to exist under the given names: **"MAXAM Blast Studio"** and **"Enaex Pentagon / Blast Studio"**. Searches returned nothing for those names (see Gaps). **"Nobel Insight"** (Dyno Nobel) was also not found; Dyno Nobel's current platform is **Nobel Fire** with an **Electronic Shot Report (ESR)** module.
- Two products NOT in the brief are used as comparators because their documentation is public and readable, which most vendors' is not: **Maptek BlastLogic** and **Datamine DataBlast (Pro)**. They are marked as such.

---

## Q1. Which fields recur in almost every product's report (header, geometry, explosives, timing, safety, sign-off)?

### Takeaway
Publicly documented field lists are scarce: the big explosive suppliers (Orica, Dyno Nobel, MAXAM, Austin, Enaex, BME) describe report *capabilities* but publish no sample report. What can be documented converges on the same skeleton: a **header block** (blast/pattern name, site/mine/customer, author, date), a **pattern summary** (hole count, average depth, volume, powder factor, product totals), a **per-hole table** (hole id, length/depth, diameter, deck-by-deck product, mass, length, stemming, primers), and **timing** (per-hole firing time). Vibration/airblast, exclusion zone and sign-off appear in the products that cover execution and compliance (Strayos, SHOTPlus Exclusion Area report, consultant monitoring reports), not in every design tool.

### Cited Findings

**Orica SHOTPlus (Surface and Underground) — all [seconda mano], KB pages returned 403**
- SHOTPlus Underground reporting is "categorised into 3 groups – Data reports, EBS reports and plans"; the reports "reference data from the blast file header, blast properties/setting and loading design" [seconda mano] — [Reports in SHOTPlus Underground](https://support.blastiq.com/hc/en-us/articles/360035102934-Reports-in-SHOTPlus-Underground)
- The Underground report list includes a **Load sheet**, **Ring view load sheet**, **Single-** and **Double-Deck ring loading sheets**, and an **All Hole Loading** report [seconda mano] — [Reports in SHOTPlus Underground](https://support.blastiq.com/hc/en-us/articles/360035102934-Reports-in-SHOTPlus-Underground)
- Underground "Edit – Blast outcomes": the user enters "purchase order, pattern design, powder factor, Maximum Instantaneous Charge (MIC) and firing times"; reports are printed via "File - Print - Print Reports" [seconda mano] — [Reports in SHOTPlus Underground](https://support.blastiq.com/hc/en-us/articles/360035102934-Reports-in-SHOTPlus-Underground)
- Underground ring powder-factor view: "Ave. powder factor is the average powder factor for the selected ring, using … Total explosives, Ring burden" [seconda mano] — [SHOTPlus KB](https://support.blastiq.com/hc/en-us/articles/50598055766809)
- **Blast Header Information** (Edit Blast Properties) holds title, description, author, customer, mine, location, comment; other property tabs: loading rules, material types, strata definitions, **summary block**, surveying, volume calculations [seconda mano] — [Settings - Blast Properties](https://support.blastiq.com/hc/en-us/articles/360044491013-Settings-Blast-Properties)
- Plan printing (Print Manager): choose "a full title box, the file name only, or no title box", edit title text and text size [seconda mano] — [How to print maps to PDF from SHOTPlus Hole Exception view](https://support.blastiq.com/hc/en-us/articles/1500000769581-How-to-print-maps-to-PDF-from-SHOTPlus-Hole-Exception-view); new print capability from 6.9.3, legacy print discontinued above 6.19.6 [seconda mano] — [Print Functionality Improvements](https://support.blastiq.com/hc/en-us/articles/30699199155225-Print-Functionality-Improvements)
- SHOTPlus 6.25.8 beta added a **Blast Report Wizard** producing "customizable blast reports in PDF or print format", with secondary logos, detailed blast properties and outcome summaries [seconda mano] — [6.25.8 SHOTPlus Beta Release Notes](https://support.blastiq.com/hc/en-us/articles/52427929182233)
- **Exclusion Area Tool Report**: header values come from "Edit > Blast Properties > Blast header information"; logo from "Edit > Program Settings > Printing Logos" [seconda mano] — [Exclusion Area Tool Report](https://support.blastiq.com/hc/en-us/articles/37605127042969)
- **Hole Table** (Surface 6.9.3+): columns "divided into 3 sections, Hole data, Hole measures, and Hole loading" [seconda mano] — [Hole Table](https://support.blastiq.com/hc/en-us/articles/360042881694-Hole-Table)
- Edit Deck Measurements (6.8.1+): per deck "design and recorded deck data"; hole information = "length, diameter, water level (depth to or depth of), and temperature"; products by name with weight, number of items or horizon [seconda mano] — [SHOTPlus KB](https://support.blastiq.com/hc/en-us/articles/4407387888537)

**Orica BlastIQ (cloud) — [seconda mano]**
- BlastIQ Insights **Loading Weight dashboard** "shows the loading weight compliance of holes within a blast plan" and "plots actual recorded hole loading against the latest adjusted loading design" [seconda mano] — [BlastIQ Insights Loading Weight Dashboard](https://support.blastiq.com/hc/en-us/articles/4426914009881-BlastIQ-Insights-Loading-Weight-Dashboard)
- Underground Overview dashboard: single-blast, weekly, monthly or quarterly reports; count of holes per state "Drilled, Measured, Loaded, and Stemmed" [seconda mano] — [BlastIQ KB](https://support.blastiq.com/hc/en-us/articles/19045209187225)
- These are dashboards, not a printed per-blast sheet [dedotto from the snippet wording].

**Dyno Nobel (Nobel Fire / ESR / ΔE2) — [letto] on the AU software page**
- Nobel Fire includes the **Electronic Shot Report (ESR)**, which "Allows creation of an Electronic Shot Report that meets regulatory and customer requirements"; a mobile app to "input drilling, hole quality control and charging information to a real time cloud-based network"; ΔE2 "allows mine blasting load plans to be sent directly to the loading equipment"; ViewShot 3D "send[s] timing to detonators" [letto] — [Dyno Nobel AU – Software](https://www.dynonobel.com.au/products-services/products/software/)
- The page lists **no ESR fields** [letto] — same source.
- Trade press: with ΔE2 "reports can be printed for users and truck operators, so that they can enter the field with hard copies of the loading plan" [seconda mano] — [Mining Magazine – Dyno optimises energy placement](https://www.miningmagazine.com/operations/news/1373229/dyno-optimises-energy-placement-blasting)
- DynoConsult is described as a consulting/services offering ("tools and models to measure and predict blast damage", "drill and blast auditing"), not a report generator [seconda mano] — [Dyno Nobel software services search result](https://www.dynonobel.com/our-services/software-services)

**MAXAM RIOBLAST / Blast Center — [seconda mano]**
- RIOBLAST "define[s] the blast loading plans, timing configuration and the bulk explosive density profile for each specific rock layer along the borehole"; design output is "transferred to the Blast Center platform" [seconda mano] — [IM Mining – RIOBLAST tag](https://im-mining.com/tag/rioblast); [Creamer Media – MAXAM integrated blasting service 2020](https://newsletter.en.creamermedia.com/article/maxam-launches-new-integrated-blasting-service-2020-08-03)
- MAXAM X-BLASTERGUIDE (mobile) includes "calculation and representation of safety zones on a satellite view" [seconda mano] — [Mining Weekly 2019](https://www.miningweekly.com/article/maxam-presents-the-x-blasterguide-its-new-mobile-application-to-help-improve-producitivity-and-safety-in-blasting-operations-2019-06-12)
- No printed report or loading-sheet layout found for any MAXAM product.

**Austin Powder Paradigm / Global Blast Report — Paradigm [letto], GBR [seconda mano]**
- Paradigm brochure (text extracted from the PDF): features "FRAGMENTATION MODELING, ENERGY DISTRIBUTION, PPV AND PVS REDUCTION, 3D BLAST MODELING, CHARGING AND TIMING ANALYSIS, MUCKPILE FOOTPRINT PREDICTION, FLYROCK PREDICTION, OVERPRESSURE PREDICTION"; "Show heatmap with spatial variability of any hole attribute, e.g. powder factor, charge weight, water depth, hole length, firing time"; "Present as-designed minimum burden heatmap"; "Update as-drilled diagram using GPS"; "Update hole angles and directions using Boretrak data"; "Recheck minimum burden after drilling"; "Confirm overpressure compliance with no limit on the number of receivers"; a separate block "ELECTRONIC BLAST REPORTING — Leading Blast Documentation Platform in the Industry" [letto] — [Paradigm Brochure (PDF)](https://austinpowder.com/wp-content/uploads/2024/08/Paradigm-Brochure.pdf)
- The **Global Blast Report** is the shot-record tool: "designed to standardize and streamline blast documentation across international operations", generates reports "in all languages used in Austin Powder's global operations", works "in concert with … Paradigm … from design through execution", uses the "Blast Data Cloud" [seconda mano] — [Austin Powder – Blasting software](https://austinpowder.com/blasting-software)
- No GBR field list found.

**BME BlastMap / AXXIS / Xplolog — [letto]**
- BlastMap Surface: "download a variety of reporting templates"; "Reporting capabilities for blast design and communicating critical design issues such as costs, quantities and energy"; "Calculate costs and quantities based on actual drilling and explosive loading information"; "Charge and timing designs can be based on actual hole locations"; "Export design information to a .csv file" (e.g. drill navigation); "Import or export planned data to Xplolog"; "Multiple explosive deck loading and timing capability" [letto] — [BME BlastMap Surface TDS](https://bme.co.za/tds/blastmap-surface/)
- BlastMap "is optimised for use with AXXIS" and imports/exports AXXIS detonator IDs and design timing; Xplolog captures hole and deck data that "can be compared with planned values" [seconda mano] — [Mining Weekly 2020 – Blast planning taken to new heights](https://www.miningweekly.com/article/blast-planning-taken-to-new-heights-2020-04-13); [BME BlastMap](https://bme.co.za/blastmap)

**O-Pitblast (O-PitSurface, O-PitApp, O-PitAnalytics) — [letto], but nothing on report contents**
- Modules: O-PITSurface (design), O-PITDev (deviation), O-PITEco (GHG), O-PITApp (QA/QC field data), O-PITAnalytics, O-PITBlasting Guide; the home page does not describe any report, PDF, loading sheet or QR code [letto] — [o-pitblast.com](https://o-pitblast.com/)
- O-PITSurface page says only "High accuracy in every report" [letto] — [O-PITSurface](https://o-pitblast.com/products/surface)
- O-PitApp: "From hole data to explosive charging and reporting, everything is managed digitally"; O-PitAnalytics "spot[s] deviations from the original plan" [letto] — [Mining Technology – O-Pitblast](https://www.mining-technology.com/contractors/drilling/o-pitblast/)
- O-PitApp field records include "hole length, inclination, azimuth, diameter, stemming height, water presence" [seconda mano] — [Mining Technology – O-PitApp](https://www.mining-technology.com/products/o-pitapp-qa-qc-application/)

**Kirra (free browser blast design, Brent Buffham) — [letto]**
- "Print Templates in Kirra. Professional loading sheets and blast reports — customisable PDF output with hole-by-hole summaries"; charging supports multi-deck designs with stemming, air decks, multiple charge columns; mass and volume per hole and per pattern [letto] — [Kirra ISEE presentation](https://brentbuffham.github.io/kirra-docs/ISEE-presentation/kirra-presentation.html)
- Template examples: `01-Kirra_Print_Sheets.xlsx` ("General-purpose print sheet layout"), `Charging-Report.xlsx` ("Charging summaries, product breakdowns, grouped statistics"), `HoleData-Table.xlsx` ("Per-hole tables … aggregations, and filtered subsets"), `MultiMap-Views.xlsx`, `HoleSection-Grid.xlsx`, `Voronoi-Showcase.xlsx` ("All 10 Voronoi metrics") [letto] — [Kirra docs – printing examples](https://brentbuffham.github.io/kirra-docs/printing/examples)
- Reports are built from XLSX templates (File > Print > Print from Template), output PDF or populated XLSX [seconda mano] — [Kirra docs – XLSX templates](https://brentbuffham.github.io/kirra-docs/printing/xlsx-templates.html)

**Strayos (Blast report / Shot report) — [letto]; the most detailed public description found**
- Blast report sidebar: "General information" first; editable title and field values; **weather auto-populates** once shot date and time are selected; **hole loading** (update products used); **loading and timing visuals** as report pages; **Monitor Locations** from the Vibration & Airblast module; **seismograph data** incl. attached PDF seismograph reports; PDFs, images and **blast videos** as hyperlinks; comment section; "Mark the Report as Complete"; page size; Create a PDF; share by email/read-only link; markup tools; powder factor units configurable [letto] — [Strayos Blast Reporting](https://help.strayos.com/portal/en/kb/articles/strayos-blast-reporting)
- Release notes [letto] — [Strayos Product Releases](https://help.strayos.com/portal/en/kb/articles/welcome-to-strayos-product-releases):
  - Shot Report pages for **Boretrak, Drill Plan View, Burden Report**, "with individual toggle settings for each page" (Oct 2026)
  - "Configure blast summary inclusion and blast remarks for shot reports" (Sep 2026)
  - "Permit details can now be displayed directly inside the generated Blast Report" (Apr 2026)
  - "choose which hole diagram to display in the blast report" (Mar 2026)
  - "If blast mats are used, this can now be selected in the Blast Report" (Feb 2026)
  - Powder factor optionally in the **loading sheet report** (Mar 2026)
  - Hole labels for "inclination, azimuth, length and dept[h]" repositionable (Nov 2025)
  - **Timing table** "shows each hole's detonation time (with decks if applied)", plus loading rule and coordinates (Jun 2025)
  - **Enhanced Blast Plan Report** "with editable formatting and new fields", intended as a **pre-blast submittal** (Aug 2025)
  - Blast Exclusion Zone tool (Jun 2025), export "as kml file" (Nov 2025), "hole contribution tables sorted by fly rock distance" (Aug 2026)
  - Seismograph: upload "Seis Instantel files", "Vector Sum PPV", "No Trigger" option (2025–2026)
  - Shot Volume Report "details blast volume with hole breakouts" (Apr 2025)
- Vibration/Airblast module: "Download Report" "generates a printable report that shows all the detail from the prediction module" [seconda mano] — [Strayos – Vibration Airblast](https://help.strayos.com/portal/en/kb/articles/vibration-airblast)

**Comparators outside the brief (public docs) — [letto]**
- Datamine DataBlast charge sheet: "a summary of the required products and aggregated data for the pattern, such as the average hole depth, the blast volume and the calculated powder factor"; per-hole instructions listing "mass and lengths for each product"; space for the loading crew "to record actual values and comments"; layout "fully customisable" [letto] — [DataBlast – Generate and Print a Charge Sheet](https://docs.dataminesoftware.com/DataBlast/Pro/2.10/G-Charge-Module/Generate-and-Print-a-Charge-Sheet.htm)
- DataBlast charge-sheet data dictionary has parallel **Hole deck design** and **Hole deck as-built** tables: DeckOrder (0 = bottom), Ceiling/Floor from collar, Length, ExplosiveMass, ExplosiveDensity, UnitCharge (kg/m or lb/ft), PrimerCount, ProductText; per product `QuantityDesigned` and `QuantityAsBuilt` [letto] — [DataBlast – Data dictionary: Charge sheet](https://docs.dataminesoftware.com/DataBlast/Pro/2.14/Q-Appendix/Data-Dictionary-Charge-Sheet.htm)
- Maptek BlastLogic printable charge sheet cover page: blast properties marked "Area of mine", the sheet instructions, and "A summary of total blast product usage"; tolerances: charge mass (%), charge length (m), stemming length (m) [letto] — [BlastLogic – Charging action](https://help.maptek.com/blastlogic/2024/topics/menus-and-tools/charging/charging-action.htm)

**Vibration monitoring as it enters the blast record (Instantel) — real sample [letto]**
- A public set of 2022 quarry blast-monitoring reports (Northern Rivers Quarry, NSW; image-only PDF, rendered and read page by page) contains, per blast and per monitor:
  - a contractor **"No Trigger Report Summary"** (Donnelly Blasting Services): Customer; Date of blast; Blast number; Monitor Location (Primary); Monitor name/model ("Instantel Minimate Blaster"); Monitor Serial no; Calibration date; a Y/N box "Instrumentation … meets the requirements of Australian Standard AS 2187.2-2006"; Airblast overpressure result (dB); Ground vibration result (PPV); **EPL limits** (115 dB, 5 mm/s); Comments; **Name (& signature)** and date [letto];
  - the **Instantel Event Report** (Blastware format): Date/Time, Trigger Source (Geo 0.900 mm/s), Range, Record Time; Serial Number, Battery Level, Unit Calibration date, File Name; post-event notes (Customer Site, Blast ID, Monitor Location, Monitored By); Microphone weighting, **PSPL** dB(L), ZC Freq, Channel Test; per axis Tran/Vert/Long: **PPV (mm/s), PPV (dB), ZC Freq (Hz), Time rel. to trigger, Peak Acceleration (g), Peak Displacement (mm), Sensor Check**; **Peak Vector Sum**; a velocity-vs-frequency compliance chart against a named standard ("QLD APP Standard"); waveforms for MicL/Long/Vert/Tran with time and amplitude scales; "Printed:" date [letto] — [Lismore City Council – 2022 blast monitoring reports (PDF)](https://www.lismore.nsw.gov.au/files/assets/public/v/1/5.-council/9.-northern-rivers-quarry/redacted-2022-blast-monitoring-reports-website.pdf)
- Strayos ingests Instantel files into the blast report (see above) [letto].

### Inferences
- [dedotto] The recurring "core" across products that document anything is: header (name/id, site/mine, customer, author, date) → pattern summary (holes, avg depth, volume, product totals, powder factor) → per-hole/per-deck loading table → timing (per-hole firing time) → plan view. MIC/max charge per delay is documented only for SHOTPlus Underground (blast outcomes) among the named products, and is implicit in any vibration-prediction module.
- [dedotto] Safety content (exclusion zone, monitoring points, predicted/measured PPV and airblast) is a **separate report or page** in the products that have it (SHOTPlus Exclusion Area report; Strayos Exclusion Zone + Vibration report + seismograph data inside the blast report), not part of the crew loading sheet.
- [dedotto] Sign-off is clearly documented only in monitoring/consultant reports (name & signature + date) and in Strayos as a workflow state ("Mark the Report as Complete"). No vendor document found shows a blaster's signature block on a design report.
- [dedotto] Regulatory pressure shapes the shot report: Dyno's ESR is described as meeting "regulatory and customer requirements", Strayos added "permit details" and a "pre-blast submittal" report, and the Australian sample prints the standard (AS 2187.2) and licence (EPL) limits next to measured values.

### Gaps
- No vendor sample PDF of a SHOTPlus, BlastIQ, Nobel Fire ESR, RIOBLAST/Blast Center, Paradigm/GBR, BlastMap or O-Pitblast report was found publicly. Orica's KB (where the field lists live) refused the fetcher (403), so all SHOTPlus specifics are snippet-level.
- No source lists the exact columns of SHOTPlus "Load sheet" / "All Hole Loading" reports.
- MIC / max charge per delay on the printed report: confirmed only for SHOTPlus Underground's blast-outcomes data; not confirmed as a printed field for any other product.
- Burden, spacing, subdrill as printed fields: not explicitly documented by any vendor page read (Strayos has a "Burden Report" page; Paradigm has burden heatmaps). [dedotto] they are almost certainly in the summary block, but no source shows it.

---

## Q2. Which elements are distinctive?

### Takeaway
Distinctive elements, each documented in only one or two products: per-deck **design vs as-built parallel tables** with crew write-in space (DataBlast), **tolerances** for mass/length/stemming on the charge sheet (BlastLogic), **ring loading sheets** for underground (SHOTPlus UG), **weather auto-fill, blast videos, blast mats, permit details, Boretrak pages** (Strayos), **exclusion-zone KML and flyrock contribution tables** (Strayos), **multilingual standardized reports** (Austin GBR), **load plan sent directly to the truck plus printed hard copy** (Dyno ΔE2), **XLSX-template-driven reports** (Kirra). **QR codes on blast reports or loading sheets were not found in any source.**

### Cited Findings
- Crew write-in for actual values and comments on the printed charge sheet — [DataBlast](https://docs.dataminesoftware.com/DataBlast/Pro/2.10/G-Charge-Module/Generate-and-Print-a-Charge-Sheet.htm) [letto]
- Charge mass / charge length / stemming length tolerances — [BlastLogic charging action](https://help.maptek.com/blastlogic/2024/topics/menus-and-tools/charging/charging-action.htm) [letto]
- Ring view load sheet, single/double-deck ring loading sheets, EBS (electronic blasting system) reports — [SHOTPlus UG reports](https://support.blastiq.com/hc/en-us/articles/360035102934-Reports-in-SHOTPlus-Underground) [seconda mano]
- Weather auto-populated from shot date/time; blast videos and images hyperlinked; blast mats; permit details; Boretrak/Drill Plan/Burden pages; timing table with coordinates; selectable hole diagram — [Strayos Blast Reporting](https://help.strayos.com/portal/en/kb/articles/strayos-blast-reporting); [Strayos releases](https://help.strayos.com/portal/en/kb/articles/welcome-to-strayos-product-releases) [letto]
- Exclusion zone exported as KML; hole contribution tables sorted by flyrock distance — [Strayos releases](https://help.strayos.com/portal/en/kb/articles/welcome-to-strayos-product-releases) [letto]
- Reports "in all languages used in Austin Powder's global operations" — [Austin Powder blasting software](https://austinpowder.com/blasting-software) [seconda mano]
- Heatmaps of any hole attribute (powder factor, charge weight, water depth, hole length, firing time) and as-designed minimum-burden heatmap — [Paradigm brochure](https://austinpowder.com/wp-content/uploads/2024/08/Paradigm-Brochure.pdf) [letto] (not stated whether these are printed)
- Costs and energy in the design report — [BME BlastMap Surface](https://bme.co.za/tds/blastmap-surface/) [letto]
- Printed hard copies of the loading plan for truck operators — [Mining Magazine](https://www.miningmagazine.com/operations/news/1373229/dyno-optimises-energy-placement-blasting) [seconda mano]
- Kirra's only QR code is on a presentation slide ("Scan to visit kirra-design.com"), not on reports — [Kirra ISEE presentation](https://brentbuffham.github.io/kirra-docs/ISEE-presentation/kirra-presentation.html) [letto]
- Strayos release notes contain no mention of QR codes [letto] — [Strayos releases](https://help.strayos.com/portal/en/kb/articles/welcome-to-strayos-product-releases)
- Instrument identity and calibration printed on the monitoring report (serial number, calibration date, sensor check, battery level) — [Lismore 2022 reports](https://www.lismore.nsw.gov.au/files/assets/public/v/1/5.-council/9.-northern-rivers-quarry/redacted-2022-blast-monitoring-reports-website.pdf) [letto]
- "No Trigger" reports exist as a distinct document: a monitor that did not trigger is reported with its trigger threshold ("Less than 0.900 mm/s") rather than as zero — same source [letto]; Strayos added a "No Trigger" option to seismograph readings [letto] — [Strayos releases](https://help.strayos.com/portal/en/kb/articles/welcome-to-strayos-product-releases)

### Inferences
- [dedotto] The "no trigger" practice is notable: the sample report states the trigger level and writes "Less than 0.900 mm/s", i.e. a bound, not a measured zero.
- [dedotto] "Stemming photos" as a report element were not found in any product; the nearest are Strayos's attached images/videos.

### Gaps
- QR codes: not found anywhere. Absence in the sources read is not proof of absence in the products (Orica KB unreadable).
- Whether Paradigm heatmaps, BlastMap cost tables or SHOTPlus EBS reports appear in a printed deliverable vs only on screen is not documented.

---

## Q3. How are as-designed vs as-loaded vs as-fired versions distinguished?

### Takeaway
The clearest public model is Orica SHOTPlus's three **hole modes** — **Design** → **Updated Design** (a field measurement exists, loading rules recomputed on it) → **Actual** (actual loading recorded) — with a comparison view (updated design vs actual by default, toggle to original design), plus a recent visual indicator for the states. Datamine and Maptek keep **design and as-built as parallel tables** and a **charge reconciliation report**. "As-fired" is mostly represented by **timing/EBS data and post-blast monitoring**, not by a third version of the loading sheet.

### Cited Findings
- SHOTPlus **Design**: default; a hole "will remain in Design mode until a measurement (e.g. actual length, temperature, diameter, collar location, toe location, wet state, amount of water, strata intercept etc.) is recorded against it" [seconda mano] — [Hole Modes – Design, Updated Design, Actual](https://support.blastiq.com/hc/en-us/articles/4405684208793-Hole-Modes-Design-Updated-Design-Actual)
- **Updated Design**: the hole "has had a recorded measurement against it"; loading rules are then "based upon the measurements recorded against a hole where present, and design information where no measurements have been recorded" [seconda mano] — same source
- **Actual**: "Actual loading information has been recorded against the blasthole" [seconda mano] — same source
- Hole Table shows design, updated design and actual loading; default comparison is updated design vs actual, toggle to original design [seconda mano] — [Hole Table](https://support.blastiq.com/hc/en-us/articles/360042881694-Hole-Table)
- SHOTPlus 6.13.1 removed "Actual" terminology that "was previously mixed and used for data sourced from a drill or captured through a field measurement" [seconda mano] — [6.13.1 SHOTPlus Release Notes](https://support.blastiq.com/hc/en-us/articles/16082291965721-6-13-1-SHOTPlus-Release-Notes); 6.23.5 beta added "a visual indicator system to clearly differentiate between the states of blastholes, such as design, adjusted design, and actuals" [seconda mano] — [6.23.5 SHOTPlus Beta Release Notes](https://support.blastiq.com/hc/en-us/articles/46598473061913-6-23-5-SHOTPlus-Beta-Release-Notes)
- BlastIQ Insights compares actual loading weight with "the latest adjusted loading design"; a known pitfall: actual vs design volume differs greatly when holes were designed at a default 0 m elevation instead of the bench surface [seconda mano] — [Loading Weight Dashboard](https://support.blastiq.com/hc/en-us/articles/4426914009881-BlastIQ-Insights-Loading-Weight-Dashboard); [Why is my Actual Blast Volume greatly different…](https://support.blastiq.com/hc/en-us/articles/6457760941465-BlastIQ-Insights-Why-is-my-Actual-Blast-Volume-greatly-different-from-the-Design-Blast-Volume)
- DataBlast: separate "Hole deck design" and "Hole deck as-built" tables; as-built values carry **who/what/when/how reliable** per value (CeilingOperator, CeilingEquipment, CeilingTimestamp, CeilingReliability; LoadOperator, LoadEquipment, LoadTimestamp) [letto] — [DataBlast data dictionary](https://docs.dataminesoftware.com/DataBlast/Pro/2.14/Q-Appendix/Data-Dictionary-Charge-Sheet.htm)
- BlastLogic **Charge Reconciliation** "compares the charge plan of each hole in a blast with the actual": cover page with products used, then "a hole by hole breakdown of the charging data", printable/PDF [letto] — [BlastLogic charging report](https://help.maptek.com/blastlogic/2024/topics/menus-and-tools/charging/charging-report.htm)
- Paradigm: "as-designed minimum burden heatmap", "Update as-drilled diagram using GPS", "Recheck minimum burden after drilling" [letto] — [Paradigm brochure](https://austinpowder.com/wp-content/uploads/2024/08/Paradigm-Brochure.pdf)
- BME: costs/quantities "based on actual drilling and explosive loading information"; charge and timing "based on actual hole locations"; Xplolog data compared with planned values [letto/seconda mano] — [BME BlastMap Surface](https://bme.co.za/tds/blastmap-surface/); [Mining Weekly 2020](https://www.miningweekly.com/article/blast-planning-taken-to-new-heights-2020-04-13)
- Strayos: "Drill QA/QC Report" to "Compare planned versus drilled holes" (Sep 2026); Boretrak page in the shot report [letto] — [Strayos releases](https://help.strayos.com/portal/en/kb/articles/welcome-to-strayos-product-releases)

### Inferences
- [dedotto] Industry practice distinguishes versions by **hole state/mode per hole** (SHOTPlus) or by **parallel design/as-built columns** (DataBlast), not by issuing three separate documents. The printed artefacts are typed by purpose: design report / pre-blast plan (before), loading sheet (for the crew, with write-in space), reconciliation or shot report (after), monitoring report (after firing).
- [dedotto] The SHOTPlus 6.13.1 terminology change shows a real pitfall: "Actual" was used for both drilled/measured data and loaded data, and Orica split the vocabulary. A design → updated design → loaded sequence needs distinct names for "measured hole" and "loaded hole".
- [dedotto] "As-fired" (actual firing times, misfires) is not documented in any public report layout found; it lives in EBS/logger data (SHOTPlus UG "EBS reports", BME AXXIS, Austin/Enaex loggers) and in monitoring reports.

### Gaps
- No public example shows how a printed report visually marks a hole as design/updated/actual (colour, symbol, column).
- No source describes an "as-fired" section (actual detonation times, misfires) in a printed shot report.

---

## Summary table: field → products that show it in a printed/exported report

Legend: ✔ = documented [letto]; (✔) = documented [seconda mano]; ~ = capability exists but not documented as a printed field; — = nothing found (NOT proof of absence). "Monitoring" = the Instantel event report and contractor summary from the real sample.

| Field / element | SHOTPlus (Orica) | BlastIQ | Dyno Nobel Fire/ESR | MAXAM RIOBLAST | Austin Paradigm/GBR | BME BlastMap | O-Pitblast | Kirra | Strayos | Monitoring (Instantel sample) | Comparators: DataBlast / BlastLogic |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Header: title/blast id, site/mine, customer, author, date | (✔) Blast Header Information | — | — | — | — | — | — | ~ templates | ✔ General information | ✔ customer, date, blast no. | ✔ BlastLogic "Area of mine" on cover |
| Logo / title block | (✔) | — | — | — | — | — | — | ~ | ~ editable title | ✔ contractor logo | — |
| Hole count / pattern summary | (✔) summary block | (✔) holes per state (UG) | — | — | — | ~ quantities | — | ✔ pattern summaries | ~ blast summary | — | ✔ DataBlast pattern aggregates |
| Hole depth/length, diameter | (✔) Hole Table / deck measurements | — | ~ (app inputs) | — | ~ heatmaps | — | (✔) O-PitApp fields | ✔ per-hole tables | ✔ hole labels (length, depth, incl., azimuth) | — | ✔ DataBlast avg depth, deck lengths |
| Burden / spacing | (✔) ring burden (UG) | — | — | — | ~ min-burden heatmap | — | — | — | ✔ Burden Report page | — | — |
| Subdrill | — | — | — | — | — | — | — | — | — | — | — |
| Stemming | (✔) deck data | — | — | — | — | — | (✔) stemming height (app) | ✔ decks | ~ | — | ✔ BlastLogic stemming tolerance |
| Per-deck product, mass, length, primers | (✔) Load sheet / All Hole Loading | ~ | ~ | ~ density profile per layer | — | ~ deck loading | — | ✔ | ✔ hole loading | — | ✔ DataBlast design + as-built |
| Product totals / blast usage | (✔) | (✔) loading quantities | — | — | — | ✔ quantities | — | ✔ product breakdowns | ✔ products | — | ✔ both |
| Volume | (✔) volume calculations | (✔) design vs actual volume | — | — | — | — | — | — | ✔ Shot Volume Report | — | ✔ DataBlast |
| Powder factor | (✔) | — | — | — | ~ heatmap | — | — | ~ | ✔ incl. loading sheet | — | ✔ DataBlast |
| MIC / max charge per delay | (✔) UG blast outcomes | — | — | — | — | — | — | — | — | — | — |
| Timing: per-hole firing time / sequence | (✔) firing times, EBS reports | — | ~ (ViewShot) | ~ timing config | ~ firing-time heatmap | ~ timing design | — | — | ✔ timing table + timing visuals | — | — |
| Plan view / hole diagrams | (✔) plans | — | — | — | — | — | — | ✔ map views | ✔ Drill Plan View, hole diagrams | — | — |
| Exclusion zone / flyrock | (✔) Exclusion Area report | — | — | ~ safety zones (X-BLASTERGUIDE) | ~ flyrock prediction | — | — | — | ✔ (incl. KML) | — | — |
| Monitoring points / predicted PPV & airblast | — | — | — | — | ~ PPV/overpressure prediction | — | ~ vibration prediction | — | ✔ monitor locations, prediction report | — | — |
| Measured PPV/airblast, frequency, PVS | — | — | — | — | — | — | — | — | ✔ seismograph data, Vector Sum PPV | ✔ per axis + PSPL + PVS + chart | — |
| Limits / standard cited | — | — | ~ "regulatory requirements" | — | ~ "compliance" | — | — | — | ✔ permit details | ✔ EPL limits, AS 2187.2 | — |
| Weather | — | — | — | — | — | — | — | — | ✔ auto-filled | — | — |
| Photos / videos | — | — | — | — | — | — | — | — | ✔ hyperlinks | — | — |
| Costs / energy | — | — | — | — | — | ✔ | — | — | — | — | — |
| Design vs actual comparison | (✔) hole modes, Hole Table | (✔) loading weight compliance | — | — | ✔ as-designed/as-drilled | ✔ actual drilling/loading | ✔ deviations (Analytics) | — | ✔ planned vs drilled | — | ✔ reconciliation; parallel tables |
| Crew write-in / tolerances | — | — | — | — | — | — | — | — | — | — | ✔ DataBlast write-in; BlastLogic tolerances |
| Instrument id & calibration | — | — | — | — | — | — | — | — | — | ✔ serial, calibration, sensor check | — |
| Sign-off / completion | — | — | — | — | — | — | — | — | ✔ "Mark as Complete" | ✔ name & signature + date | — |
| QR code | — | — | — | — | — | — | — | — | — | — | — |
| Multilingual output | — | — | — | — | (✔) GBR | — | — | — | — | — | — |
