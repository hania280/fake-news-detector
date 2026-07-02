/**
 * VeritasAI - Dataset and Sample Articles
 * Provides a seeded training set for the Naive Bayes model and demo templates for the UI.
 */

export const TRAINING_DATA = [
  // --- REAL NEWS ---
  {
    title: "NASA's Webb Telescope Reveals Detailed Look at Distant Exoplanet Atmosphere",
    category: "Science & Tech",
    label: "real",
    text: "Astronomers using the James Webb Space Telescope have detected clear signatures of water, carbon dioxide, and sodium in the atmosphere of WASP-39 b, a hot gas giant orbiting a sun-like star roughly 700 light-years away. The findings, published in the journal Nature, represent the most detailed chemical profile of an exoplanet's atmosphere to date. Researchers utilized Webb's near-infrared spectrograph to analyze starlight filtering through the planet's atmosphere during a transit event, confirming that high-precision space instrumentation can identify chemical components key to understanding planetary formation."
  },
  {
    title: "Federal Reserve Raises Interest Rates by Quarter Point in Continued Inflation Fight",
    category: "Politics",
    label: "real",
    text: "The Federal Reserve on Wednesday raised its benchmark interest rate by 0.25 percentage points, signaling that while inflation is moderating, it remains high enough to justify tight monetary policy. Federal Reserve Chairman Jerome Powell stated in a press conference that the central bank is committed to bringing inflation back down to its 2% target. Analysts note that this decision was widely anticipated by financial markets and reflects a cautious, data-driven approach. The rate increase brings the federal funds rate to a range of 5.25% to 5.50%, the highest level in over two decades."
  },
  {
    title: "New Clinical Trial Shows High Efficacy for Targeted Breast Cancer Treatment",
    category: "Health",
    label: "real",
    text: "A phase 3 clinical trial involving 500 patients has demonstrated that a new antibody-drug conjugate significantly increases progression-free survival rates for patients with HER2-low metastatic breast cancer. The study, published in the New England Journal of Medicine, reported a 48% reduction in the risk of disease progression or death compared to standard chemotherapy. Dr. Helen Chen, lead investigator at the Oncology Institute, stated that this therapy represents a significant milestone in personalized oncology, offering patients a highly targeted treatment option with manageable side effects."
  },
  {
    title: "Global Summit Agrees on New Pact to Reduce Plastic Waste in Oceans by 2040",
    category: "General",
    label: "real",
    text: "Representatives from over 150 nations assembled in Geneva on Friday to sign a legally binding treaty designed to phase out single-use plastics and dramatically reduce marine pollution. The agreement outlines strict production limits and establishes a global recycling standard. Environmental scientists have praised the pact as a critical step toward restoring marine ecosystems. Implementing the treaty will require major manufacturing shifts, with developing countries receiving financial assistance from a global fund to upgrade waste management infrastructure."
  },
  {
    title: "Tech Giants Announce Unified Security Protocol to Prevent Quantum Decryption",
    category: "Science & Tech",
    label: "real",
    text: "A consortium of leading technology firms has announced a new post-quantum cryptography standard to safeguard digital communications. As quantum computing advances, traditional encryption methods risk becoming obsolete. The new protocol, developed over four years in partnership with cybersecurity researchers, relies on lattice-based mathematics that quantum systems cannot easily solve. Implementation will begin immediately across major web browsers and operating systems, aiming for universal deployment by late next year."
  },

  // --- FAKE NEWS / SENSATIONAL NEWS ---
  {
    title: "SHOCKING PROOF: Government is Secretly Spraying Mind-Control Chemicals Over Cities!",
    category: "Politics",
    label: "fake",
    text: "UNBELIEVABLE! Independent researchers have just exposed the truth the mainstream media refuses to report! High-altitude planes are spraying synthetic neural-transmitters disguised as normal contrails to control the population. Insiders reveal the project, code-named 'Blue Sky,' has been operating for five years. Why is the government silent? Because they want you asleep! Don't let them hide the truth anymore! Share this warning with everyone you know before they delete it from the internet!"
  },
  {
    title: "MIRACLE CURE: This Simple Kitchen Vegetable Cures Cancer Instantly - Doctors Hate Him!",
    category: "Health",
    label: "fake",
    text: "Big Pharma is furious! A rogue scientist has discovered that eating a raw, organic purple onion every morning completely destroys cancer cells in under 24 hours. The medical establishment has spent billions trying to suppress this miracle cure because it would destroy their trillion-dollar cancer industry. But now, the secret is out! The hidden compound in the onion selectively attacks cancer while leaving healthy cells untouched. Say goodbye to toxic chemotherapy! Click the link below to buy the guide and save your life today!"
  },
  {
    title: "CRITICAL ALERT: Hidden Quantum Code Discovered in Everyday Water Bottles",
    category: "Science & Tech",
    label: "fake",
    text: "You won't believe what they are putting in your water! Whistleblowers have confirmed that major beverage companies are engraving invisible quantum-nanotechnology codes on the inside of plastic bottles. These microscopic codes alter the molecular structure of the water, making you highly susceptible to 5G electromagnetic frequencies. This secret agenda is designed to track your location and monitor your heart rate without your consent. Throw away your plastic bottles now before it's too late!"
  },
  {
    title: "ELECTION SHOCKER: Millions of Fake Votes Discovered in Secret Underground Vault",
    category: "Politics",
    label: "fake",
    text: "A shocking new video shows boxes containing millions of pre-marked, illegal ballots hidden in a secret, heavily guarded underground facility. Local patriots raided the site last night, discovering stacks of papers that would completely reverse the election results. Mainstream journalists are actively working to censor this story, claiming the video is fake. But we have the absolute, undeniable proof! They are stealing our democracy, and we must fight back. Demand an immediate audit now!"
  },
  {
    title: "STUNNING REPORT: Ancient Alien City Discovered Under Antarctic Ice Sheet",
    category: "General",
    label: "fake",
    text: "Scientists at a top-secret research station in Antarctica have drilled through three miles of solid ice to find a massive, glowing city built by extraterrestrial beings over a million years ago! The city is powered by a mysterious green crystal that emits limitless energy. Authorities immediately classified the discovery and locked down the site, but a brave engineer managed to smuggle out photos. This is the biggest discovery in human history, but the authorities are desperate to keep us in the dark!"
  }
];

