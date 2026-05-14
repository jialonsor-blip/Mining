// ============================================================================
// JUNIOR MINING TRACKER — COMPANY DATABASE
// Last manual update: May 10, 2026
// Source: Junior Mining Pro thesis document + public filings/press releases
// All prices fetched live via Yahoo Finance proxy at runtime.
// ============================================================================

window.COMPANIES = [
  // ===========================================================================
  // PUBLIC PICKS
  // ===========================================================================
  {
    id: "fomo",
    name: "Formation Metals Inc.",
    ticker: "FOMO.V",
    tickerOTC: "FOMTF",
    yahooSymbol: "FOMO.V",
    tier: "public",
    status: "Accumulating",
    statusLevel: "buy",
    accumulateUnder: 0.40,
    sector: "Gold",
    region: "Quebec, Abitibi Belt",
    stage: "Exploration / Drilling",
    lastNote: "March 13, 2026",
    thesis: `Acquired a 4,400-hectare Abitibi gold project with an 871,000 oz historical resource during the 2024 bear market at a fraction of replacement value. With $12.1M in working capital and zero debt, executing a fully funded 30,000m Phase 1 drill program with two rigs across an 8km corridor. Recent results confirm a bulk-tonnage open-pit target: N2-25-008 returned 0.95 g/t Au over 61.1m including 1.68 g/t over 26.5m. Only 1.5km of the northern corridor has been drilled historically — over 6km of strike remains. Real potential to define up to 2 million ounces of near-surface gold. Sits on the Casa Berardi mine trend where Orezone just paid $593M for Casa Berardi from Hecla. Maiden MRE slated for Q3. Catalyst pipeline stacked.`,
    productionLevel: "Pre-resource. Maiden NI 43-101 MRE targeted Q3 2026.",
    keyCatalysts: [
      "Maiden NI 43-101 MRE — Q3 2026",
      "Phase 1 30,000m fully funded; expanding to 50,000m on $15M raise (closed April 30)",
      "20+ holes pending assays as of last update",
      "Roger Rosmus (Goliath CEO, $385M cap) on Advisory Board"
    ],
    latestNews: [
      { date: "Apr 30, 2026", text: "$15M private placement fully allocated; 2026 drill program expanding to 50,000m" },
      { date: "Apr 7, 2026", text: "Investor webinar: Phase 1 results, 39 holes pending assays, third rig coming" },
      { date: "Feb 19, 2026", text: "Roger Rosmus appointed founding member of Advisory Board" }
    ],
    management: [
      {
        name: "Deepak Varshney, P.Geo.",
        role: "President, CEO & Director",
        bio: "Geologist with 10+ years of exploration and mining-company management experience. Part of the Varshney Family Office; has raised over CAD $40M for exploration projects. Background includes work at Doubleview Gold Corp.",
        flags: []
      },
      {
        name: "Khalid Naeem",
        role: "Chief Financial Officer",
        bio: "CPA with 18 years of experience in finance and commodities sectors.",
        flags: []
      },
      {
        name: "Michael Dehn",
        role: "Director (appointed 2026)",
        bio: "Geologist and mining manager. Eleven-year tenure as Senior Geologist at Goldcorp Inc. (now Newmont). Currently Executive Chairman of Total Metals Corp. and Mayor of the Town of Erin, Ontario. Brings Archean lode-gold and capital markets experience.",
        flags: []
      },
      {
        name: "Roger Rosmus (Advisory Board)",
        role: "Founding Advisor (since Feb 2026)",
        bio: "Founder/CEO of Goliath Resources (TSXV: GOT, ~$378M cap), which has run +1,608% under his leadership since Oct 2020. Founded Aberdeen Capital Markets, 25+ years investment banking, 30+ M&A transactions. MBA from Ivey, Western Ontario.",
        flags: ["Past director: Lamelee Iron Ore (2011-13), Key Gold Holding (2011-12), SilverBirch (2008) — none became producing mines."]
      }
    ]
  },
  {
    id: "goh",
    name: "GoldHaven Resources Corp.",
    ticker: "GOH.CN",
    tickerOTC: "GHVNF",
    yahooSymbol: "GOH.CN",
    tier: "public",
    status: "Accumulating",
    statusLevel: "buy",
    accumulateUnder: 0.27,
    sector: "Polymetallic / Critical Minerals",
    region: "BC (Cassiar) + Brazil",
    stage: "Pre-drill at flagship",
    lastNote: "April 2, 2026",
    thesis: `Dual-catalyst explorer with 37,200+ hectares at the district-scale Magno polymetallic project in BC's Cassiar district, between Coeur Mining ($15.8B USD) and Cassiar Gold ($53M). NI 43-101 confirms a large, zoned, intrusion-driven system: porphyry Cu-Au at depth, carbonate replacement Ag-Pb-Zn in middle, tungsten skarn on fringes. Surface samples: 334 ppm indium (district record), up to 2,370 g/t Ag with 20%+ Pb and 19.25% Zn, tungsten to 6,550 ppm. $2M flow-through at $0.265 with no warrants — pure exploration capital, no overhang. Drill permit submitted, airborne mag survey planned, 3D model in build. Magno has never been drilled — that changes this year. At Copecal in Brazil, completed 9-hole maiden program; West target became priority with widespread saprolite + bedrock gold anomalism. Phase 2 planned mid-Q2 2026.`,
    productionLevel: "Exploration. No resource yet.",
    keyCatalysts: [
      "Drill permit (3 priority zones at Magno)",
      "Airborne magnetic survey + 3D model — 2026",
      "Copecal Phase 2 drilling — mid-Q2 2026",
      "First-ever drilling on Magno"
    ],
    latestNews: [
      { date: "Feb 27, 2026", text: "Magno expanded to 37,204 hectares; bismuth-tellurium pathfinders now confirmed" },
      { date: "Dec 8, 2025", text: "Acquired Brian Scott claims (811 ha) within Magno project area" },
      { date: "Sep 16, 2025", text: "2025 summer programs at Magno (354 samples) and Three Guardsmen (126 samples) complete" }
    ],
    management: [
      {
        name: "Robert (Rob) Birmingham",
        role: "President & CEO (since June 2025)",
        bio: "15+ years capital markets, focus on corporate development, M&A, go-public transactions, capital raising. Replaced interim CEO Chris Cooper, who remains on the board.",
        flags: ["Recent appointment — limited operating-CEO track record at junior miners to evaluate."]
      },
      {
        name: "Chris Cooper",
        role: "Director (former interim CEO)",
        bio: "Junior mining executive; served as interim President & CEO before Birmingham appointment.",
        flags: []
      },
      {
        name: "Michael Garagan",
        role: "Head Geologist",
        bio: "Lead exploration geologist driving the Magno field program.",
        flags: []
      },
      {
        name: "Jonathan Victor Hill",
        role: "Brazil Country Manager",
        bio: "Brazil-based geologist managing Copecal Project operations.",
        flags: []
      }
    ]
  },
  {
    id: "stmn",
    name: "UraniumX Discovery Corp.",
    ticker: "STMN.CN",
    tickerOTC: "STMXF",
    yahooSymbol: "STMN.CN",
    tier: "public",
    status: "Accumulating",
    statusLevel: "buy",
    accumulateUnder: 0.16,
    sector: "Uranium",
    region: "Athabasca Basin, Saskatchewan",
    stage: "Drill-ready (mid-May 2026)",
    lastNote: "May 7, 2026",
    thesis: `Three uranium properties totaling 33,000+ hectares across the Athabasca Basin with a technical roster you'd expect at a $500M producer. Murphy Lake sits in the hottest uranium corridor on Earth: 5km south of IsoEnergy's Hurricane (48.6M lbs at 34.5%), 3km from Cosa's Murphy Lake North (sent Cosa to $80M cap), 4km from Cameco's La Rocque Lake. Just-completed MLEM extended Murphy Lake conductors by 1.45km, connecting two key historic uranium intersections that previous operators under-explored. Drilling commences mid-May 2026, fully funded with $5.3M cash including $2.1M flow-through. Zoo Bay (19,850 ha) being optioned to Pond Technologies for 16M shares + $350K + $4.5M carried exploration. EV ~$7M for ground surrounded by world-class discoveries with the team that found several of them about to put drills in the ground.`,
    productionLevel: "Exploration. Drilling commences May 2026.",
    keyCatalysts: [
      "Maiden Murphy Lake drill program — mid-May 2026 (binary catalyst)",
      "MLEM survey extended conductors by 1.45km",
      "Pond Technologies option deal at Zoo Bay (concentrates capital on flagship)"
    ],
    latestNews: [
      { date: "May 2026", text: "Drilling at Murphy Lake commences mid-May" },
      { date: "Mar 18, 2026", text: "Ground geophysical survey underway at Murphy Lake" },
      { date: "Jan 14, 2026", text: "Vincent Martin (former Orano Canada CEO) appointed Strategic Advisor" }
    ],
    management: [
      {
        name: "Esen Boldkhuu",
        role: "Chief Executive Officer",
        bio: "CEO of UraniumX Discovery Corp. (formerly Stearman Resources before Sept 2025 rebrand). Limited public profile beyond UraniumX.",
        flags: ["Recent rebrand from Stearman Resources; track record at this CEO seat is short."]
      },
      {
        name: "Ken Wheatley, P.Geo., M.Sc.",
        role: "Director of Exploration & Chief Geologist",
        bio: "47 years of Athabasca Basin experience. Started uranium exploration in the 1980s with Amok Ltd. and Uranerz Exploration. Credited with discovery of 8 uranium deposits, 4 of which became producing mines including McArthur River and Cigar Lake. Discovered BV and P-Patch occurrences at Key Lake.",
        flags: []
      },
      {
        name: "Vincent Martin",
        role: "Strategic Advisor (since Jan 2026)",
        bio: "Former CEO of Orano Canada (the Canadian operating arm of French uranium giant Orano). 37 years of global uranium operations experience.",
        flags: []
      },
      {
        name: "Dr. Yuanming Pan",
        role: "Technical Advisor",
        bio: "Leading academic authority on Athabasca unconformity-style uranium systems. 30+ years researching uranium deposit formation at the University of Saskatchewan.",
        flags: []
      },
      {
        name: "Matthew Schwab",
        role: "Director",
        bio: "Member of the Arrow deposit discovery team. Was involved in the Roughrider sale to Rio Tinto for $654M.",
        flags: []
      }
    ]
  },
  {
    id: "kcli",
    name: "American Critical Minerals Corp.",
    ticker: "KCLI.CN",
    tickerOTC: "APCOF",
    yahooSymbol: "KCLI.CN",
    tier: "public",
    status: "Accumulating",
    statusLevel: "buy",
    accumulateUnder: 0.30,
    sector: "Potash / Lithium / Bromine",
    region: "Utah, Paradox Basin",
    stage: "Pre-drill (Q3 2026 mob)",
    lastNote: "April 27, 2026",
    thesis: `Triple critical-mineral exposure (potash, lithium, bromine) from proven brine systems in Utah's Paradox Basin, between Intrepid Potash (50+ years production) and Anson Resources (DFS complete, Koch DLE, LG Energy offtake). NI 43-101 exploration targets: 500-950 Mt potash @ 19-29% eKCl, 0.6-1.7 Mt LCE @ 91-152 ppm Li, 3.3-9.1 Mt bromine @ 2,647-4,412 ppm. Historic data from 33 oil & gas wells validates the geology before a single hole. RESPEC engaged (39 prior Paradox programs). Up to 2 holes Q3 2026, 45 days each, ~9,000 ft. SITLA holes fully permitted/bonded; BLM holes authorized. Red Cloud initiated coverage Apr 24 calling first drill results "the primary catalyst for rerating." Textbook accumulation window: institutional-grade brownfield at greenfield valuation.`,
    productionLevel: "Pre-drill. Maiden drill program mobilizes Q3 2026.",
    keyCatalysts: [
      "Maiden drill program — Q3 2026 mobilization (primary rerate)",
      "RESPEC managing program (39 Paradox programs of experience)",
      "Red Cloud Securities initiated coverage Apr 24, 2026"
    ],
    latestNews: [
      { date: "Apr 27, 2026", text: "Major management restructuring: Pekeski to operational CEO, Clarke to Executive Chairman" },
      { date: "Apr 24, 2026", text: "Red Cloud Securities initiates coverage" },
      { date: "Nov 4, 2025", text: "Dean Pekeski appointed Senior Advisor (later promoted to CEO)" }
    ],
    management: [
      {
        name: "Dean Pekeski, P.Geo.",
        role: "CEO, President & Director (since April 2026)",
        bio: "33+ years in mining, 17+ years focused on potash. Started 1996-2008 at Rio Tinto Exploration (base metals & diamonds across Canada, Southern Africa, India; led discovery of Bunder kimberlites). EVP of Western Potash 2008-2015 — led Milestone Potash Solution Mining Project from discovery through PFS, FS, permitting, financing. Since 2016, CEO/Director of Peak Minerals — Sevier Playa SOP brine project in Utah (construction-ready). Has raised >US$120M.",
        flags: ["Milestone Potash, while permitted and financed under Pekeski, has been reported '80% complete' for years and never reached production — Western Potash effectively stalled the project. Investors should weigh whether the Pekeski playbook produces a built mine or another well-permitted asset that struggles to find construction capital."]
      },
      {
        name: "Simon Clarke",
        role: "Executive Chairman (former CEO)",
        bio: "Moved from CEO to Executive Chairman in April 2026 to focus on capital markets, institutional positioning, and shareholder relations. Prior CEO of the company through SPAC predecessor and rebrand.",
        flags: []
      },
      {
        name: "Kenneth Taylor",
        role: "Strategic Adviser",
        bio: "12 years at Intrepid Potash including VP Business Development. CFO at Redmond Minerals. Solution mining and Utah industry expertise.",
        flags: []
      },
      {
        name: "Eric Miller",
        role: "Strategic Adviser",
        bio: "President, Rideau Potomac Strategy Group. Two decades at intersection of government and business across 40+ countries. Canada's first ISED rep in the United States. Global Fellow at the Woodrow Wilson Center.",
        flags: []
      }
    ]
  },
  {
    id: "aume",
    name: "Auriginal Mining Corp.",
    ticker: "AUME.V",
    tickerOTC: "KTRXF",
    yahooSymbol: "AUME.V",
    tier: "public",
    status: "Holding",
    statusLevel: "hold",
    sector: "Copper / Gold / VMS",
    region: "Quebec, Chibougamau",
    stage: "Active drilling",
    lastNote: "March 13, 2026",
    thesis: `CEO Peter Cashin originally drilled the Roger project in Chibougamau in 1985 and is now reinterpreting 58,000m of historical drilling through modern VMS science. Cashin: based on regional rock value of C$200-250/tonne, could target C$1.5-2.5B in in-situ metals if 5-10 Mt economic ore is defined. New interpretation: the historical Au-Cu deposit may sit below a deeper Au-rich VMS system. A continuous sulphide-bearing marker horizon traced 1.5km in volcanics with strong similarities to Agnico Eagle's LaRonde. Downhole EM on 9 historical holes identified multiple strong off-hole conductors directly below the deepest drilling. Permits in hand; 5,200m diamond drill program commenced March 5 — first campaign designed specifically to test the VMS interpretation. $4.8M raised on top of $3.4M treasury.`,
    productionLevel: "Exploration. Active 5,200m diamond drill program.",
    keyCatalysts: [
      "5,200m drill program (commenced Mar 5, 2026)",
      "Borehole EM in every hole to vector toward VMS core",
      "Test of new VMS interpretation under historical deposit"
    ],
    latestNews: [
      { date: "Mar 25, 2026", text: "5,200m diamond drilling commenced on Roger property" },
      { date: "Feb 10, 2026", text: "All work permits received, drill site prep underway" },
      { date: "Jan 15, 2026", text: "3D Leapfrog model identifies new mineralization targets" }
    ],
    management: [
      {
        name: "Peter Cashin, P.Geo.",
        role: "Chief Executive Officer",
        bio: "40 years exploration/development experience. Originally drilled the Roger project himself in the mid-1980s, took it underground (built a ramp). 2010 Quebec Prospector of the Year. Track record of discoveries: Strange Lake & Crater Lake (REE/Scandium), Troilus VMS (Zn-Ag), Casa Berardi satellite (Au) discoveries.",
        flags: []
      },
      {
        name: "Stephen Stewart",
        role: "Chairman",
        bio: "Chairman; part of the Ore Group (Orecap, XXIX Metal hold ~40% combined). Also active with Young Mining Professionals (YMP).",
        flags: []
      },
      {
        name: "Joel Friedman",
        role: "Chief Financial Officer",
        bio: "CFO of Auriginal; part of the Ore Group back-office.",
        flags: []
      },
      {
        name: "Charles Beaudry, P.Geo.",
        role: "Director / Qualified Person",
        bio: "Director and the company's NI 43-101 Qualified Person reviewing technical disclosures.",
        flags: []
      }
    ]
  },
  {
    id: "salt",
    name: "Atlas Salt Inc.",
    ticker: "SALT.V",
    tickerOTC: "SALQF",
    yahooSymbol: "SALT.V",
    tier: "public",
    status: "Holding",
    statusLevel: "hold",
    sector: "Salt",
    region: "Newfoundland",
    stage: "Construction site prep",
    lastNote: "March 13, 2026",
    thesis: `Canada's largest undeveloped salt deposit — 10 billion tonnes — now in active site preparation after fulfilling all environmental assessment conditions and executing a benefits agreement with the Province of Newfoundland and Labrador. Land clearing and grubbing underway at the Great Atlantic project near St. George's, establishing the mine site footprint. Drift mine design (vs vertical shaft at competitors) due to shallow, high-grade, homogeneous, thick deposit — translates to lower capex and shorter timelines. Hatch Ltd. signed as lead engineer. Debt financing underway with Endeavour Financial. Targeting 2030 first production into a $36B global market. Construction-stage story now physically breaking ground.`,
    productionLevel: "Pre-construction. First production targeted 2030.",
    keyCatalysts: [
      "Construction financing close (~$350-500M needed)",
      "Site clearing/grubbing now underway",
      "Hatch Ltd. as lead engineer",
      "$920M NPV vs current ~$69M EV — value gap is the thesis"
    ],
    latestNews: [
      { date: "Late 2025 / Early 2026", text: "Land clearing and grubbing underway; Endeavour Financial leading debt arrangement" },
      { date: "Jun 2025", text: "Nolan Peterson appointed CEO; Jeffrey Kilborn appointed CFO" }
    ],
    management: [
      {
        name: "Nolan Peterson, P.Eng., MBA, CFA, PMP",
        role: "Chief Executive Officer (since June 2025)",
        bio: "20+ years in mining: development, operations, finance. Senior leader on three major construction-phase mines: New Afton ($750M), Rainy River ($1B), Hope Bay ($250M). Project work with Barrick, Newmont, Rio Tinto, QuadraFNX. Held senior FP&A roles at New Gold and TMAC.",
        flags: ["Most recently CEO/President of World Copper Corp. (2021-2023). Completed merger with Cardero Resources and advanced Escalones (Chile) and Zonia (Arizona) projects, but neither reached production under his tenure — World Copper is now a small-cap continuing development rather than a producer."]
      },
      {
        name: "Jeffrey Kilborn",
        role: "Chief Financial Officer (since June 2025)",
        bio: "Investment banking and capital markets background; brought in to address previous management's market-communication weakness.",
        flags: []
      },
      {
        name: "Patrick Laracy",
        role: "Chairman",
        bio: "Chairman of the Board; long-tenured Atlas Salt director who oversaw the project through feasibility and EA.",
        flags: ["Stock fell from peak ~$4 (COVID era) to $0.69 levels under prior management — Laracy himself acknowledged 'we did not market the story well enough.'"]
      }
    ]
  },
  {
    id: "kldc",
    name: "Kirkland Lake Discoveries Corp.",
    ticker: "KLDC.V",
    tickerOTC: "KLKLF",
    yahooSymbol: "KLDC.V",
    tier: "public",
    status: "Holding",
    statusLevel: "hold",
    sector: "Gold",
    region: "Ontario, Kirkland Lake camp",
    stage: "Active drilling (3 areas)",
    lastNote: "April 2, 2026",
    thesis: `400 sq km in Ontario's Kirkland Lake gold camp — the largest consolidated land package in camp history. $10M raise backed by Eric Sprott, Rob McEwen, and Crescat Capital funds a 25,000m drill program with 2 rigs running 24/7 along a 17km contact corridor — over 10,000m complete. Wolverine Bend step-outs are hitting tens-of-metres of intense brick-red potassic-hematite alteration expanding from 100m to 240m+ downhole, with structurally focused quartz veining — textbook Young-Davidson signature (5M+ oz). Winnie Lake shows 74% IRGS vector signatures, vectoring toward higher-grade core. First-pass at Sharp identified a brand new 65m-thick sulphide horizon. Drilling now started at past-producing Mirado (442k oz historical, 10.6 Mt at 1.29 g/t Au) for the first time in over a decade. Assays moved to Paragon Geochemical (Chrysos PhotonAssay). 38 holes pending.`,
    productionLevel: "Exploration. 25,000m program; 15,000m remaining.",
    keyCatalysts: [
      "38+ pending assays across three project areas",
      "Mirado depth/strike extensions (442k oz historical resource)",
      "$215K non-dilutive Ontario OJEP funding",
      "Eric Sprott, Rob McEwen, Crescat Capital backing"
    ],
    latestNews: [
      { date: "2026", text: "Drilling commenced at Mirado (442k oz historical resource)" },
      { date: "Sep 23, 2025", text: "$7M raise announced with $6M lead orders from Sprott, McEwen, Crescat (later upsized to ~$10M)" }
    ],
    management: [
      {
        name: "Stefan Sklepowicz",
        role: "Chief Executive Officer",
        bio: "Has steered KLDC through consolidation of the Kirkland Lake camp's largest land package and assembled the Sprott/McEwen/Crescat investor backing.",
        flags: ["Limited prior CEO history at large-cap miners; track record largely tied to KLDC itself."]
      }
    ]
  },
  {
    id: "pex",
    name: "Pacific Ridge Exploration",
    ticker: "PEX.V",
    tickerOTC: "PEXZF",
    yahooSymbol: "PEX.V",
    tier: "public",
    status: "Holding",
    statusLevel: "hold",
    sector: "Copper / Gold",
    region: "BC, Quesnel Trough",
    stage: "Resource definition + drilling",
    lastNote: "Document last update",
    thesis: `RDP copper-gold project sits adjacent to Amarc's AuRORA discovery, with drill hole RDP-22-005 returning 107.2m of 1.39% CuEq — one of BC's strongest porphyry intercepts. RDP-25-011 (2025) was even better: 112.2m of 1.35% CuEq within 405m of 0.71% CuEq. Antofagasta spent two years and $3M evaluating this property before their option expired, handing PEX a fully de-risked dataset. Inaugural Kliyul resource estimate now at 334.1 Mt @ 0.33% CuEq (2.42 Bn lbs CuEq). Sub-$10M market cap in a red-hot BC copper district, and now part of the Fiore Group umbrella.`,
    productionLevel: "Exploration. Initial Kliyul MRE: 334 Mt @ 0.33% CuEq.",
    keyCatalysts: [
      "Drilling at RDP Day target",
      "Resource expansion at Kliyul KMZ",
      "Fiore Group strategic partnership"
    ],
    latestNews: [
      { date: "Dec 16, 2025", text: "Exploration agreements signed with Takla Nation for Kliyul and RDP" },
      { date: "Oct 16, 2025", text: "RDP-25-011 returns 112.2m of 1.35% CuEq — best intercept ever at RDP" },
      { date: "Aug 18, 2025", text: "Up to C$4M brokered placement (Red Cloud) for RDP and Kliyul drilling" }
    ],
    management: [
      {
        name: "Blaine Monaghan",
        role: "President & CEO",
        bio: "Active investor relations and operational leader; brought Antofagasta in as RDP partner (2-year, $3M evaluation), and re-acquired 100% post-option expiry. Now operating under Fiore Group umbrella.",
        flags: []
      },
      {
        name: "Gerald Carlson",
        role: "Executive Chairman",
        bio: "Senior board oversight; experienced BC mining industry hand.",
        flags: []
      },
      {
        name: "C. Paul Jago",
        role: "Chief Geologist",
        bio: "Long-tenured chief geologist driving porphyry interpretation across PEX's BC portfolio.",
        flags: []
      }
    ]
  },
  {
    id: "ucu",
    name: "UCore Rare Metals Inc.",
    ticker: "UCU.V",
    tickerOTC: "UURAF",
    yahooSymbol: "UCU.V",
    tier: "public",
    status: "Holding",
    statusLevel: "hold",
    sector: "Rare Earth Refining",
    region: "Louisiana SMC + Kingston demo",
    stage: "Phase 2 commercial commissioning",
    lastNote: "March 13, 2026",
    thesis: `Was JMP's biggest 2025 winner at +1,088% in 92 days. Now a $680M company. Proprietary RapidSX separation technology — first Western-aligned REE refining platform built without Chinese equipment or technology transfer. Backed by $22.4M USD agreement with US Department of War. Phase 1 complete: 6,000+ hours commercial-scale demo, 25,000+ samples proving RapidSX matches conventional separation chemistry at 2-4x faster, smaller footprint, lower capex. Phase 2 underway with first commercial-scale machine targeting mid-2026 install at Louisiana SMC. China's April 2025 export controls on 7 heavy REEs have blown open massive pricing gap: dysprosium $200/kg inside China vs $1,000/kg outside; terbium $900 vs $4,500. DoD now soliciting samarium and gadolinium domestic production. Defence procurement restrictions on covered magnets tighten Jan 1, 2027. No longer speculative tech — first-mover refining strategy positioned to capture China-vs-West pricing margin.`,
    productionLevel: "Pre-commercial. First production at Louisiana SMC mid-2026.",
    keyCatalysts: [
      "First commercial-scale RapidSX machine installation — mid-2026",
      "DoD samarium/gadolinium contracts coming",
      "Defence procurement restrictions tighten Jan 1, 2027"
    ],
    latestNews: [
      { date: "Feb 17, 2026", text: "Phase 1 final report submitted to U.S. DoW; Phase 2 underway" },
      { date: "Sep 16, 2025", text: "Strategic partnership with Metallium Limited (FJH technology integration)" },
      { date: "May 14, 2025", text: "$18.4M USD additional DoD funding for Louisiana SMC" }
    ],
    management: [
      {
        name: "Pat Ryan, P.Eng.",
        role: "Chairman & CEO",
        bio: "B.Eng. Dalhousie. Founder of Neocon International (multi-million-dollar automotive OEM design and lean manufacturing, customers Honda, GM, Nissan/Renault — Toyota Platinum Quality Alliance Award 2016). Director of Ucore since 2014, then took CEO role. APENS Award recipient (Nova Scotia engineers).",
        flags: ["Prior to becoming CEO, Ryan's background was in automotive lightweighting — not mining or rare earth chemistry. Heavy reliance on Innovation Metals Corp (acquired by Ucore) for the actual RapidSX technical pedigree."]
      },
      {
        name: "Peter Manuel",
        role: "Vice President & CFO (12+ years)",
        bio: "Long-tenured CFO at Ucore; carried the company through 12 years of pivots from the Bokan Mountain heavy REE deposit (Alaska) into the current refining-tech focus.",
        flags: ["Bokan Mountain — Ucore's original flagship — never advanced to construction; the company's entire thesis pivoted to processing, which is now paying off but represents a major prior-strategy pivot."]
      }
    ]
  },
  {
    id: "nom",
    name: "Norsemont Mining Inc.",
    ticker: "NOM.CN",
    tickerOTC: "NRRSF",
    yahooSymbol: "NOM.CN",
    tier: "public",
    status: "Holding",
    statusLevel: "hold",
    sector: "Gold / Silver / Copper",
    region: "Northern Chile",
    stage: "Phase 3 drilling",
    lastNote: "April 2, 2026",
    thesis: `Choquelimpie in northern Chile was the country's third-largest gold producer under Shell, which extracted 380,000 oz before walking away — leaving behind $150-175M in infrastructure including a 3,000 tpd mill, power, water, and permits. Indicated resource of 1,731,000 oz Au and 33,233,000 oz Ag, plus 446,000 oz Au and 7,219,000 oz Ag inferred (~2.74M oz AuEq total), covers only the first 70m of a system with intercepts like 35m of 32.2 g/t Au never drilled deeper. $6M raise backed by Rob McEwen, Crescat, Quinton Hennigh, Larry Lepard, Paul Matysek. CEO Marc Levy's family has $9M+ invested. Now trading OTCQX under NRRSF (since Mar 30). Deep drilling testing copper porphyry beneath the gold could push this into a different valuation category entirely.`,
    productionLevel: "Past-producing (1988-1992: 415,000 oz Au, 2.0M oz Ag). Currently exploration.",
    keyCatalysts: [
      "Phase 3 5,000m drill results (resumes April after Altiplano winter)",
      "Copper porphyry test below the gold system",
      "Heap leach restart of waste dumps as parallel cash flow path"
    ],
    latestNews: [
      { date: "Feb 20, 2026", text: "First 7 holes of Phase 3 (1,650m) complete; Altiplano winter pause until April" },
      { date: "Mar 30, 2026", text: "Began trading on OTCQX under NRRSF" },
      { date: "Dec 2, 2025", text: "Phase 3 drill program commenced (up to 5,000m, 2 rigs)" }
    ],
    management: [
      {
        name: "Marc Levy",
        role: "Chairman & CEO",
        bio: "Founder and former CEO/Chairman of original Norsemont Mining (TSX: NOM), grew it from C$1M to C$520M sale to Hudbay Minerals (Constancia project, Peru). Prior exits: Petaquilla Minerals → Inmet for C$350M; Coal Hunter Resources → Cardero for C$52M. 30+ years public-markets experience; raised $200M+ across resource/agriculture/tech. Family has $9M+ personally invested in current Norsemont.",
        flags: []
      },
      {
        name: "John Currie",
        role: "VP Exploration",
        bio: "In-country technical lead based in Chile; managed buildout of Choquelimpie operational team during COVID-era restart.",
        flags: []
      }
    ]
  },

  // ===========================================================================
  // PREMIUM PICKS
  // ===========================================================================
  {
    id: "rare",
    name: "Tactical Resources Corp.",
    ticker: "RARE.V",
    tickerOTC: "USREF",
    yahooSymbol: "RARE.V",
    tier: "premium",
    status: "Accumulating",
    statusLevel: "buy",
    accumulateUnder: 7.00,
    sector: "Rare Earths",
    region: "West Texas (Sierra Blanca)",
    stage: "Pending Nasdaq SPAC close",
    lastNote: "April 23, 2026",
    thesis: `Reload bet on the rare earth sector. Sub-$50M company in final stages of Nasdaq listing via SPAC combination with Plum Acquisition Corp. III. Deal values company at US$550M and converts every existing TSXV share into ~4.24 PubCo shares at US$10 reference price. Every major closing milestone checked: SEC effective, shareholder approvals on both sides, BC Supreme Court order, US$140M Yorkville financing. Outside date July 30, 2026. Stock hit C$10.25 in October on hype, now ~C$4.70, 25% below January insider placement at C$6.30. Asset is the Peak Project in Sierra Blanca, Texas — active quarry with 20+ years operating history generating REE-bearing crushed rock fines as ballast byproduct. Owns 1.5M tons of feedstock outright, access to 4M+ tons total, 36-month option to buy entire quarry for US$29M. Met testing: 88-93% REE extraction via direct leach (bypasses kiln/roasting). Two miles from USA Rare Earth (US$3.6B Nasdaq cap). Sprott just launched first pure-play ex-China REE Nasdaq ETF (REXC). Closest SPAC comp Critical Metals (CRML) crashed to $1.23 then ran to $32. Even US$5 PubCo implies ~US$21 per existing TSXV share. Binary, but skewed.`,
    productionLevel: "Pre-commercial. Targeting demonstration extraction.",
    keyCatalysts: [
      "Nasdaq SPAC close (outside date Jul 30, 2026)",
      "Sprott REXC ETF inclusion post-listing",
      "Demonstration plant results from quarry tailings"
    ],
    latestNews: [
      { date: "Dec 1, 2025", text: "F-4 Registration Statement declared effective by SEC" },
      { date: "Aug 2024", text: "Plum III SPAC business combination announced — pro forma EV $589M" }
    ],
    management: [
      {
        name: "Ranjeet 'Jeet' Sundher",
        role: "Chief Executive Officer",
        bio: "Has previously taken a mine to production. Now leading the SPAC merger and Peak Project advancement. Spokesperson on Nasdaq listing and rare-earth strategy.",
        flags: []
      },
      {
        name: "Jeet Basi",
        role: "Executive Chairman & President",
        bio: "Executive Chairman driving Nasdaq pathway; lead voice on regulatory milestones with Plum.",
        flags: []
      },
      {
        name: "Steve Vanry",
        role: "Director / Senior Advisor",
        bio: "CFA, CIM. 25+ years in senior management at public/private companies; Managing Director Equity Sales at Canaccord Genuity, VP Equity Sales at Raymond James. Brother of Wedgemount Resources CEO Mark Vanry; both come from the same capital markets background.",
        flags: ["Family-office overlap with Wedgemount Resources (also in this portfolio) — not a problem per se but worth noting concentrated 'Vanry brothers' exposure across two positions."]
      }
    ]
  },
  {
    id: "qgr",
    name: "Q-Gold Resources Ltd.",
    ticker: "QGR.V",
    tickerOTC: "QGLDF",
    yahooSymbol: "QGR.V",
    tier: "premium",
    status: "Accumulating",
    statusLevel: "buy",
    accumulateUnder: 0.25,
    sector: "Gold",
    region: "Oregon (Lake County)",
    stage: "PEA complete; FS in plan",
    lastNote: "Recent maiden PEA",
    thesis: `Acquired Quartz Mountain from Alamos Gold ($23B cap) during the gold bear market right before gold skyrocketed — and the maiden PEA validated the thesis spectacularly, sending the stock 100% higher on record 5M-share volume. Closest comp P2Gold ran 1500% in <1 year after their PEA. PEA: After-tax NPV(5%) US$1.71B and 55.2% IRR at conservative US$3,265/oz base case (less than 45% of today's ~US$4,800/oz spot, where NPV jumps to US$3.2B with 92% IRR). LOM 1.9M oz over 14 years, 135,400 oz/yr average, AISC US$1,216/oz (lower half of global cost curve). Initial capex US$290M, 1.8-yr payback. MRE 2.01M oz indicated and 494K oz inferred (up from 1.54M at acquisition). Strip 0.65:1. Alamos retained 9.99% equity + VP Exploration on board. Oregon's first modern gold mine federally permitted Jan 2026 — important NEPA benchmark. Hired the 36-year USFS veteran who administered all Quartz Mountain permits + Alamos's former exploration manager. Ex-BMO Vice Chair on board. Stan Bharti holds 7.14%. $11.5M raised October 2025.`,
    productionLevel: "PEA complete (Apr 2026). FS pending.",
    keyCatalysts: [
      "Resource expansion drilling 2026",
      "Metallurgical optimization",
      "Feasibility study (post-2026 drilling)",
      "BMO conference invite + Red Cloud-class analyst coverage"
    ],
    latestNews: [
      { date: "Apr 8, 2026", text: "Maiden PEA: NPV US$1.71B / 55.2% IRR (base) → US$3.2B / 92% IRR (spot)" },
      { date: "Mar 23, 2026", text: "Tagliamonte to Executive Chairman; Mehta to President; Bharti to Strategic Advisor" },
      { date: "Feb 5, 2026", text: "Catherine Callaghan (36-yr USFS) and Wolf Schleiss appointed" }
    ],
    management: [
      {
        name: "Peter Wilson Tagliamonte, P.Eng.",
        role: "Chairman & CEO (Executive Chairman from Mar 2026)",
        bio: "Mining executive with track record of advancing gold development projects to production. Took expanded role as Executive Chairman in March 2026 reorganization.",
        flags: []
      },
      {
        name: "Jamsheed Mehta",
        role: "President (since Mar 2026)",
        bio: "Brought in for capital markets expertise and institutional relationships during management transition.",
        flags: []
      },
      {
        name: "Stephen Woodhead",
        role: "Chief Financial Officer (since Mar 2026)",
        bio: "Newly appointed CFO during March 2026 reorganization.",
        flags: []
      },
      {
        name: "Stan Bharti",
        role: "Strategic Advisor (former Chairman) + 7.14% holder",
        bio: "Founder of Forbes & Manhattan merchant bank. Famous wins: Consolidated Thompson → Cliffs Natural for $4.9B; Desert Sun → Yamana for $735M; Avion Gold → Endeavour for $389M; Crocodile Gold sale for $200M+.",
        flags: ["Mixed track record. Stepped down to advisory role in March 2026 reorganization. Past activist proxy battle at Aberdeen International (2014) over executive compensation — Aberdeen reported $84M+ losses while paying Bharti and other execs $10M+ over three years; stock fell from ~$1 to <$0.20. Forbes & Manhattan companies have been criticized for high consulting fees at money-losing entities. Investors should track whether QGR continues to incur F&M-related fees post-Bharti's transition."]
      },
      {
        name: "Dr. Andreas Rompel",
        role: "VP Exploration & Director",
        bio: "Pr.Sci.Nat. Qualified Person; manages exploration and technical disclosure.",
        flags: []
      }
    ]
  },
  {
    id: "dcop",
    name: "District Copper Corp.",
    ticker: "DCOP.V",
    tickerOTC: "CAXPF",
    yahooSymbol: "DCOP.V",
    tier: "premium",
    status: "Aggressively Accumulating",
    statusLevel: "buy",
    accumulateUnder: 0.10,
    sector: "Copper",
    region: "BC, Highland Valley district",
    stage: "Pre-drill (first ever)",
    lastNote: "April 9, 2026",
    thesis: `Baby of the portfolio with eye-popping upside. Copper Keg sits 20km north of Teck's Highland Valley Copper mine — Canada's largest copper operation, 130,000 t/yr for four decades, currently $2.1B upgrade — and 20km from New Gold's New Afton. Smack in the middle of a copper-gold production engine, in the same Guichon Creek batholith as Highland Valley. Insiders own 42%. Soil sampling: 1,517 ppm Cu on newly acquired northern claims. All hallmarks of a porphyry: argillic alteration, pyrite shells, gossan zones across 850m on 6,628 hectares with rail/power access. Now preparing the most comprehensive program in the asset's history: 14.5km IP line survey opening path to first-ever drill permits. Sub-$3M cap with 42% insider ownership. Similar-stage BC copper explorers command 18-20x valuation.`,
    productionLevel: "Pre-drill. No drill permits yet.",
    keyCatalysts: [
      "14.5km DCIP geophysical survey (gating step for drill permits)",
      "Notice of Work filing — Q3 2026 target",
      "First-ever drill permits → first-ever drilling"
    ],
    latestNews: [
      { date: "Mar 25, 2026", text: "2026 plan: 14.5km DCIP survey; two buried porphyry targets identified" },
      { date: "Jun 12, 2024", text: "Three new claims added; property now 6,628 ha" }
    ],
    management: [
      {
        name: "Jevin Werbes",
        role: "President & CEO",
        bio: "Long-tenured President & CEO of District Copper since the Copper Keg acquisition (2021). Has driven property expansion from 1,329 ha to 6,628 ha. Capital markets and exploration management background.",
        flags: ["Has owned this asset since 2021 with no drilling completed yet — DCOP has been a long pre-drill story. The 2026 program is the first attempt at drill permits in the property's modern history. Investors should weigh whether DCIP results actually unlock drilling or extend the wait."]
      },
      {
        name: "Chris M. Healey, P.Geo.",
        role: "Director / Qualified Person",
        bio: "Non-independent QP under NI 43-101 reviewing technical disclosure for the company.",
        flags: []
      }
    ]
  },
  {
    id: "stmp",
    name: "Stamper Oil & Gas Corp.",
    ticker: "STMP.V",
    tickerOTC: "STMGF",
    yahooSymbol: "STMP.V",
    tier: "premium",
    status: "Accumulating",
    statusLevel: "buy",
    accumulateUnder: 0.15,
    sector: "Offshore Oil & Gas",
    region: "Namibia (Orange / Walvis / Lüderitz Basins)",
    stage: "Pre-farmout / OTCQB pending",
    lastNote: "April 2, 2026",
    thesis: `JMP's first oil and gas spec — five offshore Namibian blocks across Orange, Walvis, Luderitz basins. Crown jewel: 32.9% WI in PEL 107, on trend with TotalEnergies' Venus field (5.1Bn bbl) and Galp's Mopane (10+ Bn bbl). Carried interests on four other blocks mean Stamper pays zero drilling costs while supermajors prove geology. District has gotten significantly hotter: Total/Petrobras farmed into PEL 104 directly adjacent; Rhino Resources flow-tested Volans 1X at 10,800 boe/d with 49% liquids; Shell contracted Deepsea Mira rig for PEL 39 campaign April 2026. Namibia's PM confirmed government has begun reviewing Total's Venus FDP — FID likely 2027-2028. Sintana Energy proves the market will pay up: $276.5M CAD, ~$3.50/boe for Mopane resources with first oil 2032. Stamper at $16M trades as if adjacent acreage to multi-billion barrel discoveries has zero value. Just applied to OTCQB. Pancontinental's PEL 87 farmout closing in 2-3 months will set first valuation benchmark. At Sintana's rate, gap from $16M to $200M+ remains massive.`,
    productionLevel: "No production. Pre-farmout exploration.",
    keyCatalysts: [
      "OTCQB listing (in application)",
      "Pancontinental PEL 87 farmout (industry valuation benchmark)",
      "Stamper's own farmout for PEL 107",
      "Total Venus FDP review by Namibian government"
    ],
    latestNews: [
      { date: "Apr 2026", text: "OTCQB application filed; positioning for US institutional marketing" },
      { date: "Q1 2026", text: "Namibia International Energy Conference; PM opening, 1,000+ delegates" }
    ],
    management: [
      {
        name: "Grayson M. Andersen, CPA-CA",
        role: "Senior Executive / Public Face",
        bio: "25-year career in global oil and gas. Operational experience in Canada, UK-Europe, South America, Africa. Prior roles: CNRL (CNQ), Geo-Park (GPRK), Frontera (FEC), ReconAfrica (RECO). 15 years specifically financing offshore Namibian projects (STAMPER/UNX/HRT) and onshore Namibia oil and gas (ReconAfrica).",
        flags: ["Track record at ReconAfrica (RECO) — RECO has been heavily controversial: pumped on shareholder enthusiasm, then sharply criticized for environmental concerns and exploration results that disappointed. Andersen's involvement was on the financing side, but investors should be aware of the ReconAfrica history when evaluating Stamper."]
      },
      {
        name: "John P. Ryan",
        role: "President & CEO (since 2019)",
        bio: "Took over as President & CEO in 2019 reorganization; also serves as interim CFO.",
        flags: []
      }
    ]
  },
  {
    id: "wdgy",
    name: "Wedgemount Resources Inc.",
    ticker: "WDGY.CN",
    tickerOTC: "WDGRF",
    yahooSymbol: "WDGY.CN",
    tier: "premium",
    status: "Accumulating",
    statusLevel: "buy",
    accumulateUnder: 0.12,
    sector: "Conventional Oil & Gas",
    region: "Texas (Permian Eastern Shelf)",
    stage: "Producing (reactivation)",
    lastNote: "April 23, 2026",
    thesis: `Nano-cap Permian oil company with 131 producing wells across 21,000 hectares of conventional Eastern Shelf acreage. Compliance tests totaled 841 BOE/D (80% light oil/condensates, 20% gas). CEO Mark Vanry and CFO Steve Vanry personally funded the company through one of the ugliest stretches a junior producer can survive — pipeline outages, brush fires, regulatory delays, sub-$70 oil. They kept writing checks. Just closed $1.25M at $0.05 and targeting 500 BOE/D by October 1st through low-cost workovers. Growth from 500 to 1,000 BOE/D requires ~$2M capital; by then stock should be at much higher cap. Texas: best possible jurisdiction. 300+ undrilled locations on 40-acre spacing represent no-risk expansion holes on proven geology. ~90M shares at $0.07 = under $10M cap for an asset base with demonstrated production capacity that, at current crude, could generate meaningful FCF within months. Operators no longer in survival mode; in expansion mode.`,
    productionLevel: "Producing. Targeting 500 BOE/D by Oct 1, 2026; path to 1,000 BOE/D.",
    keyCatalysts: [
      "Production ramp to 500 BOE/D by Oct 1, 2026",
      "Workover program completion across 131 wells",
      "300+ undrilled spacing locations on 40-acre spacing"
    ],
    latestNews: [
      { date: "Q1 2026", text: "$1.25M financing closed at $0.05" },
      { date: "Late 2024", text: "Huggy asset acquired for $840K (vs typical $35-45K/flowing barrel)" }
    ],
    management: [
      {
        name: "Mark Vanry",
        role: "President, CEO & Founder",
        bio: "MBA Ivey, Western Ontario. Former Managing Director Equity Sales at Canaccord Genuity. Former VP Equity Sales at Raymond James. Partner at Vanry Capital. Brother to Steve Vanry (Wedgemount CFO and also at Tactical Resources).",
        flags: ["Operating background is investment banking and equity sales — not oil and gas operations. CEO and CFO are brothers (Mark and Steve Vanry), who self-funded the company through difficult years. That commitment is positive but governance optics of a brother-pair officer team in a nano-cap deserve disclosure-level awareness."]
      },
      {
        name: "Steve Vanry",
        role: "Chief Financial Officer",
        bio: "CFA. CFO of Wedgemount; brother to Mark Vanry. Also a director at Tactical Resources Corp.",
        flags: ["Brother-pair officer team; concurrent involvement at Tactical Resources (also in this portfolio)."]
      }
    ]
  },
  {
    id: "mog",
    name: "Mogotes Metals Inc.",
    ticker: "MOG.V",
    tickerOTC: "MOGMF",
    yahooSymbol: "MOG.V",
    tier: "premium",
    status: "Accumulating",
    statusLevel: "buy",
    accumulateUnder: 0.34,
    sector: "Copper / Gold",
    region: "Vicuña belt (Argentina/Chile)",
    stage: "Active drilling, 3+ rigs",
    lastNote: "April 2, 2026",
    thesis: `Adjacent to Lundin/BHP's $4.5B Filo del Sol acquisition in the Vicuña copper belt — largest greenfield copper discovery in 30 years. Down ~36% from the $0.50 introduction after March's broader selloff, but the Lundin family premium has been temporarily erased. Backing is permanent: CD Capital Fund IV led $27M financing at $0.265, with founder Carmel Daniele — who identified Filo del Sol's potential early, took strategic stake in Filo Corp 2020, sat on board through $4.5B exit, currently on Lundin Gold board ($27B+ cap) — joining Mogotes board. With Aster Blue's 12% stake (Lundin family vehicle), this is the exact partnership that created Filo del Sol replicating its playbook on the adjacent property. At $0.32, just pennies above $0.265 industry-titan price. Three diamond drill rigs at Filo Sur including Meseta high-sulphidation Au-Ag near BHP-Lundin boundary. Cruz del Sur expanded from 1 to 4 holes. Beskauga (Kazakhstan) option — 200M+ tonnes delineated, higher-grade core 40m below surface with 1.8M oz Au + 333,600 t Cu indicated, opposite seasonal calendar = year-round news flow.`,
    productionLevel: "Exploration. 6,000-8,000m drilling planned 2026 austral summer.",
    keyCatalysts: [
      "Cruz del Sur (4-hole) results",
      "Meseta high-sulphidation Au-Ag results near BHP-Lundin boundary",
      "Beskauga (Kazakhstan) program — opposite-season news flow",
      "C$55M treasury, 3 rigs turning"
    ],
    latestNews: [
      { date: "Mar 10, 2026", text: "Final TSXV approval of $23M private placement; CD Capital significant shareholder; Daniele to board" },
      { date: "Jan 5, 2026", text: "C$19M private placement announced; CD Capital subscribes $15M" }
    ],
    management: [
      {
        name: "Allen Sabet",
        role: "President & Chief Executive Officer",
        bio: "CEO leading drill operations across Filo Sur and the new Beskauga (Kazakhstan) option. Driving the three-rig 2026 campaign.",
        flags: []
      },
      {
        name: "Carmel Daniele",
        role: "Director (since Mar 2026); CD Capital Founder/CIO",
        bio: "Founder & CIO of CD Capital. Launched 4 PE funds, raised ~US$1B from North American institutions. Took strategic stake in Filo Corp 2020 — generated approximately 15x capital on Filo del Sol position. Previously on Filo Corp board through $4.5B BHP/Lundin acquisition. Currently on board of Lundin Gold ($27B+ cap).",
        flags: []
      },
      {
        name: "Carlos Braun (Argentine Family Office)",
        role: "Board representative",
        bio: "Argentine family office with familiarity in regional geology and the Vicuña asset class. Joined the Mogotes board alongside Daniele.",
        flags: []
      },
      {
        name: "Stephen Nano",
        role: "Qualified Person",
        bio: "NI 43-101 Qualified Person reviewing Filo Sur technical disclosure.",
        flags: []
      }
    ]
  },
  {
    id: "cd",
    name: "Cantex Mine Development",
    ticker: "CD.V",
    tickerOTC: "CTXDF",
    yahooSymbol: "CD.V",
    tier: "premium",
    status: "Holding",
    statusLevel: "hold",
    accumulateUnder: 0.25,
    sector: "Silver / Lead / Zinc / Germanium",
    region: "Yukon (North Rackla)",
    stage: "Met study + planned regional drilling",
    lastNote: "April 2, 2026",
    thesis: `Charles Fipke — discoverer of Canada's first diamond mine (Ekati, sold to BHP) — has spent 14 years advancing North Rackla in the Yukon, a massive Ag-Pb-Zn-Ge system with 86,000+m drilled across 2.65km strike open at depth to 700m. Intercepts of 9m at 34.08% Pb-Zn and 96 g/t Ag draw direct geological comparisons to Australia's legendary Broken Hill deposit. Met study now underway with JDS Energy and Mining. 150m step-out successfully intersected sulphide mineralization extending strike. New B43 anomaly delivered exceptional surface grabs: 9,810 g/t Ag, 12.4% Cu, 14.35% Pb. New lightweight heli-portable drill rig being constructed for regional target testing in 2026. Germanium adds critical-mineral strategic value.`,
    productionLevel: "Exploration. 86,000+ m drilled to date.",
    keyCatalysts: [
      "Metallurgical study results (JDS Energy and Mining)",
      "Heli-portable rig deployment 2026",
      "B43 follow-up drilling"
    ],
    latestNews: [
      { date: "Late 2024", text: "Pause requested by First Nation of Na-Cho Nyak Dun (post-Eagle mine heap leach incident at Victoria Gold)" },
      { date: "Dec 2024", text: "$1.45M private placement closed" }
    ],
    management: [
      {
        name: "Charles E. Fipke, C.M.",
        role: "Chairman & largest shareholder",
        bio: "Honours geology UBC 1970. Worked at Kennecott Copper (New Guinea), Samedan Minerals (Australia), JCI (South Africa), Cominco (Canada/Brazil). Founded CF Mineral Research 1977 (leading heavy mineral / diamond exploration lab). Founded Dia-Met Minerals 1984 (which led to the discovery of Ekati Diamond Mine, sold to BHP — Canada's first diamond mine). Order of Canada. Founded Cantex 1996.",
        flags: ["Cantex (1996-present) has been a 30-year exploration story — never has reached production. Drilling paused in 2024 at FN request post-Victoria Gold heap leach disaster (120km away). Fipke's other vehicle Metalex Ventures has likewise been a multi-decade exploration story without commercial success. The Ekati discovery is genuine, but the post-Ekati track record of producing mines for shareholders is thin."]
      },
      {
        name: "Chad Ulansky, P.Geol.",
        role: "President & Director",
        bio: "25+ years exploration experience. Started career at Dia Met Minerals on the Ekati project. Also a director of Kodiak Copper Corp.",
        flags: []
      },
      {
        name: "Donna MacDonald",
        role: "CFO area / Senior Officer",
        bio: "30+ years finance experience including investment banking, management, finance, corporate relations. UBC graduate.",
        flags: []
      }
    ]
  },
  {
    id: "clic",
    name: "Comet Lithium Corp.",
    ticker: "CLIC.V",
    tickerOTC: "XTRRF",
    yahooSymbol: "CLIC.V",
    tier: "premium",
    status: "Accumulating",
    statusLevel: "buy",
    accumulateUnder: 0.37,
    sector: "Lithium / Cesium",
    region: "James Bay, Quebec",
    stage: "Pre-drill (2026 program)",
    lastNote: "Recent",
    thesis: `High-grade cesium-lithium pegmatite discovery at Pollux project (formerly Elmer East) in James Bay — grab samples returned 1.86% Li2O and 2.46% Cs2O in a district where only three deposits have ever been commercially mined for cesium globally. Just sold non-core Ducran property to IAMGOLD for $1.25M cash — non-dilutive capital being redeployed to Pollux. Dahrouge Geological (the team behind PMET's world-class Corvette discovery) is advancing the program. Ground-floor positioning ahead of 2026 drill program.`,
    productionLevel: "Exploration. Pre-drill program.",
    keyCatalysts: [
      "Maiden drill program 2026",
      "Continued mapping of cesium-lithium horizon at Pollux",
      "Dahrouge Geological (Corvette discovery team) on the work"
    ],
    latestNews: [
      { date: "Late 2025", text: "Ducran property sold to IAMGOLD for $1.25M cash" },
      { date: "Dec 19, 2025", text: "Comet expands discovery at Elmer East: >200m continuous Cs-rich pegmatite confirmed" }
    ],
    management: [
      {
        name: "Vincent Metcalfe",
        role: "Chairman, President & CEO",
        bio: "Founder/former CEO of Nomad Royalty Co. — sold to Sandstorm Gold for ~$755M (2022). Co-founder/CIO of Evolve Strategic Element Royalties (Voyageur RTO closed 2025). Currently also CEO of Pecoy Copper Corp. (~$351M cap). Previously CFO of Falco Resources, VP IR at Osisko Royalties. Recipient of YMP Peter Munk Award.",
        flags: ["Concurrent CEO of Pecoy Copper Corp. and Comet Lithium — a 'big-game-hunter' approach that has produced wins (Nomad), but also raises bandwidth and fiduciary-attention questions. Evolve Royalties sits in the same orbit; investors should track time allocation across the Metcalfe portfolio."]
      },
      {
        name: "Vincent Cardin-Tremblay, P.Geo.",
        role: "Vice President, Exploration",
        bio: "Former VP Geology at Nomad Royalty (pre-sale). Prior: VP Geological Services at Harte Gold; Director Exploration at Golden Star Resources; Geology Superintendent at IAMGOLD's Rosebel mine (Suriname).",
        flags: ["Harte Gold went into CCAA insolvency in 2021 (gold mine in Ontario), though Cardin-Tremblay's tenure timing relative to that filing varies — investors may want to verify."]
      }
    ]
  },
  {
    id: "gma",
    name: "GeoMega Resources Inc.",
    ticker: "GMA.V",
    tickerOTC: "GOMRF",
    yahooSymbol: "GMA.V",
    tier: "premium",
    status: "Accumulating",
    statusLevel: "buy",
    accumulateUnder: 0.30,
    sector: "Rare Earth / Critical Minerals",
    region: "Quebec (Saint-Hubert demo plant + Montviel)",
    stage: "Demo plant commissioning",
    lastNote: "Recent",
    thesis: `Proprietary hydrometallurgical technology that extracts rare earths and critical metals from industrial waste — over 90% recovery at 99% purity in a closed-loop process. Rio Tinto signed a $4.5M joint development agreement validating commercial viability with a Tier-1 partner. Capital-light licensing model targets technology fees and production royalties — potentially up to $10M per million tonnes on bauxite residue alone. Construction of Quebec's first rare earth magnet recycling demo plant in Saint-Hubert is advancing: long-lead equipment delivered, conveyors on site, piping contract awarded, moving toward staged cold/hot commissioning. Plant will process end-of-life NdFeB magnets to produce REE oxides. Also owns Montviel — largest NI 43-101 bastnaesite resource in North America — and 16.8M shares of Auriginal Mining (KTR/AUME). Insider warrant exercises totaling $2.7M signal conviction. Several years in the works, government backing, Rio Tinto partnership, demo plant approaching commissioning.`,
    productionLevel: "Pre-commercial. Demo plant in commissioning phase.",
    keyCatalysts: [
      "Saint-Hubert demo plant cold/hot commissioning",
      "First production of recycled REE oxides in Quebec",
      "Rio Tinto JDA Phase 2 ($1.4M 2025 / $100K 2026 / up to $4.5M total)",
      "$750K CED federal contribution for new R&D facility"
    ],
    latestNews: [
      { date: "Dec 17, 2025", text: "$750K CED contribution secured for integrated lab/piloting facility" },
      { date: "Jun 4, 2025", text: "Demo plant update: long-lead procurement complete; reactors, kiln, packaging shipping" }
    ],
    management: [
      {
        name: "Kiril Mugerman",
        role: "President & CEO",
        bio: "Multi-year CEO of GeoMega; advanced the company from a Montviel REE deposit story to a critical-mineral processing technology platform with Rio Tinto as a Tier-1 partner.",
        flags: ["Multi-year delays at the Saint-Hubert demo plant: original 2019 FEED → batch design → 2024 forced design change to continuous (sewer system limit at original site) → equipment phasing into 2025-26. The technology pivot from a mining company (Montviel REE deposit, never developed) to a recycling-tech company has been the right strategic call but represents a multi-year strategic reset that long-suffering early shareholders have endured."]
      }
    ]
  },
  {
    id: "jugr",
    name: "Juggernaut Exploration Ltd.",
    ticker: "JUGR.V",
    tickerOTC: "JUGRF",
    yahooSymbol: "JUGR.V",
    tier: "premium",
    status: "Holding",
    statusLevel: "hold",
    sector: "Gold / Silver / Copper",
    region: "BC, Golden Triangle",
    stage: "Pre-drill (10,000m program 2026)",
    lastNote: "Recent",
    thesis: `37,000 hectares in BC's Golden Triangle with 200+ gold-silver-copper veins up to 8m wide along an 11km "Highway of Gold" at the Big One property, adjacent to Newmont's Galore Creek deposit. Surface samples returned up to 79 g/t Au and 3,157 g/t Ag, with rapid glacial retreat exposing fresh ground hidden for centuries. Backed by Crescat Capital with $12.5M raised, and Dr. Quinton Hennigh calling it "a very similar feel to Goliath's Surebet discovery" — the same geological team behind Goliath's 2,400% run is on this. With 95% of the property still unexplored and drill-ready targets lined up, JUGR trades where Goliath did before its explosive discovery.`,
    productionLevel: "Pre-drill. Maiden 10,000m program planned 2026.",
    keyCatalysts: [
      "Maiden 10,000m diamond drill program 2026 (Big One)",
      "Petrographic study confirms free milling gold + porphyry source",
      "B-ALL Syndicate / J2 Syndicate team behind Goliath's Surebet"
    ],
    latestNews: [
      { date: "Feb 23, 2026", text: "Free milling gold confirmed at Big One; magmatic origin via Colorado School of Mines petrographic" },
      { date: "Jan 19, 2026", text: "10,000m maiden drill program announced for 2026" }
    ],
    management: [
      {
        name: "Daniel (Dan) Stuart",
        role: "President & CEO",
        bio: "Long-tenured CEO of Juggernaut Exploration; brought in Crescat Capital as cornerstone shareholder (19.7%+) and Dr. Quinton Hennigh as technical advisor.",
        flags: []
      },
      {
        name: "Dr. Manuele 'Lele' Lazzarotto",
        role: "President & COO (since Dec 2025)",
        bio: "Structural geology and metamorphism expert. Worked on Goliath's Surebet discovery — one of the most significant Golden Triangle finds. 10+ years exploration experience advancing projects from discovery to defined resources. Specialty in VMS deposits and gold-bearing systems.",
        flags: []
      },
      {
        name: "Bill Chornobay",
        role: "Project Manager",
        bio: "Was instrumental in Goliath's Surebet discovery; J2 Syndicate alumnus.",
        flags: []
      },
      {
        name: "Rein Turna, P.Geo.",
        role: "Qualified Person",
        bio: "NI 43-101 Qualified Person reviewing technical disclosure.",
        flags: []
      },
      {
        name: "Dr. Quinton Hennigh",
        role: "Technical Advisor",
        bio: "Senior geological advisor; same advisor behind Goliath Resources and Crescat Capital's mining picks.",
        flags: []
      }
    ]
  },
  {
    id: "prr",
    name: "Prospect Ridge Resources",
    ticker: "PRR.CN",
    tickerOTC: "PRRSF",
    yahooSymbol: "PRR.CN",
    tier: "premium",
    status: "Accumulating",
    statusLevel: "buy",
    accumulateUnder: 0.07,
    sector: "Copper / Gold",
    region: "BC (Cariboo / Golden Horseshoe)",
    stage: "Post-Camelot drilling, Excalibur next",
    lastNote: "April 2, 2026",
    thesis: `625 sq km of Golden Triangle real estate. Maiden drilling at 100%-owned Camelot Cu-Au project in BC's Cariboo delivered chalcopyrite in four of six holes across a 1.7km trend. Exploration managed by Equity Exploration Consultants (250+ projects, 100,000+ m/yr drilling). Just appointed Phil Smerchanski as senior technical advisor — third-generation mining professional with M.Econ.Geol. from Tasmania CODES program, 20+ years international experience, deep porphyry expertise from Anglo American (Western Cordillera, BC, Alaska), Inco, Falconbridge. Maiden Excalibur drill program + Camelot follow-up planned 2026. Copper Ridge target delivered 78.9 g/t Au, 4,610 g/t Ag, and 29.4% Cu from surface. Sub-$8M valuation while neighbors like Goliath command $375M caps for similar geology.`,
    productionLevel: "Exploration.",
    keyCatalysts: [
      "Maiden drill program at Excalibur Cu-Au porphyry — June 2026",
      "Camelot follow-up drilling — September 2026",
      "Castle drill program — late July to August 2026",
      "Earn-in completed for 100% of Camelot from Orogen"
    ],
    latestNews: [
      { date: "May 7, 2026", text: "Brad Scharfe resigned from Board to pursue other interests" },
      { date: "Mar 26, 2026", text: "Phil Smerchanski appointed Senior Technical Advisor" },
      { date: "Mar 6, 2026", text: "Earn-in of 100% Camelot from Orogen Royalties completed" }
    ],
    management: [
      {
        name: "Len Brownlie",
        role: "Chief Executive Officer",
        bio: "Leads exploration strategy across Camelot, Excalibur, Castle. Drove the 2,034m Camelot maiden drill program (2025) and the 2026 multi-property campaign.",
        flags: []
      },
      {
        name: "Mike Iverson",
        role: "Chairman",
        bio: "Chairman of the Board; capital markets and corporate development background.",
        flags: []
      },
      {
        name: "Phil Smerchanski, M.Econ.Geol., P.Geo.",
        role: "Senior Technical Advisor (since Mar 2026)",
        bio: "Third-generation mining professional with 20+ years international experience. Master's in economic geology from University of Tasmania CODES program. Deep copper porphyry expertise across the Western Cordillera (BC, Alaska) at Anglo American. Prior roles at Inco and Falconbridge. Leads Accretive Metals Advisory.",
        flags: []
      }
    ]
  }
];