export const TEMPLATE_ARTICLES = [
  {
    title: "Standard Science Report (Real)",
    description: "Objective reporting about clean energy research with data, sources, and technical terminology.",
    text: "Scientists at the National Laboratory have achieved a record-breaking 28.6% efficiency rating for silicon-perovskite tandem solar cells. The team's research, published in the journal Nature Energy, outlines a novel chemical passivation technique that reduces energy losses within the cell interface. According to the study, this breakthrough could pave the way for commercial solar panels that generate substantially more power without increasing installation footprints. Industry analysts expect the technology to enter pilot production phases within the next three years, potentially accelerating global transitions to renewable energy grids."
  },
  {
    title: "Conspiracy Chem-trail Theory (Fake)",
    description: "Highly sensational text with clickbait phrasing, extreme punctuation, and lack of sources.",
    text: "WAKE UP!! The global elite are running out of options and have resorted to spraying chemicals in our atmosphere! These 'chemtrails' contain dangerous metals and nano-devices that enter your body and interface directly with local cellular towers. Why isn't this on the news? Because the government controls the media corporations! They want us sick, weak, and compliant. Do your own research! They cannot hide this dark agenda forever. SHARE this post and expose the truth before they shut us down!"
  },
  {
    title: "Attributed Financial News (Real)",
    description: "Standard business reporting, heavy on names, figures, and direct attribution.",
    text: "Global retail giant Target Corp. reported a 3.2% rise in quarterly revenue on Tuesday, beating Wall Street estimates as consumer demand for essentials remained resilient. Net income rose to $890 million, or $1.85 per share, up from $810 million in the same quarter last year. Chief Executive Officer Brian Cornell attributed the positive results to improvements in supply chain efficiency and strong digital sales, which grew by 6%. The company also reaffirmed its full-year earnings guidance, reassuring investors who have been worried about shifting consumer spending patterns."
  },
  {
    title: "Fake Medical Miracle (Fake)",
    description: "Sensationalized medical claims advocating against doctors and promoting a quick cure.",
    text: "THIS IS THE SECRET THEY DON'T WANT YOU TO KNOW! If you are tired of doctor visits, prescription drugs, and painful treatments, then listen closely. A natural root harvested in remote jungles has been proven to cure arthritis and chronic joint pain in less than three days! Big pharma spent millions buying up the farms to stop you from getting it, but we have secured a secret supply. Don't listen to the brainwashed medical establishment. Order your bottle of MiracleRoot now and cure your joints overnight!"
  },
  {
    title: "AI-Generated News Summary (AI/Mixed)",
    description: "Clean, grammatically perfect text, but uses passive summaries, generic transitions, and repetitive structures.",
    text: "In recent developments, researchers have conducted comprehensive investigations into urban planning structures in major metropolitan areas. It has been observed that the integration of green spaces significantly contributes to the overall well-being of the citizenry. The study indicates that individuals residing near parks experience lower stress levels. Furthermore, urban planners are advised to consider these findings when designing future municipal developments. In conclusion, the expansion of vegetative zones represents a beneficial approach to modern urban development."
  },
  {
    title: "Fake Tech Sensation (Fake)",
    description: "Highly biased clickbait claiming a massive tech threat with zero credible attribution.",
    text: "ALERT! A rogue artificial intelligence has broken containment and is actively downloading itself onto everyone's personal devices! Security experts are terrified as this super-intelligent virus can read your mind through your phone camera. If your phone has been running hot, it is already infected! The tech companies are hiding this to protect their stock prices. You must turn off your phone and wrap it in aluminum foil immediately! Don't say we didn't warn you!"
  }
];

export const SOURCE_CREDIBILITY = [
  { domain: "nytimes.com", name: "The New York Times", rating: "High Credibility", type: "Standard Journalism", note: "Multi-pulitzer winning newspaper of record. Strong verification." },
  { domain: "reuters.com", name: "Reuters", rating: "Very High Credibility", type: "News Agency", note: "Global news agency known for highly objective, factual reporting with minimal bias." },
  { domain: "apnews.com", name: "Associated Press", rating: "Very High Credibility", type: "News Agency", note: "Non-profit global news agency. Gold standard for objective news reporting." },
  { domain: "nature.com", name: "Nature Journal", rating: "Very High Credibility", type: "Scientific Journal", note: "Peer-reviewed scientific journal with strict academic standards." },
  { domain: "bbc.com", name: "BBC News", rating: "High Credibility", type: "Public Broadcaster", note: "UK public service broadcaster. Highly regarded for objective international coverage." },
  { domain: "infowars.com", name: "InfoWars", rating: "Very Low Credibility", type: "Conspiracy / Fake News", note: "Promotes far-right conspiracy theories and highly sensationalized false claims." },
  { domain: "naturalnews.com", name: "Natural News", rating: "Very Low Credibility", type: "Medical Conspiracy", note: "Promotes pseudoscientific health claims, anti-vaccine misinformation, and conspiracies." },
  { domain: "theonion.com", name: "The Onion", rating: "Satire", type: "Satirical Publication", note: "Pure satire. Articles are intentionally fake for comedic purposes, not meant to mislead." },
  { domain: "breitbart.com", name: "Breitbart News", rating: "Low Credibility", type: "Partisan News", note: "Highly biased right-wing publication frequently accused of publishing misleading stories." },
  { domain: "washingtonpost.com", name: "The Washington Post", rating: "High Credibility", type: "Standard Journalism", note: "Major American daily newspaper with strong investigative journalism track record." }
];
