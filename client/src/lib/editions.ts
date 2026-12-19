export interface EditionExample {
  type: "Documented" | "Contested" | "Illustrative";
  label: string;
  text: string;
}

export interface EditionContent {
  slug: string;
  wk: number;
  day: "Tuesday" | "Saturday";
  seriesLabel: "The Editor's Desk" | "The Theory Lab";
  title: string;
  paperShort: string;
  apaCitation: string;
  pdfPath: string;
  coreTakeaway: string;
  sections: {
    heading: string;
    body: string[];
    figure?: {
      caption: string;
      nodes: {
        tag: string;
        title: string;
        detail: string;
      }[];
    };
    table?: {
      headers: string[];
      rows: string[][];
    };
  }[];
  examples: EditionExample[];
  limitations: string;
}

export const EDITIONS: EditionContent[] = [
  {
    slug: "w1-tuesday",
    wk: 1,
    day: "Tuesday",
    seriesLabel: "The Editor's Desk",
    title: "The Top Ten Reasons Why Your Paper Might Not Be Sent Out for Review",
    paperShort: "Martin Kilduff (2007) • Academy of Management Review • Research Note A01",
    apaCitation:
      "Kilduff, M. (2007). Editor’s comments: The top ten reasons why your paper might not be sent out for review. Academy of Management Review, 32(3), 700–702. https://www.jstor.org/stable/20159329",
    pdfPath: "/theory-lab/W1_Tuesday_ED.pdf",
    coreTakeaway:
      "A desk rejection is a sorting decision about mission and audience fit, not a quality judgment. Eight of Kilduff’s ten reasons have nothing to do with how well the work was done—and regrouping his flat list into four diagnostic categories separates an afternoon fix from a structural rebuild.",
    sections: [
      {
        heading: "1 · Start Here",
        body: [
          "You submit. In your head you have already started waiting. Three months, maybe four. Reviewers, comments, a revision, perhaps a second round. You tell yourself not to check the portal.",
          "The reply comes in six days. It is short and it is polite. It says the paper is not a good fit for the journal. There are no reviewer comments, because there were no reviewers. Nobody read it the way you imagined somebody reading it.",
          "That is a desk rejection, and if you have not had one yet, you will. It is the single most common outcome in academic publishing and almost nobody is taught about it before it happens.",
          "The paper this note explains is three pages long. It was written in 2007 by Martin Kilduff, then editor of the Academy of Management Review, and it does something editors very rarely do. It opens the drawer and shows you exactly which pile your paper went into, and why.",
          "Learning Outcomes: After reading this note, you should be able to (1) explain what a desk rejection is and what it is not, (2) name the ten reasons a paper is refused before review and recognize them in your own drafts, (3) distinguish a problem you can fix in an afternoon from one that means the paper must be rebuilt, and (4) run a ten-minute check on any manuscript before you submit it."
        ]
      },
      {
        heading: "2 · The Original Scholarship & How to Read It",
        body: [
          "Publication Details: Academy of Management Review, Vol. 32, Issue 3 (July 2007), pp. 700–702. Length: Three pages. Type: Editor’s comments (not a peer-reviewed article). Author’s role at the time: Editor of AMR. Stable link: jstor.org/stable/20159329.",
          "Access Note: The article sits behind the Academy of Management’s paywall and on JSTOR. Most university libraries in India carry AMR through their Academy of Management or JSTOR subscriptions, and an institutional login will reach it. If you have no institutional access, write to the corresponding address on the Academy’s site, or ask a colleague with access; this series does not circulate copyrighted PDFs.",
          "How to Read It: Three pages, and nothing in it to skip. Twenty minutes with a pen. Read the ten reasons first, then go back to the opening two paragraphs, which explain the logic behind the screen and are easy to skim past on a first pass."
        ]
      },
      {
        heading: "3 · Detailed Explanation: Why Editors Screen & The Ten Reasons",
        body: [
          "What a Desk Rejection Actually Is: Picture a restaurant that serves only one kind of food. Everything on the menu is South Indian. The kitchen is excellent and the chef is famous. You arrive with a recipe for a Chinese dish. It is a very good recipe. You spent years on it. The chef hands it back at the door. Has the chef told you the recipe is bad? No. The chef has told you something much narrower: this is not what we cook here. A desk rejection is a sorting decision, not a quality judgement.",
          "Why Editors Screen Before Review: Kilduff is explicit that the screen is kindness, not dismissal. In his words, it exists because reviewers ‘almost never recommend publication of papers that are conceptually weak or do not conform to our mission,’ and so ‘we believe it better to truncate the review process than subject authors to the disservice of a lengthy review process when acceptance seems very unlikely.’ A fast no is a gift, even though it never feels like one.",
          "Why an Editor Sat Down and Wrote a List: Kilduff notes that his predecessor, Art Brief, had already described AMR in print as ‘the often misunderstood journal.’ Despite that, misdirected submissions kept arriving in such numbers that Kilduff mapped the main exits off the road, offering the ten ‘in no particular order.’",
          "Reason 1 — Reviews of the literature: The paper summarises what others have written, sometimes dressed up as propositions, without adding anything of its own. ‘Many of these papers resemble literature review chapters from dissertations.’ Better homes include the Academy of Management Annals and the International Journal of Management Reviews. This is the student who has read everything and has no opinion.",
          "Reason 2 — Practitioner papers: The audience of AMR is the management and organizations research community. The journal does not publish papers written for practitioners, nor papers that translate existing research for non-specialists (which belong in Academy of Management Perspectives).",
          "Reason 3 — Introductions for the uninformed: AMR is ‘not an outlet for synopses of the work of great thinkers’ such as Max Weber or Michel Foucault. Summarising a figure from another field, however well done, ‘is not sufficient to meet the charge of developing new theoretical insights concerning management and organizations.’ Bringing treasure home is not the same as making something.",
          "Reason 4 — No organizational relevance: Papers on phenomena with ‘no particular resonance for management and organizations’—such as individual behaviour or cognition with no reference to organizational context—belong in a psychology journal such as the Journal of Applied Psychology.",
          "Reason 5 — Targeted at another discipline: While receptive to diverse orientations, AMR does not publish work aimed exclusively at economics, accounting, finance, or literary studies. Any discipline’s tools are welcome; another discipline’s questions are not.",
          "Reason 6 — Replica of already published work: As Kilduff notes, parents of identical twins are keenly aware of the differences between their youngsters, whereas outsiders see the same twins. Even if a previous paper targeted a different audience, AMR will not publish overlapping work or book synopses, and authors must disclose relevant previous submissions in a cover letter.",
          "Reason 7 — Uninvited resubmissions: Once a paper is declined after review, revising and sending it back uninvited results in immediate desk rejection, as the journal checks submission histories.",
          "Reason 8 — Empirical research: Unlike most journals, AMR does not publish empirical hypothesis-testing papers. Data can be used to illustrate conceptual points (as in Chen, 1996), but empirical tests are not sent for review.",
          "Reason 9 — Guideline violations: Length, missing abstracts, spacing, and formatting requirements matter. As AMR’s Information for Contributors states: ‘Poor presentation is sufficient reason for the rejection of a manuscript.’",
          "Reason 10 — No theory: ‘A paper that consists of a collection of thoughts, however elegantly strung together, will not be sent for review unless there is a clear contribution to theory concerning some relevant aspect of management and organizations.’ Kilduff opens the door to three distinct traditions: (a) a Kuhnian emphasis on developing a new paradigm that shifts the frame itself, (b) a critical realist emphasis on exposing constraining structures for emancipation, and (c) a Lakatosian emphasis on strengthening the ‘protective belt’ of auxiliary theories around a research programme’s hard core (pointing to Baert, 2005, and Chalmers, 1999). A fact stays where you found it; an explanation travels. A paper with no theory is a fact that cannot travel.",
          "How the Editorial Closes: Kilduff concludes by naming six qualities of strong theory papers carried over from his 2006 editorial: clarity, logic, vividness, precision, succinctness, and surprise—the bridge to Saturday’s paper by Murray Davis."
        ]
      },
      {
        heading: "4 · Key Concepts",
        body: [
          "Desk rejection: The decision to refuse a manuscript without sending it to reviewers, made by an editor usually within days. It is a judgement about fit with the journal’s mission, not about research quality.",
          "Mission and scope: The published statement of what a journal exists to produce and for whom—a live operational document against which every draft should be tested.",
          "Theoretical contribution: An addition to what a research community is able to think, as distinct from an addition to what it knows. Each qualifying tradition changes the frame rather than merely filling a gap inside it.",
          "Journal fit: The match between a paper and a particular journal’s mission, audience, and form. Fit can be tested in advance without changing a word of the underlying research."
        ]
      },
      {
        heading: "5 · Theory Lab Interpretation: The Ten Are Really Four",
        body: [
          "Kilduff presents a flat list ‘in no particular order.’ I find it far easier to hold, and far easier to teach, in four diagnostic groups—because a beginner reading a flat list of ten cannot tell a typographical problem from a structural one:",
          "Group A — Is this the kind of thing we make? (Form of the work): Reason 1 (literature review), Reason 8 (empirical), Reason 10 (no theory). Particularly for Reason 10, this may mean the paper cannot be saved in its present form without rebuilding.",
          "Group B — Is this for our readers? (Audience and subject): Reason 2 (practitioners), Reason 3 (introductions), Reason 4 (no organizational relevance), Reason 5 (another discipline). The paper may be finished, but it is standing at the wrong door.",
          "Group C — Is this new, and have you been straight with us? (Novelty and conduct): Reason 6 (replica), Reason 7 (uninvited resubmission). Handled through transparency and an honest cover letter.",
          "Group D — Did you take basic care? (Presentation): Reason 9 (guideline violations). Fixable in an afternoon.",
          "Eight of the Ten Are About Audience: Wrong journal, wrong readership, wrong discipline, wrong field, already said to these readers, already said by you, wrong form, wrong presentation. Only two are about the work itself. This connects directly to Saturday’s paper: Kilduff’s death is loud and arrives in six days with a letter; Murray Davis’s death is silent—the paper is published, entirely correct, and nobody ever picks it up.",
          "Reading This From the Other Side of the Desk: Having reviewed more than forty manuscripts for Academy of Management interest groups, journals including the Journal of Entrepreneurship, Polar Record, and FIIB Business Review, and having received the 2024 AOM Entrepreneurship Division Best Reviewer Award, I no longer read these ten reasons as accusations. From the reviewer’s side, the most common sight is not bad work—it is good work in the wrong place."
        ]
      },
      {
        heading: "6 · Apply the Learning: The Ten-Minute Pre-Submission Test",
        body: [
          "Before uploading any manuscript, answer these four prompts in writing:",
          "1. Name three: Name three papers published in your target journal in the last two years that your paper would sit beside on a shelf. If you cannot find three, you have your answer for free.",
          "2. Say what changes: Complete this sentence: ‘After reading my paper, a reader can think ______, which they could not think before.’ If the blank describes what you found rather than what we can now think, you face Reason 10.",
          "3. Name the group: Walk the four groups (A, B, C, D) and identify your highest-risk group honestly.",
          "4. Check the cover letter: Disclose any previous submission, overlapping publication, or conference proceeding plainly in the cover letter.",
          "Pre-Submission Checklist: (1) Makes a claim, not just a summary [Guards 1, 10]; (2) Written for field researchers, not practitioners or newcomers [Guards 2, 3]; (3) Organizational relevance is stated, not assumed [Guards 4]; (4) Question belongs to management [Guards 5]; (5) No substantial overlap with prior work [Guards 6, 7]; (6) History disclosed in cover letter [Guards 6, 7]; (7) Word limit, abstract, spacing, and style match guidelines [Guards 9]; (8) At least one colleague has read it and told you what it argues [Guards all]."
        ]
      },
      {
        heading: "7 · Further Reading & Series Continuation",
        body: [
          "Companion Piece (Read Next): Kilduff, M. (2006). Editor’s comments: Publishing theory. Academy of Management Review, 31(2), 252–255. Where the 2007 list maps the exits, this maps the road.",
          "Historical Context: Brief, A. P. (2003). Editor’s comments: AMR, the often misunderstood journal. Academy of Management Review, 28(1), 7–8.",
          "Philosophy of Science Behind Reason 10: Baert, P. (2005). Philosophy of the social sciences: Towards pragmatism. Polity Press (note: Kilduff’s reference list misprints the author as ‘Baert, B.’ and publisher as Cambridge University Press); and Chalmers, A. F. (1999). What is this thing called science? (3rd ed.). Hackett.",
          "Using Data in a Conceptual Paper: Chen, M.-J. (1996). Competitor analysis and interfirm rivalry: Toward a theoretical integration. Academy of Management Review, 21(1), 100–134.",
          "Next in Series 1: B01 · The Theory Lab · Week 1, Saturday: Davis, M. S. (1971). That’s interesting! Philosophy of the Social Sciences, 1(2), 309–344—explaining why the audience problem Kilduff describes at the gate continues operating long after your paper is in print."
        ]
      }
    ],
    examples: [
      {
        type: "Documented",
        label: "The Editorial Gate & Asymmetric Cost",
        text: "At top management journals such as AMR, editors screen out conceptually weak or off-mission manuscripts within days because external reviewers almost never recommend publication for them—saving authors from a four-month wait ending in an inevitable rejection (Kilduff, 2007)."
      },
      {
        type: "Illustrative",
        label: "The South Indian Restaurant Analogy",
        text: "Bringing a carefully crafted Chinese recipe to a renowned South Indian kitchen results in a polite refusal at the door. The chef is not judging the quality of your cooking—only stating that the dish is not on the restaurant’s menu."
      },
      {
        type: "Contested",
        label: "Pushing Back on 'One Journal's Territory'",
        text: "Critics argue Kilduff’s list merely defends AMR’s turf, or that the 2007 landscape predates Academy of Management Discoveries (launched in 2015 for phenomenon-driven work). While more doors exist today and Reason 8 is specific to non-empirical outlets, higher submission volumes make the initial mission-fit filter even stricter across all journals."
      }
    ],
    limitations:
      "Kilduff (2007) articulates one conceptual journal’s mission statement rather than universal laws: Reason 8 (no empirical research) is true of AMR and false of sister journals like AMJ. Furthermore, the list maps the exits rather than the positive road to publication (covered in Kilduff, 2006), and the launch of Academy of Management Discoveries in 2015 created a dedicated home for phenomenon-driven research that lacked an outlet in 2007."
  },
  {
    slug: "w1-saturday",
    wk: 1,
    day: "Saturday",
    seriesLabel: "The Theory Lab",
    title: "That’s Interesting! Towards a Phenomenology of Sociology and a Sociology of Phenomenology",
    paperShort: "Murray S. Davis (1971) • Philosophy of the Social Sciences • Research Note B01",
    apaCitation:
      "Davis, M. S. (1971). That’s interesting! Towards a phenomenology of sociology and a sociology of phenomenology. Philosophy of the Social Sciences, 1(4), 309–344. https://doi.org/10.1177/004839317100100211",
    pdfPath: "/theory-lab/W1_Saturday_TL.pdf",
    coreTakeaway:
      "Truth is the entry condition that gets a paper through peer review, not what makes it remembered. A proposition is judged ‘interesting’ when it denies a taken-for-granted assumption held by its specific audience—and also passes Davis’s second test by changing what readers do on Monday.",
    sections: [
      {
        heading: "1 · Start Here",
        body: [
          "You read something this week. You stopped. You sent it to a friend. Now ask yourself an honest question. Did you send it because it was true? Almost certainly not. Hundreds of true things passed in front of your eyes that day—the share price, the weather, the time of a meeting. All true, all forgotten within the minute.",
          "You sent that one thing because it did something to you. It pushed against something you already believed, and for a second you had to stop and rearrange your thinking. That small moment, the little jolt before you hit forward, is the entire subject of the paper this note explains.",
          "Murray Davis wrote it in 1971. He was a sociologist, not a management scholar, and he was not writing advice for researchers. He was asking a question that had been sitting in plain sight for a century: why are some ideas remembered and most forgotten, when nearly all of them are perfectly correct?",
          "Learning Outcomes: After reading this note, you should be able to (1) say why being correct is not enough without sounding as though you are against being correct, (2) name the assumption your own paper denies in one sentence, (3) recognize the three ways work fails to land and tell them apart, (4) use Davis’s twelve moves to describe what kind of claim a paper is making, and (5) understand why the famous paper everyone cites felt so obvious when you finally read it."
        ]
      },
      {
        heading: "2 · The Original Scholarship & How to Read It",
        body: [
          "Publication Details: Philosophy of the Social Sciences, Vol. 1 (1971), pp. 309–344. Length: Thirty-five pages (the first ten carry the argument). Type: Peer-reviewed essay in philosophy of social science. Author at the time: Northern Illinois University (Sociology).",
          "Bibliographic Verification Note: Library and database records disagree on the issue number—one library copy records this as 1:4 (December 1971), while some indexes list it as 1(2). The year, volume, pages, and journal are not in dispute, and those four are enough for any reader to locate it. This series checks references rather than copying them, and states when a detail cannot be settled rather than picking one quietly.",
          "Access & How to Read It: Published by Sage, clean copies are also openly hosted by several universities for teaching purposes. Thirty-five pages is daunting and unnecessary: read the first ten pages slowly, as they contain the entire argument, and graze the remaining twenty-five pages of propositional examples."
        ]
      },
      {
        heading: "3 · Detailed Explanation: Mechanism, Failure Modes & The Twelve Moves",
        body: [
          "The Sentence That Offends People: Davis opens: ‘It has long been thought that a theorist is considered great because his theories are true, but this is false. A theorist is considered great, not because his theories are true, but because they are interesting.’ Read quickly, this sounds like an attack on truth. He is saying nothing of the kind.",
          "Why Truth Cannot Be What Makes You Remembered: Think about a competitive examination. Everyone who gets through has to clear the qualifying marks—clearing them is compulsory, but it is not what separates the person who gets the post from the thousand others who also cleared them. Everything that gets published is supposed to be true; peer review tests truth at the door. Truth is the entry condition. Students who follow every rule in theory-construction textbooks and nothing else, Davis warns, ‘will turn out work which will be found dull indeed. Their impeccably constructed theories will go unnoted, or, more precisely, unfootnoted.’",
          "The Mechanism: Something is interesting when it denies an assumption its audience already holds. Borrowing from Harold Garfinkel’s ‘routinized taken-for-granted world of everyday life,’ Davis calls this the routinely held assumption-ground. Being interesting is therefore not a property of a claim alone, but a relation between a claim and an audience.",
          "The Three Ways It Goes Wrong: (1) ‘That’s obvious’ — you confirmed what they already believed, so they affirm its truth while rejecting its value. (2) ‘That’s irrelevant’ — your claim touches neither side of their assumption-ground, so they cannot argue with it or use it. (3) ‘That’s absurd’ — you attacked a belief that is gripped rather than merely held, or denied their entire assumption-ground at once, risking being dismissed as a ‘crackpot.’ None of these three failures is a problem with your data; all three are errors in reading the audience.",
          "The Hidden Skill (Empathy): In a rarely quoted footnote, Davis writes: ‘The quality of being imaginative which interesting theorists are praised for possessing consists less of their ability to imagine inventively something novel than of their ability to imagine empathetically what others consider to be traditional.’ You cannot deny an assumption you cannot see.",
          "The Standard Form of a Research Paper: Davis maps the four-part rhetorical skeleton still used today: (1) Articulate the audience’s assumption (‘It has long been thought…’), (2) Deny it (‘But this is false…’), (3) Prove the old assumption wrong and the new one right (‘We have seen instead that…’), and (4) Close with practical consequences (‘Further investigation is necessary to…’).",
          "The Index — Twelve Ways to Turn an Idea Around: Looking at one thing: (1) Organization (what seems disorganized is organized), (2) Composition (what seem several things are one, or one is several), (3) Abstraction (what seems individual is collective—e.g., Durkheim on suicide—or the reverse, e.g., Freud on war), (4) Generalization (what seems local is general, or the reverse), (5) Stabilization (what seems stable is changing, or the reverse), (6) Function (what seems to work badly works well). Looking at several things together: (7) Evaluation (what seems bad is good—e.g., fever fighting illness), (8) Co-relation (what seem unrelated go together), (9) Co-existence (what seem incompatible coexist), (10) Co-variation (a positive relationship is negative), (11) Opposition (what seem similar are opposites), (12) Causation (the effect is actually the cause). Causation is the strongest move and hardest to earn; Generalization is the weakest and most common.",
          "The Second Test (Practical Significance): Denying an assumption is not enough. A theory is ‘truly interesting’ only if it also denies the significance of what the audience is currently doing—otherwise it earns a shrug: ‘So what? Who cares?’ A curiosity surprises you; a contribution makes you work differently on Monday. Davis ends his 35-page essay by aiming that exact line at himself.",
          "What Happens When You Win: Once an interesting claim persuades the field, it gets taught and absorbed into the assumption-ground—becoming ‘obvious.’ This is why famous classics often feel unremarkable when students finally read them: the ground underneath them moved."
        ]
      },
      {
        heading: "4 · Key Concepts",
        body: [
          "The interesting: A relation between a claim and an audience, occurring when a proposition denies an assumption that specific audience already holds.",
          "The assumption-ground: Davis’s term, built on Garfinkel, for the web of propositions an audience takes for granted without examining.",
          "The index of the interesting: Davis’s descriptive catalogue of twelve logical moves (twenty-four with inverses) by which famous social theories denied assumptions—best used diagnostically rather than as a brainstorming formula.",
          "The second test (practical significance): The requirement that a claim must also alter the significance of what the audience is currently doing, separating a true contribution from a mere curiosity.",
          "The half-life of an idea: The process by which a winning proposition is absorbed into the background assumptions of a field and ceases to feel surprising."
        ]
      },
      {
        heading: "5 · Theory Lab Interpretation: The Closed Door & Reading My Own Work",
        body: [
          "The Closed Door: Picture a door to hold the three failure modes together. If the door stands wide open, you walk through and feel nothing (‘That’s obvious’). If there is no door at all, just wall, you walk past without noticing (‘That’s irrelevant’). If the door is bolted and reinforced, you bounce off holding your nose (‘That’s absurd’). The interesting idea is the door that is closed but not locked: you push, it gives way, and you step somewhere unexpected.",
          "Reading My Own Work Through the Index: Take my paper in IIMB Management Review on Lokasamgraha as an indigenous construct for social entrepreneurship. Against Davis’s index, the move is Generalization: what is assumed to belong to one tradition is shown to explain how mission-driven enterprises hold together generally, denying the assumption that management theory comes from one part of the world while everywhere else supplies cases. Take my paper on jugaad and paradox in Indian social enterprises: usually dismissed as a makeshift compromise, the move is Evaluation and Function—showing that what looks like a deficiency holds competing demands together. Davis’s index did not generate those papers, but it gave me the one-sentence explanation reviewers ask for.",
          "Two Deaths, One Cause: Kilduff’s death is loud and arrives in six days with a letter; Davis’s death is silent—the paper is published, entirely correct, and left unfootnoted. Both are failures of audience, not execution.",
          "Why a 1971 Essay Still Matters: Sitting journal editors still rely on it—Colquitt and George cite Davis on curiosity, Barney echoes him against ‘nobody has studied this before,’ and Weick places ‘that’s interesting’ at the center of theorizing. Once absorbed, you stop asking ‘is my contribution interesting?’ and start asking ‘interesting to whom, and what do they currently believe?’"
        ]
      },
      {
        heading: "6 · Apply the Learning: The Two-Minute Test",
        body: [
          "Write one sentence about your current paper starting with: ‘It has long been thought that…’ followed by ‘…but in fact…’ If you cannot write it, the target assumption has not been identified yet.",
          "Three Diagnostic Checks: (1) Does anyone actually hold the first half? Name a paper, reviewer, or colleague who believes it—otherwise you invented a straw man that lands as irrelevant. (2) Which of the twelve moves are you making? If it is Generalization alone, decide whether that is sufficient. (3) Does your finding change what readers should be doing on Monday? If not, it fails Davis’s second test."
        ]
      },
      {
        heading: "7 · Further Reading & Series Continuation",
        body: [
          "Read Immediately Afterwards: Tihanyi, L. (2020). From ‘that’s interesting’ to ‘that’s important.’ Academy of Management Journal, 63(2), 329–331—an essential editorial corrective warning against chasing the appearance of surprise over substance.",
          "Source of Davis’s Central Idea: Garfinkel, H. (1967). Studies in ethnomethodology. Prentice-Hall.",
          "Where Davis Reappears in Series 1: Colquitt & George (2011) on topic choice (Week 2, Tuesday); Weick (1989) on disciplined imagination (Week 4, Saturday); Alvesson & Sandberg (2011) on problematization (Week 5, Saturday); and Kuhn (1962), The Structure of Scientific Revolutions, for paradigm shifts at the field level.",
          "Next in Series 1: A02 · The Editor’s Desk · Week 2, Tuesday: Colquitt and George (2011) on topic choice."
        ]
      }
    ],
    examples: [
      {
        type: "Documented",
        label: "Durkheim on Suicide & Freud on War (Abstraction Move)",
        text: "Davis (1971) illustrates the Abstraction move—showing that what appears purely individual is actually a collective property—through Durkheim’s demonstration that suicide rates follow stable sociological patterns, alongside Freud’s inverse move treating war as a psychological phenomenon."
      },
      {
        type: "Illustrative",
        label: "Lokasamgraha & Jugaad Through Davis’s Index",
        text: "Framing lokasamgraha as a generalizable organizational construct executes Davis’s Generalization move (challenging Western-only theory generation), while showing how jugaad sustains competing social and commercial demands executes the Evaluation and Function moves."
      },
      {
        type: "Contested",
        label: "Counter-Intuitive Novelty vs. Substance (Tihanyi, 2020)",
        text: "Davis’s essay is descriptive rather than a discovery method, assumes a single unified audience rather than fragmented subfields, and selects on famous outcomes. As AMJ editor Laszlo Tihanyi (2020) cautioned, fifty years of chasing ‘that’s interesting’ can reward contrived surprise over genuine importance."
      }
    ],
    limitations:
      "Davis (1971) offers a sociological description of audience reception rather than a method for generating or validating empirical findings. His framework assumes a relatively unified audience assumption-ground (whereas modern management subfields are fragmented), selects retrospectively on famous theories, and—as Tihanyi (2020) later noted—can encourage superficial contrarianism if divorced from practical and empirical importance."
  },
  {
    slug: "w2-tuesday",
    wk: 2,
    day: "Tuesday",
    seriesLabel: "The Editor's Desk",
    title: "Publishing in AMJ, Part 1: Topic Choice",
    paperShort: "Jason A. Colquitt & Gerard George (2011) • Academy of Management Journal • Research Note A02",
    apaCitation:
      "Colquitt, J. A., & George, G. (2011). From the editors. Publishing in AMJ, part 1: Topic choice. Academy of Management Journal, 54(3), 432–435. https://doi.org/10.5465/amj.2011.61965960",
    pdfPath: "/theory-lab/W2_Tuesday_ED.pdf",
    coreTakeaway:
      "The seeds of many rejections are planted years before data collection through topic choice, the least revisable aspect of any manuscript. An effective topic must survive five tests (significance, novelty, curiosity, scope, and actionability) and pass the thirty-second mystery test so the reader cannot guess the ending from the title.",
    sections: [
      {
        heading: "1 · Start Here",
        body: [
          "Last Tuesday we looked at the ten ways a paper is turned away at the door. This week we go back further, to a decision made long before the paper existed.",
          "Colquitt and George open their editorial by describing their own desk. At that moment, sixty-four submissions are out with reviewers who will read carefully and thoughtfully. And then comes the sentence that should make every research scholar stop: ‘Their recommendations to the action editor will depend, in part, on a choice made years earlier: the topic of the study.’",
          "Years earlier. Before the data. Before the method. Before a single word was written. ‘The seeds for many rejections are planted at the inception of a project, in the form of topics that, no matter how well executed, will not sufficiently appeal to AMJ’s reviewers and readers.’ Because topic choice is ‘one of the least revisable aspects of any submission,’ you can rewrite an introduction or re-run an analysis, but you cannot, two years in, change what the study is about.",
          "Learning Outcomes: After reading this note, you should be able to (1) name the five things editors look for in a topic and test your own against them, (2) explain why a technically flawless study can be rejected on its topic alone, (3) recognize the three traps that make a topic feel safe and read as dull, and (4) use the mystery test on your own title before collecting data."
        ]
      },
      {
        heading: "2 · The Original Scholarship & Series Context",
        body: [
          "Publication Details: Academy of Management Journal, Vol. 54, Issue 3 (2011), pp. 432–435. Length: Four pages.",
          "The Series It Belongs To: This is the opening installment of a seven-part ‘bumper-to-bumper’ editorial run in AMJ covering topic choice, research design, setting the hook, grounding hypotheses, crafting methods and results, discussion and implications, and qualitative research. Three appear in Series 1: Part 1 here, Part 3 in Week 3, and Part 6 in Week 9.",
          "How to Read It: Four pages. Read it twice: once straight through, and once with your current project in your other hand, testing it against each of the five criteria in turn."
        ]
      },
      {
        heading: "3 · Detailed Explanation: The Five Criteria of Effective Topics",
        body: [
          "Significance (Is there a grand challenge behind this?): Borrowed from mathematician David Hilbert’s 1900 list of unsolved problems, ‘grand challenges’ give a study its raison d’être. Few management papers will eradicate global poverty, but any submission can tackle ‘large, unresolved problems in a particular literature or area of inquiry’ and show how it solves ‘a piece of a larger puzzle.’ Colquitt and George cite Ferlie and colleagues, who showed that professionalization, normally expected to spread healthcare innovations, instead created ‘nonspread.’",
          "Novelty (Does this change the conversation?): Drawing on Anne Huff’s view of scholarship as a conversation, novelty asks whether a study adds momentum to existing voices or ‘causes heads to turn as the conversation darts in an entirely new direction,’ often via knowledge recombination across literatures. Borrowing from Ahuja and Lampert, the authors warn against three traps: the familiarity trap (favoring the familiar, reading as marginal extension), the maturity trap (preferring established literatures, reading as redundant), and the nearness trap (staying close to existing approaches, reading as overlapping). Careful and safe are not the same thing.",
          "Curiosity (Can the reader guess the ending?): Novelty gets a reader to look; curiosity keeps them there. Colquitt and George combine Murray Davis’s assumption-challenging mechanism with Alvesson and Kärreman’s ‘mystery’ (empirical breakdowns that existing theory cannot explain away). Comparing good research to Agatha Christie’s And Then There Were None, they note that most submissions spoil the ending in the title (e.g., ‘The Effects of Leader Displays of Happiness on Team Performance’). By contrast, Van Kleef and colleagues asked whether teams perform better under leader happiness or anger via ‘searing sentiments’ or ‘cold calculations’—four plausible endings. Test: ‘If you cannot guess the ending, then the authors made an effective topic choice.’",
          "Scope (Is the net wide enough?): Scope is ‘the degree to which the landscape involved in a topic is adequately sampled, in terms of relevant constructs, mechanisms, and perspectives.’ A narrow net cannot catch a grand challenge. Authors often slice data too thin to get multiple modest papers instead of one great one (unlike Seibert, Kraimer, and Liden, who measured all three theoretical perspectives on social capital simultaneously). Being too big is fixable in revision; being too small is fatal.",
          "Actionability (Does it change anything anyone does?): Actionable topics explore ‘white spaces’ where scholarly vocabulary fails (such as twenty-dollar artificial knees or ultra-low-cost medical innovation) and, following McGahan and Vermeulen, illuminate variables within managers’ control.",
          "The Practical Conclusion: Because topic choice cannot be fixed late in the game, Colquitt and George urge authors to ask ‘frank and critical colleagues’—not merely supportive ones—for feedback before committing."
        ]
      },
      {
        heading: "4 · Key Concepts",
        body: [
          "Grand challenge: A large unresolved problem in a literature or society that gives a study its reason for existing, scaling down to naming the larger puzzle your piece belongs to.",
          "Knowledge recombination: Generating novelty by bridging two distinct literatures or disciplines rather than extending an insular conversation from within.",
          "The three traps (familiarity, maturity, nearness): Three tendencies adapted from Ahuja and Lampert that make a topic feel prudent while rendering its contribution incremental or redundant.",
          "Breakdown and mystery: Alvesson and Kärreman’s terms for empirical surprises that cannot be explained away by method or existing theory, offering an alternative to routine gap-spotting.",
          "Scope: How comprehensively a study samples relevant constructs, mechanisms, and theoretical perspectives—distinct from mere sample size.",
          "Actionability: Whether research offers practical insight into organizational realities, particularly regarding variables managers or actors can influence."
        ]
      },
      {
        heading: "5 · Theory Lab Interpretation: Two Questions & The Mystery Test",
        body: [
          "The Five Criteria Are Two Questions Wearing Five Hats: Read together, the five criteria collapse into two core questions. First, ‘Is this worth doing?’ (Significance and Scope: is there a real problem sampled widely enough?). Second, ‘Will anyone care?’ (Novelty, Curiosity, and Actionability: does it move the conversation, hold attention, and alter practice?). Like Kilduff’s editorial last week, this is fundamentally an audience paper.",
          "Davis Is Doing More Work Here Than the Citation Admits: Colquitt and George cite Murray Davis (1971) once under curiosity, yet two of their five criteria are Davis restated in editorial language—Curiosity (challenging taken-for-granted assumptions) and Actionability (Davis’s second test, altering what practitioners do so the work avoids ‘so what?’). Note, however, the shift from description to prescription: instructing an entire field to be counter-intuitive risks what Laszlo Tihanyi later warned against—manufactured surprise.",
          "The Mystery Test Is the Single Most Useful Tool Here: Write your title, hand it to a colleague in your area, and ask what you found. Failing this test sometimes reflects title framing rather than a bad topic: ‘The effects of X on Y’ gives the ending away, whereas framing a contest between two competing mechanisms creates genuine suspense.",
          "Why This Matters Beyond AMJ: While Colquitt and George calibrate their examples for an elite journal, the stakes are even higher for doctoral scholars. A submitting author with a weak topic loses a paper; a PhD scholar with a weak thesis topic loses three years before the signal arrives."
        ]
      },
      {
        heading: "6 · Apply the Learning: The Thirty-Second Test & Five-Criteria Audit",
        body: [
          "The Thirty-Second Title Test: Write your current project’s title on a slip of paper, hand it to a peer in your subfield, and ask: ‘What do you think I found?’ If they can guess the outcome, either the question has only one plausible answer or your framing has spoiled the ending.",
          "The Five-Criteria Audit (Answer in One Sentence Each): (1) Significance: What is the larger unresolved problem, and which piece of it am I taking? (2) Novelty: What is currently being said about this, and how does my study change what is said? (3) Curiosity: What will a reader believe before reading this that they will not believe afterwards? (4) Scope: How many mechanisms or perspectives could explain my outcome, and how many am I measuring? (5) Actionability: Who does something differently because of this, and what? Note: if your novelty answer is solely ‘nobody has studied this population before,’ you have Generalization alone; if your scope answer is ‘one of three,’ check whether you are slicing a dataset too thin.",
          "The Hardest Instruction: Ask a frank and critical colleague—not a kind one—before you collect data, when topic choice can still be changed."
        ]
      },
      {
        heading: "7 · Further Reading & Series Continuation",
        body: [
          "Rest of the AMJ Editorial Series: Grant, A. M., & Pollock, T. G. (2011). Publishing in AMJ, part 3: Setting the hook. Academy of Management Journal, 54(5), 873–879 (Week 3, Tuesday); and Geletkanycz, M., & Tepper, B. J. (2012). Publishing in AMJ, part 6: Discussing the implications. Academy of Management Journal, 55(2), 256–260 (Week 9, Tuesday).",
          "Foundational Sources Behind the Criteria: Davis, M. S. (1971) on the interesting (Week 1, Saturday); Alvesson, M., & Kärreman, D. (2007). Constructing mystery: Empirical matters in theory development. Academy of Management Review, 32(4), 1265–1281; Alvesson, M., & Sandberg, J. (2011) on problematization (Week 5, Saturday); Ahuja, G., & Lampert, C. M. (2001). Entrepreneurship in the large corporation. Strategic Management Journal, 22(6–7), 521–543; and McGahan, A. M. (2007). Academic research that matters to managers. Academy of Management Journal, 50(4), 748–753.",
          "Model Empirical Example: Van Kleef, G. A., Homan, A. C., Beersma, B., van Knippenberg, D., van Knippenberg, B., & Damen, F. (2009). Searing sentiment or cold calculation? Academy of Management Journal, 52(3), 562–580.",
          "Next in Series 1: B02 · The Theory Lab · Week 2, Saturday: Sutton and Staw (1995), What theory is not."
        ]
      }
    ],
    examples: [
      {
        type: "Documented",
        label: "The Mystery Title Contrast (Van Kleef et al., 2009)",
        text: "Unlike predictable titles such as ‘The Effects of Leader Displays of Happiness on Team Performance,’ Van Kleef et al. (2009) framed a contest between leader happiness versus anger operating through either affective ‘searing sentiments’ or cognitive ‘cold calculations’—creating four plausible endings that cannot be guessed in advance (Colquitt & George, 2011)."
      },
      {
        type: "Illustrative",
        label: "White Spaces in Frugal Innovation",
        text: "Topics such as twenty-dollar artificial knees and ultra-low-cost medical devices occupy academic and competitive ‘white spaces’ where traditional capital-intensive R&D assumptions fail to explain value creation (Colquitt & George, 2011)."
      },
      {
        type: "Contested",
        label: "Tensions Between Significance, Novelty, and Managerial Control",
        text: "Grand challenges are often mature, heavily studied problems, creating tension with the novelty criterion unless researchers find an unfashionable angle. Moreover, defining actionability around ‘variables within the control of managers’ assumes formal corporate hierarchies and fits poorly in informal, public, or resource-constrained social enterprise contexts."
      }
    ],
    limitations:
      "Colquitt and George (2011) select exclusively on successful articles published in elite outlets (such as AMJ and SMJ), which makes the five criteria appear more deterministic than they are in practice. Their calibration reflects AMJ’s 40-page multi-mechanism standard and corporate managerial assumptions; doctoral scholars and researchers targeting regional or specialist journals should apply the five diagnostic questions while calibrating the threshold to their specific outlet."
  },
  {
    slug: "w2-saturday",
    wk: 2,
    day: "Saturday",
    seriesLabel: "The Theory Lab",
    title: "What Theory Is Not",
    paperShort: "Robert I. Sutton & Barry M. Staw (1995) • Administrative Science Quarterly • Research Note B02",
    apaCitation:
      "Sutton, R. I., & Staw, B. M. (1995). What theory is not. Administrative Science Quarterly, 40(3), 371–384. https://doi.org/10.2307/2393788",
    pdfPath: "/theory-lab/W2_Saturday_TL.pdf",
    coreTakeaway:
      "References, data, variable lists, diagrams, and hypotheses are all ‘whats’—necessary components of a manuscript, but none of them is theory. Theory is the ‘why’: the causal logic written in connected sentences explaining why one phenomenon produces another and under what boundary conditions.",
    sections: [
      {
        heading: "1 · Start Here",
        body: [
          "The review comes back. Among the comments is this one, or something close to it: ‘The theoretical contribution is underdeveloped.’ You read it three times. The study is sound. The logic holds. Not sure what is missing, you go back to the introduction and add: more citations, more construct definitions, a framework diagram, a cleaner list of hypotheses. You resubmit. The next round says the same thing.",
          "This happened often enough that two seasoned editors—Robert Sutton and Barry Staw, both with editorial experience at Administrative Science Quarterly and Research in Organizational Behavior—sat down to erect five ‘Wrong Way’ signs: the five things researchers add when told their theory is weak, and why none of them is theory.",
          "Learning Outcomes: After reading this note, you should be able to (1) name the five things that are not theory and spot them in your own introduction, (2) state what theory actually is in one sentence without using the word ‘framework,’ (3) understand why adding citations makes a weak-theory problem worse rather than better, and (4) recognize the structural double bind between theory breadth and empirical measurement."
        ]
      },
      {
        heading: "2 · The Original Scholarship & Forum Context",
        body: [
          "Publication Details: Administrative Science Quarterly, Vol. 40, Issue 3 (September 1995), pp. 371–384. Length: Fourteen pages (the first eight carry the five items; the last six examine structural pressures on journals). Type: ASQ Forum essay.",
          "It Came With Replies: Printed as part of an ASQ Forum alongside immediate responses by Karl Weick (‘What theory is not, theorizing is,’ pp. 385–390, covered in Week 8 Saturday) and Paul DiMaggio (‘Comments on “What theory is not,”’ pp. 391–397, covered in Week 9 Saturday). Reading all three together shows how scholarly debate is conducted in print."
        ]
      },
      {
        heading: "3 · Detailed Explanation: The Five 'Wrong Way' Signs & The Double Bind",
        body: [
          "Why Write About What Theory Is Not? Quoting Merton on how ‘theory’ threatens to become meaningless through diverse usage, Sutton and Staw route around definitional conflict: while reviewers hold inconsistent tastes about what theory should be, there is strong consensus on what theory is not.",
          "1. References Are Not Theory: Listing citations or dropping terms like ‘identity theory’ or ‘social comparison theory’ without explicating their causal logic makes a paper worse. Sutton and Staw confess they have both used ‘throw-away references’ to hide incomprehension. Contrast this with Weick citing Perrow (1986) inside a load-bearing causal sentence that readers can follow even without having read Perrow.",
          "2. Data Are Not Theory: Observed patterns—beta weights, factor loadings, or consistent informant quotes—describe what happened; they do not explain why. Qualitative quotes get closer to underlying forces than mean scores, yet the theory is the abstract inference drawn from them (as in Barker’s inference that peer surveillance in self-managing teams constrains behavior more powerfully than a single boss).",
          "3. Lists of Variables or Constructs Are Not Theory: Quoting Homans, well-defined constructs provide ‘a dictionary of a language that possesses no sentences.’ Listing demographics, antecedents, or causal orderings in structural equation models without verbal causal reasoning is not theory.",
          "4. Diagrams Are Not Theory: Boxes and arrows delineate patterns, but an arrow asserting that A affects B cannot explain why, through what mechanism, or when the relationship is most and least likely to hold.",
          "5. Hypotheses Are Not Theory: Hypotheses are bridges between logical arguments and empirical tests, not substitutes for the argument. Long lists of hypotheses used to ‘spread the risk’ of finding statistical significance contrast sharply with the compact founding assertions of real theories (such as ‘normal accidents’ or cognitive dissonance).",
          "What Theory Actually Is & The Half Nobody Quotes: Strong theory burrows down into microprocesses, laterally into neighboring concepts, or upward into broader social phenomena through logically interconnected arguments. Yet the final six pages reveal a structural double bind: editors demand broad, creative theory while reviewers punish authors for unmeasured variables or unoperationalized mechanisms—pushing the field toward ‘dust-bowl empiricism’ unless journals relax rigid data-fit demands for genuinely interesting ideas."
        ],
        figure: {
          caption: "Figure 1 · Sutton & Staw’s Three Directions of Strong Theory",
          nodes: [
            {
              tag: "Direction 1 • Downward",
              title: "Microprocesses",
              detail: "Burrows deep into the underlying causal mechanisms explaining why A produces B."
            },
            {
              tag: "Direction 2 • Lateral",
              title: "Neighboring Concepts",
              detail: "Connects across adjacent constructs to show boundaries and conceptual distinctiveness."
            },
            {
              tag: "Direction 3 • Upward",
              title: "Broader Social Phenomena",
              detail: "Ties micro-mechanisms to larger institutional, cultural, or organizational structures."
            }
          ]
        }
      },
      {
        heading: "4 · Key Concepts",
        body: [
          "The five non-theories: References, data, lists of variables/constructs, diagrams, and hypotheses—each necessary in a manuscript, none constituting a theoretical argument on its own.",
          "Causal logic: The written explanation in connected sentences of why one phenomenon leads to another and under what boundary conditions.",
          "Throw-away references: Citations inserted to signal professional membership rather than perform argumentative work.",
          "Dust-bowl empiricism: Collecting empirical findings without theoretical explanation—the field’s natural resting place without active theoretical discipline.",
          "The double bind: The structural trap where broad theory is criticized for unmeasured variables and deep theory for unmeasured mechanisms, pressuring authors to shrink theory to fit their dataset."
        ]
      },
      {
        heading: "5 · Theory Lab Interpretation: Five 'Whats' and One 'Why'",
        body: [
          "All Five Failures Are the Same Failure: Every item on Sutton and Staw’s list is a ‘what’ (what others said, what happened, what variables exist, what connects to what, what we expect). Theory is the ‘why.’ A shopping list is not a recipe—it names every ingredient and says nothing about what happens to any of it.",
          "Why Adding Things Makes It Worse: When told theory is ‘underdeveloped,’ authors instinctively add more citations, constructs, boxes, or hypotheses—worsening the ratio of ‘what’ to ‘why.’ The real fix is subtraction plus one new paragraph: cut two-thirds of the throw-away citations and write the three or four sentences explaining why you expect what you expect.",
          "Where the Essay Is Weak: Because it erects ‘Wrong Way’ signs rather than drawing a map, reading it alone leaves authors without a constructive method (which Whetten supplies next week). Moreover, its causal emphasis fits narrative or interpretive traditions poorly (as DiMaggio argues in Week 9), and its five items can harden into a mechanical reviewer rubric when reviewers write ‘just a list of variables’ without specifying what explanation is missing."
        ],
        table: {
          headers: ["Non-Theory Element", "What It Provides ('What')", "What Is Missing ('Why')"],
          rows: [
            ["1. References", "What prior scholars named or claimed", "Explication of the causal logic connecting those ideas to your claim"],
            ["2. Data", "What patterns, beta weights, or quotes were observed", "The abstract causal inference explaining why those patterns occur"],
            ["3. Variable Lists", "A dictionary of constructs and definitions", "Sentences showing how and why those concepts act upon one another"],
            ["4. Diagrams", "Boxes and arrows showing directional order", "Verbal nuances and boundary conditions showing when arrows hold"],
            ["5. Hypotheses", "Specific testable predictions", "The underlying mechanism justifying why each prediction follows"]
          ]
        }
      },
      {
        heading: "6 · Apply the Learning: The Two-Colour Highlighter Test & Audit",
        body: [
          "The Highlighter Test: Print the introduction and theory section of your current draft with two highlighters. Mark in Colour A every sentence stating a ‘what’ (what others found, what you measured, what you predict). Mark in Colour B every sentence stating a ‘why’ (why this mechanism produces that outcome, why a boundary condition alters it). In most drafts, Colour B is a thin scatter among a sea of Colour A.",
          "The One-Sentence Formula: Write at the top of your draft: ‘I argue that ______ happens because ______, and this matters most when ______.’ Three blanks: the claim, the mechanism, and the boundary condition."
        ],
        table: {
          headers: ["Diagnostic Check", "What a Failure Looks Like"],
          rows: [
            ["1. Standalone Logic", "Readers must have read the cited papers to follow your argument (citations carrying the logic)"],
            ["2. Mechanism Over Pattern", "‘Studies found X relates to Y, therefore we predict…’ without explaining why"],
            ["3. Sentences Over Lists", "Constructs defined in isolation like a dictionary rather than interacting in sentences"],
            ["4. Diagram Dependency", "Deleting the figure loses nothing (decoration), or the paper collapses (logic trapped in arrows)"],
            ["5. Out-Loud Hypothesis Test", "You cannot state the causal reason for Hypothesis 4 in one clear sentence (risk-spreading)"]
          ]
        }
      },
      {
        heading: "7 · Further Reading & Series Continuation",
        body: [
          "The Two Replies in the Same ASQ Forum: Weick, K. E. (1995). What theory is not, theorizing is. Administrative Science Quarterly, 40(3), 385–390 (Week 8, Saturday); and DiMaggio, P. J. (1995). Comments on ‘What theory is not.’ Administrative Science Quarterly, 40(3), 391–397 (Week 9, Saturday).",
          "Companion on the Positive Side: Whetten, D. A. (1989). What constitutes a theoretical contribution? Academy of Management Review, 14(4), 490–495 (Week 3, Saturday).",
          "Foundational Sources Cited: Merton, R. K. (1967). On theoretical sociology. Free Press; Weick, K. E. (1989). Theory construction as disciplined imagination. Academy of Management Review, 14(4), 516–531 (Week 4, Saturday); and Dubin, R. (1976). Theory building in applied areas.",
          "Next in Series 1: A03 · The Editor’s Desk · Week 3, Tuesday: Grant and Pollock (2011) on setting the hook."
        ]
      }
    ],
    examples: [
      {
        type: "Documented",
        label: "Barker’s Self-Managing Teams (Data vs. Theoretical Inference)",
        text: "An informant’s quote—‘now the whole team is around me and the whole team is observing what I’m doing’—is qualitative data, not theory. The theory is Barker’s inference: because every member holds legitimate authority over peers, concertive surveillance by many coworkers constrains behavior more powerfully than a single supervisor (Sutton & Staw, 1995)."
      },
      {
        type: "Illustrative",
        label: "The Shopping List vs. The Recipe",
        text: "Adding more citations, variable definitions, and boxes to a weak theory section is like expanding a grocery shopping list: it names every ingredient in the kitchen while saying nothing about heat, timing, or how the ingredients transform one another."
      },
      {
        type: "Contested",
        label: "Causal Explanation vs. Process & Narrative Theorizing",
        text: "Sutton and Staw define strong theory primarily around verbal causal mechanisms. In the same ASQ Forum, Karl Weick (1995) countered that the essay judges finished products rather than the messy process of theorizing, while Paul DiMaggio (1995) questioned whether one causal standard fits narrative or interpretive traditions."
      }
    ],
    limitations:
      "Sutton and Staw (1995) deliberately erect ‘Wrong Way’ signs rather than providing a constructive method for building theory (supplied by Whetten, 1989, in Week 3). Their causal definition fits deductive variance models better than interpretive or narrative traditions (DiMaggio, 1995), and their advice to ‘relax empirical testing standards’ is aimed at journal editors rather than early-career authors navigating strict review panels."
  },
  {
    slug: "w3-tuesday",
    wk: 3,
    day: "Tuesday",
    seriesLabel: "The Editor's Desk",
    title: "Publishing in AMJ, Part 3: Setting the Hook",
    paperShort: "Adam M. Grant & Timothy G. Pollock (2011) • Academy of Management Journal • Research Note A03",
    apaCitation:
      "Grant, A. M., & Pollock, T. G. (2011). From the editors. Publishing in AMJ, part 3: Setting the hook. Academy of Management Journal, 54(5), 873–879. https://doi.org/10.5465/amj.2011.4000",
    pdfPath: "/theory-lab/W3_Tuesday_ED.pdf",
    coreTakeaway:
      "An introduction is an interpretive frame, not a summary—by the end of page three, reviewers have decided whether to look for reasons to revise or reasons to reject. Award-winning authors rewrite their opening pages an average of ten times, spending 24% of their total writing time on a section under 10% of the paper’s length.",
    sections: [
      {
        heading: "1 · Start Here",
        body: [
          "Grant and Pollock open with a quiz: ‘If this were AMJ Jeopardy, the category would be “introductions,” and “ten” would be the answer. What’s the question?’ It turns out to answer two questions at once: (1) On average, how many times do winners of the AMJ Best Article Award rewrite the introductions to their work? (2) How many times did the editors rewrite their own introduction to this editorial? (Disclaimer: they were still not satisfied.)",
          "Ten times. The scholars writing the best articles in the field rewrite their opening three pages ten times, and so did the two editors writing an editorial about rewriting.",
          "This is not an essay about prose style—it is an empirical study of where the writing effort goes. Grant and Pollock surveyed 22 winners of the AMJ Best Article Award and 20 winners of the AMJ Outstanding Reviewer Award, asking both sides of the editorial desk what an introduction must accomplish. The headline number to put on your calendar: award-winning authors spend, on average, 24% of their total writing time on a section that represents less than 10% of the manuscript.",
          "Learning Outcomes: After reading this note, you should be able to (1) name the three sets of questions an introduction must answer, (2) choose a deliberate hook rather than defaulting to ‘research on X has grown in recent years,’ (3) problematize a literature at the workable middle strength without being timid or rude, and (4) budget realistic revision cycles and writing time for your opening three pages."
        ]
      },
      {
        heading: "2 · The Original Scholarship & Evidence Base",
        body: [
          "Publication Details: Academy of Management Journal, Vol. 54, Issue 5 (October 2011), pp. 873–879. DOI: 10.5465/amj.2011.4000. Length: Seven pages. Type: From the Editors (Part 3 of the seven-part ‘Publishing in AMJ’ series; not peer-reviewed).",
          "Why This Editorial Is Unusual: Most editorial advice reflects one editor’s accumulated impressions. Grant and Pollock used a two-sided survey design—questioning 22 Best Article Award winners on how they crafted their openings and 20 Outstanding Reviewer Award winners on what makes an introduction succeed or fail. Table 1 of the article catalogues 30 nominated introductions alongside the reviewers’ exact reasons for nominating them, serving as a ready-made reading list.",
          "Access & How to Read It: Available behind the Academy of Management paywall via institutional library subscriptions. Read the first four pages carefully for the three-question architecture and survey findings, then study Table 1 slowly and pick two nominated papers in your own subfield as structural models."
        ],
        table: {
          headers: ["Survey Metric (22 Award Authors & 20 Award Reviewers)", "Finding", "Editorial Implication"],
          rows: [
            ["Average Introduction Rewrites", "10 drafts (min 3; 45% wrote 10+)", "86% rewrote the introduction more than any other section"],
            ["Share of Total Writing Time", "24% average (max 50%; >1/3 spent 30%+)", "2.4× disproportionate effort on <10% of paper length"],
            ["Modal Target Length", "~3 double-spaced pages", "Long, rambling openings dilute framing power"],
            ["When Authors Draft It", "59% middle · 23% start · 9% idea · 9% end", "Jot early notes, then hone after empirical results crystallize"],
            ["Top Reviewer Pitfall #1", "Failing to motivate & problematize (60%)", "Missing why the topic matters and how knowledge advances"],
            ["Top Reviewer Pitfall #2", "Lacking focus / roadmap paragraphs (45%)", "Cramming frameworks or listing section order wastes space"],
            ["Top Reviewer Pitfall #3", "Overpromising vs. delivery (14%)", "Implausible claims trigger skepticism later in the paper"]
          ]
        }
      },
      {
        heading: "3 · Detailed Explanation: Interpretive Frames, Three Questions & The Writing Process",
        body: [
          "Why the Opening Pages Carry So Much Weight: ‘We all know that articles are like dates: first impressions matter. Although it is typically the shortest section of an article, the introduction determines whether or not readers will continue reading.’ More critically, ‘the introduction provides the interpretive frame that shapes how reviewers read a manuscript during the review process.’ If reviewers are intrigued by the question and see how the study advances understanding, they look for reasons to recommend revision; if unexcited after page three, they look for reasons to reject.",
          "Question 1 — Who Cares? (Planting in Pasteur’s Quadrant): Authors must show why the topic matters for both theory and practice, anchoring the work in Stokes’s (1997) ‘Pasteur’s quadrant’—research that pursues fundamental theoretical understanding and practical utility simultaneously—while incorporating Chip and Dan Heath’s six sticky qualities (simplicity, unexpectedness, concreteness, credibility, emotionality, and story). Across 25 Best Article introductions, Grant and Pollock found two archetypal hooks: (a) The Quote or Vignette (e.g., Ferrier, Smith, & Grimm opening with business headlines on Kellogg’s and Amoco), and (b) The Trend—either on Main Street (real-world workplace shifts, as in Elsbach & Kramer on creativity or Margolis & Walsh on social misery) or in the Ivory Tower (unresolved scholarly tensions or neglected streams, as in Barkema & Vermeulen on foreign direct investment).",
          "Question 2 — What Do We Know, What Don’t We Know, and So What? (Establishing & Problematizing): Drawing on Locke and Golden-Biddle (1997), authors first establish the intertextual field—via synthesized coherence (bridging separate conversations), progressive coherence (advancing one ongoing stream), or noncoherence (resolving competing perspectives)—and then problematize it across three strengths: Incompleteness (claiming a gap; risks sounding timid or incremental), Inadequacy (showing existing lenses miss a vital perspective; the workable middle ground), or Incommensurability (claiming prior work is wrong; risks triggering backlash from reviewers who wrote that literature).",
          "Question 3 — What Will We Learn? (Previewing the Contribution): Stating that a gap exists is never enough; authors must preview how the study changes scholarly understanding. Using Hollenbeck’s distinction, contributions operate through Consensus Shifting (challenging widely held assumptions) or Consensus Creation (clarifying or resolving debate). Table 1 highlights two bolder variants: Consensus Destruction (Schmidt, Hunter, & Pearlman overturning situational specificity) and Consensus Creation followed by Destruction (Staw, Bell, & Clausen uniting situational job-attitude theories only to overturn them with dispositional variance). As one Best Article winner summarized, the introduction must serve as a stand-alone ‘minisummary’ covering question, literature position, theoretical lens, empirical context, and contributions.",
          "How Award Winners Actually Write It: Grant and Pollock identified three drafting styles: (1) Ruthless Rewriting—co-authors showing ‘little pity and great trust’ by rewriting each other’s prose from scratch until consensus emerges; (2) Iterative Enactment—following Weick’s dictum (‘How can I know what I think until I see what I say?’) to discover the core argument, especially vital in qualitative work where broad settings tempt authors into citing every conceivable theory; and (3) Following a Map—answering the three core questions in strict sequence. Many winners also noted that the introduction acts as an anchor of self-persuasion returned to whenever drafting bogs down."
        ],
        figure: {
          caption: "Figure 1 · The Three-Question Architecture of a High-Impact Introduction",
          nodes: [
            {
              tag: "1 · Who Cares? (Page 1)",
              title: "Hook & Pasteur’s Quadrant",
              detail: "Open with a provocative quote/vignette or a Main Street / Ivory Tower trend showing simultaneous theoretical and practical stakes."
            },
            {
              tag: "2 · What Don’t We Know? (Page 2)",
              title: "Establish & Problematize",
              detail: "Map the scholarly conversation (synthesized, progressive, or noncoherence) and challenge it via inadequacy—neither timid nor hostile."
            },
            {
              tag: "3 · What Will We Learn? (Page 3)",
              title: "Contribution Minisummary",
              detail: "Preview how the paper shifts, creates, or overturns consensus, briefly naming lens, empirical setting, and takeaway—without a roadmap paragraph."
            }
          ]
        },
        table: {
          headers: ["Rhetorical Move", "Mechanism & Options", "Calibration Risk"],
          rows: [
            ["Hook Archetypes", "Provocative quote/vignette OR Main Street / Ivory Tower trend", "Defaulting to ‘Research on X has grown in recent years’"],
            ["Establishing Coherence", "Synthesized (bridge two), Progressive (advance one), Noncoherence (resolve clash)", "Listing papers without naming which conversation you join"],
            ["Problematizing: Incompleteness", "‘The literature has a gap; something is missing’", "Too tentative — reads as incremental or obvious"],
            ["Problematizing: Inadequacy", "‘Prior lenses miss a crucial perspective needed to explain X’", "Workable middle — creates urgency without alienating reviewers"],
            ["Problematizing: Incommensurability", "‘Existing research is fundamentally wrong’", "Too aggressive — triggers backlash from cited authors"],
            ["Contribution Framing", "Consensus shifting, creation, destruction, or creation-then-destruction", "Stopping at ‘nobody has studied this’ without stating why it matters"]
          ]
        }
      },
      {
        heading: "4 · Key Concepts",
        body: [
          "Interpretive frame: The cognitive lens installed by the first three pages that governs whether reviewers read the rest of the manuscript looking for reasons to revise or reasons to reject.",
          "The hook: The opening move earning sustained attention—taking the form of either a provocative quote/vignette or a compelling trend in organizational practice (Main Street) or scholarship (Ivory Tower).",
          "Pasteur’s quadrant: Donald Stokes’s classification for research that simultaneously advances fundamental scientific understanding and solves practical problems, avoiding a false trade-off between rigor and relevance.",
          "Establishing the intertextual field: Positioning a manuscript within existing scholarship through synthesized coherence, progressive coherence, or noncoherence (Locke & Golden-Biddle, 1997).",
          "Problematizing calibration (Incompleteness, Inadequacy, Incommensurability): Three escalating degrees of challenging prior literature; inadequacy is the optimal default because it motivates fresh inquiry without attacking reviewers’ own work.",
          "Consensus shifting, creation, and destruction: Distinct ways of articulating theoretical value-added—by overturning shared assumptions, resolving theoretical conflict, or dismantling received wisdom.",
          "Iterative enactment: Repeatedly drafting and rewriting the introduction to discover and crystallize what the paper truly argues, rather than waiting until thoughts are fully formed before writing."
        ]
      },
      {
        heading: "5 · Theory Lab Interpretation: Social Calibration & Time Allocation",
        body: [
          "The Real Finding Is a Calendar Rule: Strip away the taxonomies and Grant and Pollock deliver one hard, empirical benchmark: 24% of total writing time on less than 10% of the manuscript, rewritten 10 times. Most scholars allocate effort in proportion to page count—spending weeks on methods and tables while rushing the opening pages over a weekend. Award-winning authors invert that ratio by more than two to one. Put ‘three pages, ten drafts, one-quarter of writing time’ into your project schedule before drafting begins.",
          "Problematizing Is a Social Skill, Not a Mechanical Formula: Imagine entering a room where a lively conversation is already underway. Saying ‘You haven’t mentioned X’ (incompleteness) is polite and forgettable—nothing changes. Saying ‘Everything you are saying is wrong’ (incommensurability) turns heads, but forces everyone in the room—two of whom will review your manuscript—into self-defense. Saying ‘What you are discussing overlooks a dynamic that changes how it works’ (inadequacy) keeps allies in the room while shifting the conversation. This is the exact editorial operationalization of Murray Davis’s (1971) narrow band between ‘that’s obvious’ and ‘that’s absurd.’",
          "Connecting Tuesday to Saturday (Whetten, 1989): Tuesday tells you the opening three pages install the interpretive frame; Saturday’s paper by David Whetten specifies the four building blocks of theory (What, How, Why, and Who/Where/When). Together, they reveal why reviewers often find contributions murky: authors fail to state in the introduction which of Whetten’s blocks they are altering—adding a variable, changing a mechanism, or redrawing boundary conditions.",
          "Why Read It Despite Its Limits: Saying ‘write a compelling introduction’ is useless advice. Saying ‘answer three specific questions in three pages, open with a quote or trend, problematize via inadequacy, cut the roadmap paragraph, and budget ten drafts’ turns craft into an executable plan."
        ]
      },
      {
        heading: "6 · Apply the Learning: The Three-Question Draft & Seven-Point Audit",
        body: [
          "Step 1 — The Three-Question Skeleton: Before drafting full paragraphs, write one crisp sentence answering each question on a separate sheet. Whichever sentence refuses to come cleanly marks the exact fault line where your introduction will fail: (1) Who cares? Why does this topic matter in theory and practice? (2) What do we know, what don’t we know, so what? Which conversation am I joining, what is missing, and why must it be addressed? (3) What will we learn? What will readers understand afterward that they did not before?",
          "Step 2 — The Twenty-Minute Model Dissection: Pick two admired papers in your specific subfield, paste their introductions into a blank document, and highlight three elements: (a) the hook and its archetype (quote vs. trend), (b) the problematizing move and its strength, and (c) the single sentence stating the contribution. This calibrates directness and tone to your own discipline’s conventions.",
          "Step 3 — Cut the Roadmap Paragraph: Reviewers singled out ‘This paper proceeds as follows…’ paragraphs as dead weight inside a three-page opening. Readers do not need a table of contents for a 40-page manuscript; they need a sharp statement of the puzzle and contribution."
        ],
        table: {
          headers: ["Audit Check", "Diagnostic Question", "Pitfall It Prevents"],
          rows: [
            ["1. Opening Hook", "Does paragraph 1 open with a quote, vignette, or concrete trend?", "Bland defaults (‘Research on X has grown…’)"],
            ["2. Conversation Fit", "Have I explicitly named which scholarly conversation(s) I am joining?", "Floating unanchored outside an intertextual field"],
            ["3. Calibration Strength", "Am I problematizing via inadequacy rather than timidity or hostility?", "Incremental ‘gap-only’ claims or reviewer backlash"],
            ["4. Explicit Payoff", "Did I state what we will learn—not merely what prior work omitted?", "The ‘gap without a reason’ flagged by reviewers"],
            ["5. Three-Page Discipline", "Does the entire introduction stay within ~3 double-spaced pages?", "Long, rambling openings that lose reviewer focus"],
            ["6. Zero Roadmap", "Have I deleted the ‘Section 2 reviews… Section 3 presents…’ paragraph?", "Wasting prime framing real estate on structure"],
            ["7. Promise-Delivery Match", "Does the empirical study fully deliver everything the opening claims?", "Overpromising (cited by 14% of reviewers)"]
          ]
        }
      },
      {
        heading: "7 · Further Reading & Series Continuation",
        body: [
          "The Method Behind Establishing & Problematizing: Locke, K., & Golden-Biddle, K. (1997). Constructing opportunities for contribution: Structuring intertextual coherence and ‘problematizing’ in organizational studies. Academy of Management Journal, 40(5), 1023–1062; and Alvesson, M., & Sandberg, J. (2011). Generating research questions through problematization. Academy of Management Review, 36(2), 247–271 (covered in Week 5, Saturday).",
          "Conceptual Sources Borrowed by Grant & Pollock: Stokes, D. E. (1997). Pasteur’s quadrant: Basic science and technological innovation. Brookings Institution Press; and Heath, C., & Heath, D. (2007). Made to stick: Why some ideas survive and others die. Random House.",
          "Model Introductions Nominated in Table 1: Margolis, J. D., & Walsh, J. P. (2003). Misery loves companies: Rethinking social initiatives by business. Administrative Science Quarterly, 48(2), 268–305 (a masterclass in the Main Street trend hook); and Barker, J. R. (1993). Tightening the iron cage: Concertive control in self-managing teams. Administrative Science Quarterly, 38(3), 408–437 (praised for grounding readers in an active narrative).",
          "Series 1 Navigation: Previous — B02 · The Theory Lab · Week 2, Saturday: Sutton & Staw (1995), What theory is not. Next — B03 · The Theory Lab · Week 3, Saturday: Whetten (1989), What constitutes a theoretical contribution? Companion Series Installments — Colquitt & George (2011), Part 1: Topic choice (Week 2, Tuesday) and Geletkanycz & Tepper (2012), Part 6: Discussing the implications (Week 9, Tuesday). Carousel Deck: W3 Tuesday · The Editor’s Desk 03 (9 portrait cards)."
        ]
      }
    ],
    examples: [
      {
        type: "Documented",
        label: "Consensus Creation Followed by Destruction (Staw, Bell, & Clausen, 1986)",
        text: "Nominated by an Outstanding Reviewer in Table 1, Staw, Bell, and Clausen framed two competing schools of thought on job attitudes, revealed that both shared an implicit assumption that attitudes stem from external situational factors (creating a higher-order consensus), and then overturned that consensus by demonstrating dispositional stability across time (Grant & Pollock, 2011)."
      },
      {
        type: "Illustrative",
        label: "Entering an Ongoing Conversation at a Gathering",
        text: "Problematizing works like joining an active discussion: saying ‘You forgot X’ (incompleteness) is polite and ignored; saying ‘You are all wrong’ (incommensurability) puts your reviewers on the defensive; saying ‘Your discussion misses a force that changes the outcome’ (inadequacy) shifts the room while keeping your audience engaged."
      },
      {
        type: "Contested",
        label: "Survivorship Bias & Genre Limits of the 24% Rule",
        text: "Because Grant and Pollock surveyed only Best Article winners and top North American/European editorial board members, we do not know how many rejected papers also underwent ten rewrites—making the 24% time figure a strong correlation rather than a causal guarantee. Moreover, the three-page empirical opening norm must be adapted for conceptual papers, qualitative monographs, and non-Western academic conventions."
      }
    ],
    limitations:
      "Grant and Pollock (2011) sample exclusively on award-winning empirical articles and AMJ editorial board members, introducing survivorship bias and North American/European genre norms. The three-page empirical introduction template does not transfer mechanically to pure theory articles, review essays, or doctoral thesis chapters, and overly polished framing (‘articles are like dates’) can inadvertently mask thin empirical execution if authors fall into overpromising."
  },
  {
    slug: "w3-saturday",
    wk: 3,
    day: "Saturday",
    seriesLabel: "The Theory Lab",
    title: "What Constitutes a Theoretical Contribution?",
    paperShort: "David A. Whetten (1989) • Academy of Management Review • Research Note B03",
    apaCitation:
      "Whetten, D. A. (1989). What constitutes a theoretical contribution? Academy of Management Review, 14(4), 490–495. https://doi.org/10.5465/amr.1989.4308371",
    pdfPath: "/theory-lab/W3_Saturday_TL.pdf",
    coreTakeaway:
      "‘What and How describe; only Why explains.’ A complete theoretical contribution balances comprehensiveness and parsimony across four building blocks—and when testing a model in a new cultural or institutional setting, it must improve the theoretical tool itself rather than merely reaffirming that it works or fails.",
    sections: [
      {
        heading: "1 · Start Here",
        body: [
          "Last Saturday, Sutton and Staw told us five things that are not theory. Useful, and incomplete. A list of what a thing is not leaves you knowing what to avoid and not what to build.",
          "This Saturday supplies the other half, written six years earlier by an incoming editor with the same problem and a different temperament. David Whetten had just taken over the Academy of Management Review and found he could not explain to authors what he wanted—not because he did not know, but because existing treatises on theory building used technical jargon that obfuscated rather than clarified feedback in editorial letters.",
          "So he wrote six pages offering four plain words. He was modest about what they were—calling the essay a ‘rudimentary effort’ and a ‘personal reflection’ rather than ‘official AMR dogma or ironclad rules.’ Thirty-seven years later, it is one of the most cited papers in management, and those four words are taught in doctoral programmes on every continent.",
          "Learning Outcomes: After reading this note, you should be able to (1) name the four building blocks of a theory and state which one does the explaining, (2) explain why adding a variable is almost never a contribution on its own, (3) articulate why showing that a Western theory works—or fails—in India is not by itself a theoretical contribution and what makes it one, and (4) run Whetten’s seven reviewer questions on your own manuscript."
        ]
      },
      {
        heading: "2 · The Original Scholarship & Forum Context",
        body: [
          "Publication Details: Academy of Management Review, Vol. 14, Issue 4 (October 1989), pp. 490–495. Length: Six pages. Type: Editor’s reflective essay. Author’s role at the time: Editor of AMR (Brigham Young University).",
          "The Forum It Belongs To: The October 1989 issue of AMR carried a landmark special forum on theory building edited by Andrew Van de Ven (pp. 486–594). Samuel Bacharach’s formal evaluation framework appeared immediately after Whetten (pp. 496–515, Week 6 Saturday), and Karl Weick’s ‘Theory construction as disciplined imagination’ appeared in the same issue (pp. 516–531, Week 4 Saturday). Sutton and Staw point readers back to this forum on the opening page of their 1995 essay.",
          "How to Read It: Six pages, crisp and conversational. Read it once with a highlighter for the four building blocks, and a second time with your own current manuscript beside the seven reviewer questions on page 494."
        ]
      },
      {
        heading: "3 · Detailed Explanation: The Four Building Blocks & What Counts as a Contribution",
        body: [
          "The Sentence the Whole Paper Rests On: ‘What and How describe; only Why explains.’ Data—whether qualitative or quantitative—characterize patterns; boxes and arrows map relationships; theory supplies the underlying explanation for why those patterns occur.",
          "1. What (Which factors belong?): The variables, constructs, or concepts that logically belong in the explanation. Two virtues compete here: comprehensiveness (are all relevant factors included?) and parsimony (should factors be deleted because they add little?). Whetten advises erring toward inclusion early—since it is easier to delete unnecessary elements than justify additions—while warning against throwing in the ‘kitchen sink.’",
          "2. How (How are those factors related?): Using ‘arrows’ to connect ‘boxes’ adds order and typically introduces causality. Crucially, Whetten protects theorists from premature empirical objections: ‘Although the researcher may be unable to adequately test these links, restrictions in methods do not invalidate the inherent causal nature of theory.’ Together, What and How constitute the domain or subject of the theory.",
          "3. Why (Why should anyone believe this?): The underlying psychological, economic, or social dynamics that justify the selection of factors and causal arrows—‘the theoretical glue that welds the model together.’ During theory development, logic replaces data as the basis for evaluation. As Whetten puts it: ‘If all links have been empirically verified, the model is ready for the classroom and is of little value in the laboratory.’",
          "4. Who, Where, When (Under what conditions does this hold?): The temporal and contextual factors setting the boundaries of generalizability—the range of the theory. Theorists often neglect these limits because they study phenomena in familiar surroundings at one point in time. While boundaries are often discovered through subsequent testing, inductive researchers bear a special duty to discuss contextual limits upfront because inductive meaning is derived from context.",
          "Propositions vs. Hypotheses & Field Degeneration: Whetten distinguishes propositions (relating concepts) from hypotheses (requiring empirical measures), warning authors never to use numbered propositions to summarize past literature—they must be logical deductions from your argument. He also offers a sharp diagnosis of academic debates: when a field loses sight of why it started an investigative journey, discourse degenerates into ‘heated methodological debates over how fast we are traveling.’",
          "What Counts as a Contribution Across the Four Blocks: Most scholars improve existing theories rather than inventing new ones from scratch. Changing the What alone rarely satisfies reviewers—quoting Poincaré, ‘a pile of stones is not a house’—unless a new variable reorganizes the causal map (such as adding growth-need strength to job design theory). Changing the Why is the richest and hardest route, typically achieved by importing metaphors or perspectives from other disciplines that overturn unrealistic assumptions. Changing Who, Where, When contains a dual trap: neither showing that a Western model fails in a new setting (e.g., a military sample) nor showing that it works as expected is a contribution on its own. Theorists must identify a prior theoretical reason to expect otherwise and revise the What and How so that ‘new applications improve the tool, not merely reaffirm its utility.’ Finally, strong critiques must target multiple elements, marshal logical, empirical, or epistemological evidence, and propose concrete remedies."
        ],
        figure: {
          caption: "Figure 1 · Whetten’s Four Building Blocks: Domain, Theoretical Glue & Boundary Range",
          nodes: [
            {
              tag: "Block 1 & 2 • Domain (Describes)",
              title: "What (Factors) + How (Arrows)",
              detail: "Selects constructs balancing comprehensiveness and parsimony, then connects them with directional causal arrows."
            },
            {
              tag: "Block 3 • Explanation (Explains)",
              title: "Why: The Theoretical Glue",
              detail: "Supplies the psychological, economic, or social dynamics justifying why the boxes and arrows hold—evaluated by logic, not full verification."
            },
            {
              tag: "Block 4 • Range (Delimits)",
              title: "Who, Where, When (Boundaries)",
              detail: "Sets temporal and contextual limits of generalizability; crossing boundaries counts only when anomalies improve the theory itself."
            }
          ]
        },
        table: {
          headers: ["Reviewer Question (Frequency Order)", "Core Diagnostic Test", "Editorial Consequence"],
          rows: [
            ["1. What’s new?", "Does the paper make a significant value-added contribution that alters extant views?", "Degree of conceptual change matters more than sheer breadth (scope)"],
            ["2. So what?", "Will the paper change the practice of organizational science in this area?", "Links to future research must be concrete and actionable"],
            ["3. Why so?", "Are the underlying logic, explicit assumptions, and evidence compelling?", "Failure here is fatal—logic replaces data in theory building"],
            ["4. Well done?", "Does it reflect seasoned thinking across multiple theoretical elements?", "Avoids superficial single-variable tweaks or straw-man critiques"],
            ["5. Done well?", "Is the manuscript well written, coherent, and enjoyable to read?", "Long enough to cover the subject, short enough to stay engaging"],
            ["6. Why now?", "Is the topic of contemporary relevance to organizational scholars?", "Papers perceived as antiquated or disconnected receive low marks"],
            ["7. Who cares?", "What proportion of the journal’s broad readership will care about this topic?", "Narrow-appeal topics are held to a higher bar on Questions 1 & 2"]
          ]
        }
      },
      {
        heading: "4 · Key Concepts",
        body: [
          "What (Factors): The constructs or variables included in an explanation, governed by the permanent tension between comprehensiveness and parsimony.",
          "How (Relationships): The directional patterns and causal links connecting constructs—forming, alongside What, the descriptive domain of a theory.",
          "Why (Theoretical glue): The underlying generative logic and assumptions explaining why factors are selected and why causal links operate; the sole element that explains rather than describes.",
          "Who, Where, When (Boundary conditions / Range): The contextual, population, and temporal limits within which a theory’s predictions hold.",
          "Propositions vs. hypotheses: Propositions state deduced relationships among abstract concepts; hypotheses state testable relationships among operationalized measures.",
          "The theoretical feedback loop: Whetten’s rule that testing a theory in a new setting must teach us something new about the theory itself—improving the tool rather than merely reaffirming or falsifying it in isolation.",
          "Scope vs. degree: Scope refers to how much of a field a contribution touches; degree refers to how radically it alters existing thinking. Degree carries greater weight in editorial decisions."
        ]
      },
      {
        heading: "5 · Theory Lab Interpretation: Poincaré’s House & Research From India",
        body: [
          "Poincaré Gives Us the Building: Whetten hands us Henri Poincaré’s image of stones and a house—let us carry it all the way through the four blocks. What is the stone: carefully selected materials, not a random heap. How is the architectural blueprint: which beam rests on which wall. Why is the structural engineering: the invisible load-bearing physics keeping the roof from collapsing. Who, Where, When is the soil survey: whether the house stands on bedrock, sand, or a seismic fault line. A paper with only What is a pile of stones; a paper with What and How is an impressive drawing; only when Why and boundary conditions are built in do you have a habitable structure.",
          "Six Words on Every Doctoral Syllabus: ‘What and How describe; only Why explains.’ Those six words unite Week 2 and Week 3 of this series. Sutton and Staw’s five non-theories (references, data, variable lists, diagrams, hypotheses) are all failures to supply the Why. Sutton and Staw name the symptom; Whetten names the missing organ.",
          "The Passage That Matters Most for Management Research in India: Whetten’s rules on Who, Where, and When are both an opening and a trap for scholars working outside North America and Western Europe. Showing that a Western theory works in an Indian firm sample is replication (‘quantitative expansion’). Showing that it fails in an Indian sample is merely an unexplained anomaly. A theoretical contribution emerges only when you identify a prior structural or cultural reason to expect the mechanism to operate differently—and then revise the What and How accordingly. When arguing that Lokasamgraha belongs in social entrepreneurship theory, the claim earns its place under Whetten’s standard only if it changes how the field explains mission-driven enterprise generally, rather than adding a culturally local item to a list of motivations.",
          "Where Whetten Is Weak: First, Whetten explicitly calls the essay a ‘personal reflection’ and warns against treating it as ‘ironclad rules,’ yet doctoral vivas worldwide often apply the four blocks as a rigid checklist. Second, boxes and arrows fit deductive variance models cleanly but fit longitudinal process theories poorly (a gap Ann Langley addresses in Week 18). Third, calling cross-contextual questions ‘nagging questions’ reveals the 1989 assumption that context was an external irritant rather than intrinsic to theory. Finally, the seven reviewer questions are ranked by frequency rather than severity—failing Question 3 (‘Why so?’) is fatal, whereas failing Question 5 (‘Done well?’) is fixable in revision."
        ],
        table: {
          headers: ["Poincaré Architectural Layer", "Whetten Block", "What a Paper Looks Like When It Stops Here"],
          rows: [
            ["Pile of Stones", "What only", "A list of constructs, variables, or literature themes with no relational structure"],
            ["Architectural Drawing", "What + How", "Neat boxes and directional arrows that describe patterns without explaining why they hold"],
            ["Engineered Building", "What + How + Why", "Causal logic welds the constructs together so readers understand the underlying mechanism"],
            ["Site-Tested Structure", "All Four (+ Who/Where/When)", "Explicit boundary conditions show where the mechanism holds, breaks, or transforms"]
          ]
        }
      },
      {
        heading: "6 · Apply the Learning: The Four-Block Audit & Two Diagnostic Tests",
        body: [
          "The Four-Block Out-Loud Test: Put your notes aside and answer Whetten’s four questions in one crisp sentence each: (1) What factors belong in my explanation, and why is every one necessary? (2) How are they connected, and in what causal direction? (3) Why does this relationship operate—what is the theoretical glue? (4) Who, Where, and When—under what exact boundary conditions does this hold or break? Next, name in a single word which block your contribution actually alters.",
          "The Poincaré Test (Variable Additions): Look at every new variable or moderator you propose. Are you adding another stone to the pile, or are you reorganizing the causal map so existing relationships take on new meaning?",
          "The Feedback-Loop Test (New Settings & Contexts): If your paper studies an under-researched geography, industry, or population, ask: ‘What did I learn about the theory itself?’ If the honest answer is ‘that it also works here’ or ‘that it doesn’t work here,’ return to the setting’s institutional or cultural logic to explain why and revise the model.",
          "The Seven-Question Pre-Submission Pass: Read your manuscript once for each question—What’s new? So what? Why so? Well done? Done well? Why now? Who cares?—paying special vigilance to ‘Why so?’ (Whetten’s Why) and ‘So what?’ (Davis’s practical significance test from Week 1)."
        ],
        table: {
          headers: ["Common Pushback", "Whetten’s Grounded Response"],
          rows: [
            ["‘Isn’t this framework just boxes and arrows?’", "No—boxes and arrows are What and How, which only describe; Whetten explicitly argues they are insufficient without Why."],
            ["‘I cannot empirically test every link in my model.’", "You do not have to: if every link is already verified, ‘the model is ready for the classroom and is of little value in the laboratory.’"],
            ["‘My contribution is testing a theory in a new context.’", "Context alone is quantitative expansion; state why the setting’s features should alter the mechanism and show how the model changes."]
          ]
        }
      },
      {
        heading: "7 · Further Reading & Series Continuation",
        body: [
          "Printed in the Same October 1989 AMR Forum: Weick, K. E. (1989). Theory construction as disciplined imagination. Academy of Management Review, 14(4), 516–531 (Week 4, Saturday—the mental process of theorizing alongside Whetten’s anatomy of the product); and Bacharach, S. B. (1989). Organizational theories: Some criteria for evaluation. Academy of Management Review, 14(4), 496–515 (Week 6, Saturday—formalizing falsifiability and utility across constructs, variables, and relationships).",
          "The Companion Negative List: Sutton, R. I., & Staw, B. M. (1995). What theory is not. Administrative Science Quarterly, 40(3), 371–384 (Week 2, Saturday).",
          "Whetten’s Methodological Source & Cross-Cultural Exemplar: Dubin, R. (1978). Theory building (rev. ed.). Free Press; and Maruyama, M. (1984). Alternative concepts of management: Insights from Asia and Africa. Asia Pacific Journal of Management, 1(2), 100–111.",
          "Later Evolution of the Debate: Corley, K. G., & Gioia, D. A. (2011). Building theory about theory building: What constitutes a theoretical contribution? Academy of Management Review, 36(1), 12–32 (Week 12, Saturday).",
          "Series 1 Navigation: Previous — A03 · The Editor’s Desk · Week 3, Tuesday: Grant & Pollock (2011), Setting the hook. Next — A04 · The Editor’s Desk · Week 4, Tuesday: Barney (2018), Positioning a theory paper. Then — B04 · The Theory Lab · Week 4, Saturday: Weick (1989), Theory construction as disciplined imagination. Carousel Deck: W3 Saturday · The Theory Lab 03 (9 portrait cards)."
        ]
      }
    ],
    examples: [
      {
        type: "Documented",
        label: "Growth-Need Strength in Job Design Theory (Reorganizing the Causal Map)",
        text: "Whetten (1989) illustrates a genuine What-level contribution with the introduction of growth-need strength into job design theory: adding that single moderator did not merely lengthen a list of variables—it reorganized the causal map by explaining why enriched jobs motivate some employees while overwhelming others."
      },
      {
        type: "Illustrative",
        label: "Replicating vs. Revising Theory in Indian Enterprises",
        text: "Testing a Western contracting model on 400 Indian firms and finding it holds is replication; finding it fails is an unexplained anomaly. Demonstrating that enduring community obligation alters how trust substitutes for formal contracts—and revising the model’s mechanisms accordingly—turns a regional sample into a theoretical contribution."
      },
      {
        type: "Contested",
        label: "Variance Boxes-and-Arrows vs. Longitudinal Process Theory",
        text: "While Whetten’s What, How, Why, and Who/Where/When vocabulary dominates variance-based theorizing, process scholars (such as Ann Langley, 1999) note that temporal emergence, recursive feedback loops, and narrative becoming do not decompose cleanly into static boxes and causal arrows."
      }
    ],
    limitations:
      "Whetten (1989) explicitly framed his six-page essay as an editor’s personal reflection rather than ironclad dogma, yet it is frequently applied as a rigid checklist. Its box-and-arrow architecture fits deductive variance theories far better than longitudinal process or interpretive scholarship, treats context (‘Who, Where, When’) largely as an external boundary discovered post hoc, and ranks the seven reviewer questions by frequency rather than fatal severity."
  },
  {
    slug: "w4-tuesday",
    wk: 4,
    day: "Tuesday",
    seriesLabel: "The Editor's Desk",
    title: "Positioning a Theory Paper for Publication",
    paperShort: "Jay B. Barney (2018) • Academy of Management Review • Research Note A04",
    apaCitation:
      "Barney, J. B. (2018). Editor’s comments: Positioning a theory paper for publication. Academy of Management Review, 43(3), 345–348. https://doi.org/10.5465/amr.2018.0170",
    pdfPath: "/theory-lab/W4_Tuesday_ED.pdf",
    coreTakeaway:
      "A theory paper’s introduction should compress into 1.5 manuscript pages across three disciplined paragraphs: (1) distill the scholarly conversation, (2) pivot with ‘However’ to an unresolved issue whose importance goes beyond ‘nobody has studied this,’ and (3) state a single declarative research question and preview the conclusion—after cutting 20% twice.",
    sections: [
      {
        heading: "1 · Start Here",
        body: [
          "Last Tuesday, Grant and Pollock told us that award-winning authors rewrite their introductions ten times and spend a quarter of their writing time on three pages. True, well evidenced, and not quite enough. It tells you how much effort to spend. It does not tell you what to type.",
          "This week’s paper does. Jay Barney, then editor of the Academy of Management Review, had been giving a talk on this subject to audiences around the world. In 2018 he wrote it down, producing the most unusually specific piece of advice in this entire series—not abstract principles or criteria, but an exact architecture for three paragraphs, down to the recommended first word of the second one.",
          "He knows how formulaic that sounds, and addresses it immediately: ‘This approach is not an algorithm for writing an introduction; its application still takes creativity, a commitment to clarity, and enormous work.’ Better still, he makes his advice falsifiable by applying the exact three-paragraph framework to write the introduction of his own editorial—inviting readers to inspect his working.",
          "Learning Outcomes: After reading this note, you should be able to (1) write the opening sentence of a theory paper purposefully rather than by habit, (2) explain why ‘nobody has studied this before’ is never a valid justification for a paper to exist, (3) structure three paragraphs that make a contribution visible in ninety seconds, and (4) calibrate introduction length and editing cuts to your target journal’s genre."
        ]
      },
      {
        heading: "2 · The Original Scholarship & Author Context",
        body: [
          "Publication Details: Academy of Management Review, Vol. 43, Issue 3 (July 2018), pp. 345–348. DOI: 10.5465/amr.2018.0170. Length: Four pages. Type: Editor’s comments (not peer reviewed).",
          "Who Is Writing: Context matters for how to read this advice. Barney authored the landmark 1991 paper establishing the resource-based view of the firm—one of the most cited works in management history. He is not a writing coach offering generic style tips; he is a theorist who built a foundational paradigm and then spent years as AMR editor watching hundreds of authors struggle to make their contributions legible.",
          "How to Read It: Four pages. Read the introduction first while counting its paragraphs and checking its opening words, then read the rest as an annotation of what those three paragraphs just did."
        ]
      },
      {
        heading: "3 · Detailed Explanation: The Three-Paragraph Architecture & Draconian Editing",
        body: [
          "The Problem He Is Solving: Barney opens by acknowledging existing guidance—that theory papers should be creative (Weick), interesting (Davis), built on clear constructs (Suddaby) and boundary conditions (Busse et al.), with provocative implications (Whetten). Yet those insights remain abstract and hard to execute on a blank page. Notice how Barney’s own opening paragraph models his rule: he names the conversation, distills what is known, and pivots with ‘However.’",
          "Paragraph 1 — Name and Distill the Conversation: Sentence 1 must explicitly identify the scholarly conversation the paper joins (Barney’s own first sentence names ‘how to write and publish theory papers in top management journals’). While inductive empirical papers may open with a phenomenon before shifting to theory, theory papers should open directly with the theoretical conversation. The next two or three sentences summarize main traditions and core findings. As Barney warns: ‘Armed with a computer and a reasonable bibliographic database, almost anyone can generate a long list of papers… This is different from knowing the literature well enough to distill its essential features into two or three sentences.’ Compression, not citation volume, demonstrates mastery.",
          "Paragraph 2 — Pivot With ‘However’ to a Consequential Unresolved Issue: Paragraph 2 identifies an unresolved theoretical issue and proves why it matters, signaled visibly by starting with ‘However.’ Legitimate justifications include unarticulated empirical implications, unexplored boundary conditions, relaxing a core assumption to alter predictions, or linking two previously separate theories. Barney’s sharpest warning targets the most common doctoral error: ‘One unacceptable reason why a theoretical issue is important is simply that it has not been addressed previously. There are literally thousands of issues associated with a particular theory that have not been addressed previously.’ Echoing Murray Davis (1971), an unstudied gap without stakes lands as ‘that’s irrelevant.’",
          "Paragraph 3 — State One Question Plainly & Preview the Answer: Sentence 1 begins directly: ‘The purpose of this paper is…’ followed by a single, simple, declarative research question—without ornament or suspense. Barney diagnoses three reasons authors fail here: (1) they do not yet understand their own question, (2) they are chasing multiple questions (‘papers that are about two or more research questions are usually about no research questions’), or (3) they hide behind an ‘exhaustive’ (or ‘exhausting’) literature review before stating the question. Multiple propositions are fine only when they explore dimensions of one core question. The remainder of Paragraph 3 states the paper’s conclusion (‘It concludes that X has an important impact on Y’) and a few major implications—without trying to summarize the entire theoretical argument (‘If this argument can be summarized in a single paragraph, it probably is not much of an argument’) and without listing secondary contributions to practice or teaching that dilute the main takeaway.",
          "Length & Draconian Editing (1.5 Pages, Cut 20% Twice): Barney recommends keeping the entire introduction to approximately 1.5 manuscript pages (with ‘no microfonts and no quarter-inch margins’). To achieve that precision, authors should write a full draft, cut 20%, and then cut 20% again—leaving roughly 64% of the original text. Busy reviewers have little patience for wading through seven pages of prose just to discover what a paper is about.",
          "Editorial Restraint (What He Does Not Claim): Barney closes with rare editorial humility: this structure is not the only valid format, a sharp introduction cannot rescue a thin paper, and applying—or ignoring—this template is never by itself a criterion for accepting or rejecting a manuscript at AMR. Yet while a strong introduction does not guarantee publication, an unclear one virtually guarantees rejection."
        ],
        figure: {
          caption: "Figure 1 · Barney’s 1.5-Page Theory Introduction Blueprint (3 Paragraphs · 90 Seconds)",
          nodes: [
            {
              tag: "Paragraph 1 • Anchor",
              title: "Name & Distill the Conversation",
              detail: "Sentence 1 names the target literature; 2–3 sentences distill core traditions and findings without turning into a literature review."
            },
            {
              tag: "Paragraph 2 • Pivot (‘However…’)",
              title: "Unresolved Issue + Stakes",
              detail: "Signal the turn with ‘However,’ specify the theoretical puzzle, and prove why resolving it matters beyond ‘nobody has studied this.’"
            },
            {
              tag: "Paragraph 3 • Commit (‘The purpose…’)",
              title: "One Question + Core Conclusion",
              detail: "State one declarative research question, preview the central conclusion and implications, and stop at ~1.5 pages after cutting 20% twice."
            }
          ]
        },
        table: {
          headers: ["Slot in Introduction", "Required Content", "Self-Diagnostic Test"],
          rows: [
            ["Paragraph 1 · Sentence 1", "The specific scholarly conversation you are joining", "Could a stranger identify your subfield from Sentence 1 alone?"],
            ["Paragraph 1 · Sentences 2–4", "Distillation of main research traditions & core findings", "Have you synthesized core logic, or dumped a citation list?"],
            ["Paragraph 2 · First Word", "‘However’ (or an equally unmistakable pivot)", "Is the exact boundary between received wisdom and tension visible?"],
            ["Paragraph 2 · Remainder", "The unresolved theoretical issue & why it matters", "Is your rationale stronger than ‘no prior study has examined this’?"],
            ["Paragraph 3 · Sentence 1", "‘The purpose of this paper is…’ + single question", "One plain declarative sentence—one question, zero ornament?"],
            ["Paragraph 3 · Remainder", "Direct preview of the answer & primary implications", "Did you state the conclusion without summarizing the whole argument?"],
            ["Entire Introduction", "~1.5 manuscript pages (standard font & margins)", "Did you draft, cut 20%, and cut 20% again (~64% remaining)?"]
          ]
        }
      },
      {
        heading: "4 · Key Concepts",
        body: [
          "Positioning: Making a paper’s theoretical contribution immediately visible and locatable—showing which conversation it enters, what puzzle it resolves, and what it concludes.",
          "The conversation: Anne Huff’s metaphor of scholarship as an ongoing dialogue; an author must establish which discussion they are entering before attempting to shift it.",
          "Distillation: Compressing a body of literature into two or three incisive sentences capturing its central traditions—demonstrating deep mastery rather than database-search volume.",
          "The unresolved theoretical issue: A specific conceptual tension, unexamined boundary condition, or questionable assumption whose resolution alters theoretical understanding—distinct from a mere empirical gap.",
          "The one-question rule: Every paper must answer a single central research question; papers attempting to answer two or more questions usually answer none.",
          "Draconian editing: Writing a complete draft, cutting 20%, and cutting 20% again so roughly two-thirds of the sharpest prose survives."
        ]
      },
      {
        heading: "5 · Theory Lab Interpretation: Why 1.5 Pages Differs From AMJ’s 3 Pages",
        body: [
          "Where the Blueprint Actually Hurts: Two slots in Barney’s table trip up almost every draft. First is the ‘why does it matter’ slot: writing ‘however, little research has examined X in context Y’ describes literature coverage, not theoretical importance—leaving out the sentence that must follow explaining why that absence distorts our understanding. Second is the one-sentence research question: when authors struggle to write one declarative sentence, it is usually because an empirical interest and a theoretical interest are tangled together. Separate them into two sentences, pick which one the paper actually answers, and move the other to future research.",
          "Resolving the Apparent Clash With Grant & Pollock (2011): Last Tuesday, Grant and Pollock recommended three double-spaced pages for an introduction; Barney recommends 1.5 manuscript pages. Same decade, same discipline, two flagship editors—and a factor of two between them. This is not contradiction; it is genre calibration. AMJ publishes empirical studies whose openings must hook readers, problematize a literature, and motivate a research design and dataset. AMR publishes pure theory, where the entire manuscript is the theoretical argument, so the opening needs half the space. Calibration follows the journal’s mission, echoing Kilduff (2007).",
          "What Self-Application Proves: Writing the editorial inside the exact three-paragraph form it prescribes makes Barney’s claim immediately falsifiable—readers can judge in four pages whether the structure reads fluidly or feels mechanical. Very few authors of writing advice submit their own prose to the rules they teach.",
          "Where the Essay Is Weak: First, although explicitly designed for conceptual papers at AMR, the template is often misapplied to qualitative inductive papers, where opening with an established theoretical conversation before presenting the empirical puzzle misrepresents inductive discovery. Second, ‘However’ has hardened into a minor doctoral dogma even though Barney called it merely ‘sufficient.’ Third, compressing complex process, multi-level, or comparative studies into a single question can artificially flatten linked inquiries. Finally, optimizing for 90-second reviewer legibility inherently favors work that fits recognizable conversations, penalizing truly novel ideas that must invent their own audience."
        ],
        table: {
          headers: ["Dimension", "Grant & Pollock (2011) · AMJ", "Barney (2018) · AMR"],
          rows: [
            ["Paper Genre", "Empirical hypothesis-testing & qualitative studies", "Pure conceptual / theory-building manuscripts"],
            ["Target Intro Length", "~3.0 double-spaced pages", "~1.5 manuscript pages (after two 20% cuts)"],
            ["Opening Move", "Provocative quote, vignette, or Main Street / Ivory Tower trend", "Sentence 1 directly names the target scholarly conversation"],
            ["Core Workload", "Hook + literature problematization + empirical design motivation", "Distill literature (¶1) → ‘However’ puzzle (¶2) → One question & answer (¶3)"]
          ]
        }
      },
      {
        heading: "6 · Apply the Learning: The Ten-Minute Blank-Page Rebuild & Six-Point Audit",
        body: [
          "The Ten-Minute Blank-Page Rebuild: Do not line-edit your existing introduction. Open a fresh blank document, hide your old draft, and write three paragraphs from scratch following Barney’s three slots (Conversation → ‘However’ + Stakes → ‘The purpose of this paper is…’ + Conclusion). Compare the two versions afterward: the rebuild is almost always half the length and exposes whether Paragraph 2 was previously missing.",
          "The Two-Cut Discipline: Take your drafted introduction and cut 20% of the word count, then cut 20% again. Target throat-clearing openers (‘In recent years, scholars have increasingly…’), redundant adjectives, and structural roadmap paragraphs (‘Section 2 reviews…’). Roughly 64% remains, and clarity rises sharply."
        ],
        table: {
          headers: ["Diagnostic Check", "What a Failure Signals"],
          rows: [
            ["1. Does Sentence 1 name the scholarly conversation?", "You opened with a broad truism, empirical setting, or method instead of the literature"],
            ["2. Are Sentences 2–4 distillation rather than a list?", "You pasted a string of citations instead of synthesizing core traditions"],
            ["3. Is there an unmistakable pivot (‘However’)?", "The reader cannot locate where existing consensus breaks down"],
            ["4. Is the importance stronger than ‘not yet studied’?", "You have described an empirical gap without a theoretical reason (Davis’s ‘irrelevant’)"],
            ["5. Can the research question fit in one plain sentence?", "Either the core question is still unformed or two separate papers are entangled"],
            ["6. Did you preview the conclusion, not summarize the logic?", "If your full theoretical argument fits in one paragraph, the argument may be thin"]
          ]
        }
      },
      {
        heading: "7 · Further Reading & Series Continuation",
        body: [
          "Companion Editorial by Barney: Barney, J. B. (2018). Editor’s comments: Theory contributions and the AMR review process. Academy of Management Review, 43(1), 1–4 (Week 7, Tuesday—explaining how AMR associate editors evaluate normal vs. revolutionary theory contributions).",
          "Empirical Counterpart on Introductions: Grant, A. M., & Pollock, T. G. (2011). Publishing in AMJ, part 3: Setting the hook. Academy of Management Journal, 54(5), 873–879 (Week 3, Tuesday).",
          "Works Cited in Barney’s Opening Paragraph: Davis, M. S. (1971). That’s interesting! (Week 1, Saturday); Whetten, D. A. (1989). What constitutes a theoretical contribution? (Week 3, Saturday); Weick, K. E. (1989). Theory construction as disciplined imagination (Week 4, Saturday); and Corley, K. G., & Gioia, D. A. (2011). Building theory about theory building (Week 12, Saturday).",
          "Additional AMR Craft Editorials Named by Barney: Suddaby, R. (2010). Editor’s comments: Construct clarity in theories of management and organization. Academy of Management Review, 35(3), 346–358; and Ragins, B. R. (2012). Editor’s comments: Reflections on the craft of clear writing. Academy of Management Review, 37(4), 493–501.",
          "Series 1 Navigation: Previous — B03 · The Theory Lab · Week 3, Saturday: Whetten (1989), What constitutes a theoretical contribution? Next — B04 · The Theory Lab · Week 4, Saturday: Weick (1989), Theory construction as disciplined imagination. Then — A05 · The Editor’s Desk · Week 5, Tuesday: Bono & McNamara (2011) on research design. Carousel Deck: W4 Tuesday · The Editor’s Desk 04 (9 portrait cards)."
        ]
      }
    ],
    examples: [
      {
        type: "Documented",
        label: "Barney’s Self-Exemplifying Editorial Introduction (2018)",
        text: "Barney constructs the opening of his own 2018 AMR editorial using the exact three-paragraph blueprint he prescribes: Paragraph 1 names the conversation on writing theory papers and distills prior guidance (Weick, Davis, Suddaby, Whetten); Paragraph 2 begins with ‘However’ to highlight that abstract advice remains hard to implement; Paragraph 3 opens with ‘The purpose of this paper is…’ to offer a concrete framing structure."
      },
      {
        type: "Illustrative",
        label: "Rewriting ‘Little Research Has Examined X’ Into a Theoretical Stake",
        text: "Writing ‘However, little research has examined community trust in high-altitude social enterprises’ states only a coverage gap. Revising it to ‘However, existing contracting theory assumes enforceable formal institutions; when exchange relies on enduring community obligation, transaction-cost mechanisms operate in reverse’ supplies the theoretical stake Barney requires."
      },
      {
        type: "Contested",
        label: "1.5-Page Theory Openings vs. Inductive & Paradigm-Shifting Papers",
        text: "While Barney’s three-paragraph structure maximizes 90-second reviewer legibility for deductive theory papers, qualitative inductive papers often need to open with an empirical mystery before introducing theory, and genuinely path-breaking work that lacks an established scholarly conversation can be penalized by templates expecting an immediate literature anchor."
      }
    ],
    limitations:
      "Barney (2018) calibrates his 1.5-page, three-paragraph structure specifically for deductive conceptual manuscripts at AMR rather than empirical or inductive qualitative papers (which require ~3 pages as in Grant & Pollock, 2011). Treating ‘However’ or the one-question rule as rigid dogma can flatten multi-level or process research, and optimizing for quick reviewer legibility favors papers that fit existing conversations over genuinely path-breaking ideas."
  },
  {
    slug: "w4-saturday",
    wk: 4,
    day: "Saturday",
    seriesLabel: "The Theory Lab",
    title: "Theory Construction as Disciplined Imagination",
    paperShort: "Karl E. Weick (1989) • Academy of Management Review • Research Note B04",
    apaCitation:
      "Weick, K. E. (1989). Theory construction as disciplined imagination. Academy of Management Review, 14(4), 516–531. https://doi.org/10.5465/amr.1989.4308385",
    pdfPath: "/theory-lab/W4_Saturday_TL.pdf",
    coreTakeaway:
      "Demanding empirical validation too early strangles theory building before it starts. Theorizing is an artificial selection process inside the researcher’s head—governed by three controllable dials (detailed problem statements, independent thought trials, and diverse, fixed selection criteria) where ‘that’s interesting’ substitutes for proof while ideas are still forming.",
    sections: [
      {
        heading: "1 · Start Here",
        body: [
          "Three Saturdays of this series have examined the finished artifact. Davis asked why some theories are remembered. Sutton and Staw listed what a theory is not. Whetten named the four building blocks a theory is made of. None of them tells you what happens in the quiet hours when you are actually trying to think of something.",
          "This Saturday opens that black box, beginning with a sharp diagnosis: ‘Theorists often write trivial theories because their process of theory construction is hemmed in by methodological strictures that favor validation rather than usefulness.’ Trivial theories do not come from lazy scholars—they come from well-trained ones taught to ask ‘Can I prove this?’ at the exact moment that is the wrong question.",
          "Weick argues that theorizing is an evolutionary process of variation, selection, and retention run inside your own mind—and because you control both the variation and the selection criteria, you can deliberately improve the quality of what survives. His title captures both halves of the craft: disciplined imagination.",
          "Learning Outcomes: After reading this note, you should be able to (1) explain why demanding proof too early produces dull theory, (2) name the three dials controlling theorizing quality and turn at least one this week, (3) spot when ten apparent ideas are really one dependent idea stretched out, and (4) explain what ‘that’s interesting’ does epistemologically during idea generation."
        ]
      },
      {
        heading: "2 · The Original Scholarship & How to Read It",
        body: [
          "Publication Details: Academy of Management Review, Vol. 14, Issue 4 (October 1989), pp. 516–531. DOI: 10.5465/amr.1989.4308385. Length: Sixteen pages. Part of AMR’s landmark October 1989 Special Forum on Theory Building alongside Whetten (pp. 490–495, Week 3 Saturday) and Bacharach (pp. 496–515, Week 6 Saturday).",
          "How to Read It: Weick writes in an associative, dense style that rewards slow reading and punishes skimming. Read the abstract first, then focus closely on the three core sections covering problem statements, thought trials, and selection criteria. Follow his running radar-navigation illustration throughout rather than treating it as mere decoration."
        ]
      },
      {
        heading: "3 · Detailed Explanation: Artificial Selection & The Three Dials",
        body: [
          "Decoupling Theorizing From Validation: Conventional methods training sidelines mapping, conceptual development, and speculative thought. Weick’s procedural core is clear: ‘Theory cannot be improved until we improve the theorizing process, and we cannot improve the theorizing process until we describe it more explicitly, operate it more self-consciously, and decouple it from validation more deliberately.’ Decoupling does not mean abandoning proof—it means separating generation from verification in time so bold conjectures are not killed at birth.",
          "Theory as a Dimension, Not a Category: Reframing Sutherland’s definition (‘an ordered set of assertions about a generic behavior or structure assumed to hold throughout a significantly broad range of specific instances’), Weick treats theory as a continuum rather than a binary box. The right question is not ‘Is this a theory?’ but ‘How much of a theory is this?’—anticipating his 1995 ASQ debate with Sutton and Staw (Week 8 Saturday). Quality rests on plausibility across seven indicators: interesting rather than obvious, irrelevant, or absurd (echoing Davis, 1971); obvious in novel ways; a source of unexpected connections; high in narrative rationality; aesthetically pleasing; or correspondent with presumed realities.",
          "The Evolutionary Model — Artificial Selection: Unlike biological evolution, where blind mutations face external environmental selection, theorizing is artificial selection (like a plant breeder): the researcher designs the problem trigger, generates mental conjectures (thought trials), and applies explicit selection tests. Because you control both variation and selection, you can turn three dials to raise theoretical quality.",
          "Dial 1 — Fuller Problem Statements: Organizational scholars pick urgent real-world problems rather than tool-driven puzzles, leaving problem statements broad in scope but thin in detail. Writing the problem out explicitly—surfacing hidden assumptions about actors, outcomes, and time—opens solution paths a compressed sentence hides.",
          "Dial 2 — Numerous, Independent Thought Trials: Human thinking is ‘grooved, habituated, redundant.’ Weick exposes this through Lave and March’s classic generalization ladder (‘Little men argue with big men’ → ‘Little people argue with big people’ → ‘Physically disadvantaged argue with advantaged’ → ‘Inequalities in one domain lead to aggression in another’). What looks like four thought trials is actually one trial repeated—committing both the independence failure (each step depends on the prior step) and the generality failure (by step four, the proposition no longer explains the original observation). At the field level, using Astley and Van de Ven’s four paradigms, five conjectures crossing quadrants outperform twenty generated inside one familiar quadrant. Remedies include strong classification, heterogeneous teams, eclecticism, and randomizing devices.",
          "Dial 3 — Diverse, Consistent Selection Criteria: Selection cannot rely solely on ‘Does this solve the problem?’ Theorists must weigh plausibility, coherence, elegance, simplicity, and usefulness—and lock those criteria in advance. Weick’s six-word warning exposes how scholars fool themselves: ‘Every conjecture can satisfy some criterion.’ Changing goalposts after seeing an idea destroys selection entirely.",
          "‘That’s Interesting’ as a Substitute for Validation & The Radar Illustration: Because empirical proof does not exist while a theory is still being built, the jolt of overturned assumptions (‘interest’ in Davis’s sense) serves as a legitimate surrogate for validation. Weick illustrates this through night radar navigation: a ship emits radar pulses (variation), reads returning echoes (selection), and steers safely by a screen representation rather than colliding with rocks. Shifting the frame, he asks why radar-equipped ships still collide—listing six genuinely independent conjectures (operator skill, screen design, visual illusion, stress/fatigue, insurance incentives, and Perrow’s explanation that captains normalize ambiguous signals as safe). Just as radar echoes substitute for physical collisions, interest substitutes for empirical proof until testing becomes possible."
        ],
        figure: {
          caption: "Figure 1 · Weick’s Artificial Selection Engine for Theory Construction",
          nodes: [
            {
              tag: "Dial 1 • Trigger (Variation Input)",
              title: "Detailed Problem Statement",
              detail: "Expand thin problem prompts into rich, explicit descriptions surfacing hidden assumptions about actors, outcomes, and time."
            },
            {
              tag: "Dial 2 • Search (Variation Volume & Independence)",
              title: "Heterogeneous Thought Trials",
              detail: "Generate multiple independent conjectures across theoretical quadrants rather than stretching one grooved idea up an abstraction ladder."
            },
            {
              tag: "Dial 3 • Filter (Disciplined Retention)",
              title: "Fixed, Multi-Criteria Selection",
              detail: "Apply diverse criteria (plausibility, explanatory power, simplicity, interest, usefulness) consistently without moving goalposts."
            }
          ]
        },
        table: {
          headers: ["Theorizing Dial", "What Weick Argues", "Common Failure Mode", "Practical Remedy"],
          rows: [
            ["1. Problem Statements", "Accuracy & detail trigger richer solution paths", "Wide scope, thin detail; hidden premises", "Triple the problem length; list every implicit assumption"],
            ["2. Thought Trials", "Quality rises with count & independence of conjectures", "Grooved thinking; dependent ladders (Lave & March)", "Cross paradigm quadrants; use heterogeneous teams or randomizers"],
            ["3. Selection Criteria", "Multiple diverse tests applied consistently", "Moving goalposts (‘every conjecture satisfies some criterion’)", "Write 4–5 fixed criteria down before evaluating any idea"]
          ]
        }
      },
      {
        heading: "4 · Key Concepts",
        body: [
          "Disciplined imagination: Theorizing modeled as controlled evolution—imagination supplies deliberate diversity in problem framing and conjectures, while discipline enforces consistent, pre-committed selection criteria.",
          "Artificial selection: Variation, selection, and retention operated intentionally by the theorist, who controls both conjecture generation and evaluation rules.",
          "Theory as a dimension: The view that generalizations vary by degree along a theoretical continuum rather than falling into a binary ‘theory vs. non-theory’ box.",
          "Thought trial: A mental simulation testing a conjecture against a problem statement; valuable only when trials are numerous and genuinely independent.",
          "Independence vs. generality failure: Two traps in abstraction ladders—deriving each idea from the previous one (creating an illusion of variation) and abstracting so far that the proposition no longer explains the starting observation.",
          "Interest as validation substitute: Using the recognition of overturned assumptions (Davis, 1971) as an interim selection signal when empirical proof is not yet possible."
        ]
      },
      {
        heading: "5 · Theory Lab Interpretation: The Half-Quoted Title & The One-Minute Test",
        body: [
          "The Quotation Always Cut in Half: Weick (1989) is arguably the most misquoted paper in management. Scholars invoke ‘disciplined imagination’ when they mean imagination alone—using Weick to defend loose speculation or resist methodological rigor. Read closely, Weick demands more criteria, more diverse criteria, and stricter consistency than standard methods require. His critique is not against rigor; it is against applying empirical verification prematurely during idea generation, when premature proof kills bold conjectures.",
          "How to Tell If Ten Ideas Are Really One: Lave and March’s ladder gives you a one-minute diagnostic. List the alternative explanations in your proposal and ask of each: ‘Could I have conceived this conjecture without first thinking of the one above it?’ If the answer is no, you have one idea with the abstraction dial turned—not independent thought trials. In practice, asking what an economist, a psychologist, and an anthropologist would each say about the exact same observation produces three rough, independent trials that outperform ten polished variations inside one paradigm.",
          "The Cheapest Dial Nobody Turns: Most researchers obsess over brainstorming conjectures while leaving Dial 1 untouched. Expanding a one-sentence problem statement to three times its length—spelling out who is involved, what counts as an outcome, and over what time horizon—frequently reveals two or three distinct research problems tangled inside one sentence, setting up Alvesson and Sandberg’s problematization method next week.",
          "Where the Paper Is Weak: First, Weick’s central proposition—that theory quality varies with problem detail, trial independence, and criterion diversity—remains largely untested empirically nearly four decades later. Second, the evolutionary metaphor can subtly imply that surviving ideas represent scientific progress, whereas fields can retain consensus-pleasing theories for decades without explaining reality (a critique Pfeffer sharpens in Week 20). Third, unlike Barney’s concrete paragraph-by-paragraph template on Tuesday, Weick offers meta-level guidance without specifying exact operational rules, wrapped in associative prose that demands patience."
        ],
        table: {
          headers: ["Lave & March Ladder Step", "Proposition", "Weick’s Diagnostic Verdict"],
          rows: [
            ["Rung 1 (Observation)", "Little men often start arguments in the presence of big men", "Concrete starting puzzle anchored in specific actors and behavior"],
            ["Rung 2 (Dependent Step)", "Little people often start arguments in the presence of big people", "Independence failure: mechanically derived from Rung 1, not a new trial"],
            ["Rung 3 (Dependent Step)", "Physically disadvantaged often start arguments with advantaged", "Still one grooved idea; broadens labels without adding mechanism"],
            ["Rung 4 (Over-Abstracted)", "Inequalities in one domain lead to aggression in another", "Generality failure: too abstract to explain why physical stature triggers arguments"]
          ]
        }
      },
      {
        heading: "6 · Apply the Learning: Turning All Three Dials This Week",
        body: [
          "Turn Dial 1 Today (Triple the Problem Statement): Take the core problem of your current manuscript and rewrite it at three times its present length. Explicitly state (a) who is involved, (b) what counts as an outcome, (c) the time horizon, and (d) what must be true for the problem to matter. Check whether one sentence was hiding multiple distinct puzzles.",
          "Turn Dial 2 This Week (Force Cross-Quadrant Trials): Audit your alternative explanations using the independence test (‘Could I have thought of B without A?’). Then write one rough conjecture each from three outside disciplines or paradigms—accepting crudeness during variation because selection comes later.",
          "Turn Dial 3 Before Evaluating (Lock the Goalposts): Write down four or five fixed selection criteria before scoring any conjecture so you cannot unconsciously shift standards to save a pet idea."
        ],
        table: {
          headers: ["Fixed Selection Criterion", "Diagnostic Question to Ask Every Conjecture", "What Failure Looks Like"],
          rows: [
            ["1. Explanatory Power", "Does this directly explain the specific observation that triggered the study?", "Over-abstracted propositions (Lave & March Rung 4)"],
            ["2. Plausibility", "Would a skeptical colleague find the underlying causal mechanism believable?", "Mechanisms that rely on implausible actor omniscience"],
            ["3. Simplicity", "Does it explain the phenomenon with fewer assumptions than rival conjectures?", "Over-engineered models loaded with ad hoc moderators"],
            ["4. Interest", "Does it challenge or overturn an assumption the audience currently holds?", "Safe truisms that confirm conventional wisdom (Davis, 1971)"],
            ["5. Usefulness", "Does anything concrete change in research or practice if this conjecture holds?", "Curiosities that fail the ‘so what?’ test"]
          ]
        }
      },
      {
        heading: "7 · Further Reading & Act I Closure",
        body: [
          "The Direct Sequel (Week 8, Saturday): Weick, K. E. (1995). What theory is not, theorizing is. Administrative Science Quarterly, 40(3), 385–390—expanding his claim that theory is a continuum of theorizing rather than a static binary category.",
          "Companion Essays in the October 1989 AMR Forum: Whetten, D. A. (1989). What constitutes a theoretical contribution? Academy of Management Review, 14(4), 490–495 (Week 3, Saturday); and Bacharach, S. B. (1989). Organizational theories: Some criteria for evaluation. Academy of Management Review, 14(4), 496–515 (Week 6, Saturday).",
          "Foundational Sources Cited by Weick: Campbell, D. T. (1974). Evolutionary epistemology (in P. A. Schilpp, Ed., The philosophy of Karl Popper, Open Court); Merton, R. K. (1968). On sociological theories of the middle range (Week 10, Saturday); and Lave, C. A., & March, J. G. (1975). An introduction to models in the social sciences (Harper & Row).",
          "Series 1 Navigation & Act I Closure: Previous — A04 · The Editor’s Desk · Week 4, Tuesday: Barney (2018), Positioning a theory paper. Next — A05 · The Editor’s Desk · Week 5, Tuesday: Bono & McNamara (2011) on research design. Then — B05 · The Theory Lab · Week 5, Saturday: Alvesson & Sandberg (2011) on problematization. Carousel Deck: W4 Saturday · The Theory Lab 04 (9 portrait cards). Note: This research note closes Act I of Series 1 (Weeks 1–4, eight foundational works); from Week 5, the series turns to problematization, research design, and formal theory evaluation."
        ]
      }
    ],
    examples: [
      {
        type: "Documented",
        label: "The Night Radar Navigation & Ship Collision Parallel",
        text: "Weick (1989) uses radar both as a metaphor for theorizing—emitting pulses (variation) and reading screen echoes (selection) to steer without hitting rocks—and as a substantive puzzle: why do radar-equipped ships still collide? Generating six distinct conjectures (skill, screen design, illusion, stress, insurance incentives, and Perrow’s normalization of ambiguous signals) demonstrates independent thought trials in action."
      },
      {
        type: "Illustrative",
        label: "Cross-Disciplinary Thought Trials on One Observation",
        text: "Rather than generating five minor variations inside organizational behavior, asking how an economist (incentive alignment), a cognitive psychologist (attentional tunneling), and an anthropologist (ritual deference to hierarchy) would each explain the same organizational failure produces three genuinely independent conjectures."
      },
      {
        type: "Contested",
        label: "Untested Evolutionary Model vs. Prescriptive Precision",
        text: "While Weick’s evolutionary model captures the messy cognitive reality of early theorizing, his core causal claim—that problem detail, trial independence, and criterion diversity produce superior theory—remains empirically untested, and evolutionary retention can preserve consensus-pleasing theories that explain little (a critique Pfeffer advances in Week 20)."
      }
    ],
    limitations:
      "Weick (1989) offers a rich phenomenological account of how theorizing unfolds before formal testing, yet his central prediction—that theory quality varies with problem detail, trial independence, and criterion diversity—remains largely untested empirically. Evolutionary selection can also retain consensus-pleasing ideas rather than accurate ones, and his associative prose gives fewer operational instructions than structured frameworks like Barney (2018)."
  },
  {
    slug: "w5-tuesday",
    wk: 5,
    day: "Tuesday",
    seriesLabel: "The Editor's Desk",
    title: "Publishing in AMJ, Part 2: Research Design",
    paperShort: "Joyce E. Bono & Gerry McNamara (2011) • Academy of Management Journal • Research Note A05",
    apaCitation:
      "Bono, J. E., & McNamara, G. (2011). From the editors. Publishing in AMJ, part 2: Research design. Academy of Management Journal, 54(4), 657–660. https://doi.org/10.5465/amj.2011.64869441",
    pdfPath: "/theory-lab/W5_Tuesday_ED.pdf",
    coreTakeaway:
      "Alongside topic choice, research design is the second decision that generally cannot be fixed during journal revision. Most management questions secretly imply change or causation—and when researchers pair a change question with single-wave cross-sectional data, no statistical estimator can rescue the mismatch.",
    sections: [
      {
        heading: "1 · Start Here",
        body: [
          "Two editors of the Academy of Management Journal sit down to write about research design, and they begin by admitting that they have nothing new to tell you: every doctoral scholar takes a methods course teaching that design should follow the research question and avoid threats to validity.",
          "Pause on that opening. Instead of delivering another textbook lecture on validity, Bono and McNamara examined their own editorial decision letters from the past year and catalogued which design failures actually led to rejection at AMJ. That produces a far more practical—and uncomfortable—document: not an abstract ideal of good design, but an empirical map of what fails on the receiving end.",
          "Beneath their entire catalogue sits one sentence connecting this installment to Week 2: ‘The fundamental design of a study cannot be altered during the revision process.’ Week 2 showed that topic choice is largely irreversible; this week names the second irreversible decision. Both are settled before a single word of the manuscript is drafted.",
          "Learning Outcomes: After reading this note, you should be able to (1) explain why most management research questions are implicitly about change and what that means for cross-sectional data, (2) run a one-sentence verb test on your research question to spot a design mismatch, (3) justify every control variable individually using the three-condition test or drop it, and (4) explain why claiming a theoretical mechanism creates an empirical measurement obligation."
        ]
      },
      {
        heading: "2 · The Original Scholarship & Author Pairing",
        body: [
          "Publication Details: Academy of Management Journal, Vol. 54, Issue 4 (August 2011), pp. 657–660. DOI: 10.5465/amj.2011.64869441. Length: Four pages. Type: From the Editors (Part 2 of the seven-part ‘Publishing in AMJ’ series; not peer reviewed).",
          "Why the Pairing of Authors Matters: Joyce Bono researches leadership and personality in the micro tradition using surveys and experiments; Gerry McNamara researches strategic decision-making and governance in the macro tradition using archival and panel data. The editorial pairs one scholar from each side to show that the exact same three families of design failure recur across the micro-macro divide.",
          "How to Read It: Four pages structured around three failure families. Read it alongside your current project outline and mark the paragraph describing a compromise you are considering—there is almost certainly one."
        ]
      },
      {
        heading: "3 · Detailed Explanation: Three Families of Design Failure & The Multi-Study Remedy",
        body: [
          "The Practical Predicament: Matching design to question is as much art as science, and external access constraints frequently limit optimal designs. However, Bono and McNamara warn: ‘if such constraints become the central driver of design decisions, the outcome is a manuscript with many plausible alternative explanations for the results, which leads ultimately to rejection.’ Access constraints do not cause rejection—designing around access constraints without adjusting the research question does.",
          "Family 1 — Mismatch Between Question and Design (The Largest Failure): Cross-sectional data are not inherently flawed, nor are AMJ editors biased against them. Rejection happens because most management questions implicitly address change or causality—whether leadership changes affect firm investment (macro) or managerial behaviors reduce employee turnover (micro). As the editors state bluntly: ‘Researchers simply cannot develop strong causal attributions with cross-sectional data, nor can they establish change, regardless of which analytical tools they use.’ Neither SEM nor instrumental variables creates a second time point that was never measured. By contrast, Nyberg, Fulmer, Gerhart, and Carpenter (2010) used panel data and fixed-effects regression to model within-firm changes in CEO-shareholder alignment over time. Similarly, sample and procedure fit depends on the question: asking undergraduates with minimal work experience to make executive hiring decisions is a poor fit, whereas asking those same students to choose which manager they prefer to work for in a scenario experiment fits cleanly (just as Devers, Wiseman, & Holmes, 2007, matched executive MBAs with contingent-pay experience to stock-option valuation). Crucially, authors must explicitly justify sample and procedural fit inside the manuscript.",
          "Family 2 — Measurement and Operationalization: Validity cannot be retrofitted after data collection. Authors must bound constructs clearly to avoid Block’s (1995) jingle-jangle fallacies (assuming identical labels measure identical constructs, or different labels measure different ones) and avoid ‘construct drift’—introducing organizational legitimacy in the front end and discussing reputation or status by the Discussion section. Three specific errors dominate: (a) inappropriate adaptation of scales—dropping or rewriting items without printing full items in an appendix, demonstrating convergent validity against the full scale, or testing nomological network correlations; (b) inappropriate application—repurposing an archival proxy (such as restaurant format changes, previously used for strategic change) to measure an unrelated construct like organizational search; and (c) common method variance—collecting predictors and criteria from the same source via one method, inflating correlations through rater, item, or context effects. Sloppy operationalization also prevents future meta-analyses from cumulating knowledge.",
          "Family 3 — Model Specification (Controls and Mediators): Control variables belong in a model only when they pass three conditions: (1) a theoretical or empirical expectation of correlation with the dependent variable, (2) a strong expectation of correlation with the independent variable(s), and (3) a logical reason the variable is not itself a central predictor or mediator. Omitting qualifying controls creates omitted variable bias; dumping in standard controls without justification consumes degrees of freedom and distorts Type I and Type II error rates. Equally critical is operationalizing mediators: claiming a mechanism in theory creates an empirical duty to measure it. In mature literatures such as transformational leadership, studying single mediators in isolation—ignoring conceptually related, already-established mediators—prevents authors from proving that their proposed mechanism adds genuine novelty.",
          "The Pragmatic Remedy — Series of Studies: Because virtually every single-study design has validity trade-offs, Bono and McNamara urge authors to stop trying to build one flawless study and instead combine multiple studies or samples whose strengths offset each other—such as pairing a field survey with a controlled laboratory experiment (Grant & Berry, 2011) or testing robustness across multiple industry datasets (Beck, Brüderl, & Woywode, 2008). Notably, AMJ explicitly permits multi-study manuscripts to exceed its standard forty-page guideline."
        ],
        figure: {
          caption: "Figure 1 · Bono & McNamara’s Three Families of Design Rejection & The Multi-Study Remedy",
          nodes: [
            {
              tag: "Failure Family 1 • Largest Cause",
              title: "Question–Design Mismatch",
              detail: "Testing implicit change or causal verbs with single-wave cross-sectional data, or failing to justify sample and temporal procedure fit."
            },
            {
              tag: "Failure Family 2 • Construct Integrity",
              title: "Measurement & Construct Drift",
              detail: "Jingle-jangle confusion, shifting constructs between intro and discussion, unvalidated scale cuts, mismatched archival proxies, and CMV."
            },
            {
              tag: "Failure Family 3 • Causal Architecture",
              title: "Misspecified Controls & Mediators",
              detail: "Ritualistic control blocks failing the three-condition test, or claiming mediating mechanisms without measuring or comparing rival paths."
            }
          ]
        },
        table: {
          headers: ["Design Dimension", "Weak / Rejected Execution", "Strong / Publishable Execution"],
          rows: [
            ["Change & Causal Questions", "Cross-sectional survey analyzed with SEM to claim X ‘increases’ or ‘drives’ Y", "Panel fixed-effects design (Nyberg et al., 2010) or randomized experiment"],
            ["Convenience Samples", "Undergraduates making executive hiring decisions they have never faced", "Undergraduates selecting a preferred supervisor, or eMBAs valuing stock options"],
            ["Scale Adaptation", "Cutting items silently without appendix disclosure or validity checks", "Full items in appendix + convergent validity subsample + nomological tests"],
            ["Control Variables", "Importing a standard demographic/firm block ‘consistent with prior work’", "Individually justifying each control via DV link, IV link, and non-mediator role"],
            ["Mediating Mechanisms", "Theorizing why A affects B without measuring M, or ignoring known rivals", "Directly measuring M alongside established rival mechanisms in mature fields"],
            ["Handling Constraints", "Compromising heavily inside one flawed study and apologizing in Limitations", "Pairing two modest studies with complementary validity strengths (e.g., field + lab)"]
          ]
        }
      },
      {
        heading: "4 · Key Concepts",
        body: [
          "Design–question match: The central criterion of empirical research design—whether the chosen data structure, sample, and timeline can logically answer the exact research question posed.",
          "The implicit change question: Any research question framed around effects, reductions, drivers, or consequences—which inherently requires longitudinal measurement or experimental manipulation rather than single-wave cross-sectional data.",
          "Jingle-jangle fallacies (Block, 1995): The jingle fallacy assumes two scales sharing the same label measure the same construct; the jangle fallacy assumes two scales with different labels measure distinct constructs.",
          "Construct drift: Introducing and measuring one construct in the front end of a paper while interpreting findings in the Discussion through a neighboring construct (e.g., shifting from legitimacy to reputation).",
          "Common method variance (CMV): Systematic measurement error produced when predictor and outcome variables come from the same respondent via the same method at the same time.",
          "The three-condition control test (Becker, 2005): A control variable earns inclusion only if it correlates with the DV, correlates with the IV, and is not itself a core theoretical predictor or mediator.",
          "The mediator obligation: Theorizing a causal mechanism in an empirical paper obligates the researcher to operationalize and test it—and to benchmark it against known rival mediators in mature domains.",
          "Series-of-studies remedy: Overcoming the inevitable validity limits of any single study by combining multiple studies or samples with non-overlapping weaknesses."
        ]
      },
      {
        heading: "5 · Theory Lab Interpretation: The Two Locked Doors & The Verb Test",
        body: [
          "The Two Doors That Lock Behind You: Read alongside Week 2 (Colquitt & George on topic choice), this editorial reveals the true structure of the seven-part ‘Publishing in AMJ’ series. Five of the seven stages—introductions, hypothesis grounding, methods reporting, discussion, and qualitative framing—can be revised substantially between review rounds. Two decisions generally cannot be rescued once data collection ends: topic choice and core research design. Both are made before writing begins, often under time or access pressure, without realizing that the door has just locked.",
          "Inference vs. Data Hierarchy: A quick reading of Bono and McNamara often produces the myth that AMJ rejects cross-sectional data out of hand. The editors explicitly state the opposite: cross-sectional designs are valuable when matched to cross-sectional questions (such as explaining structural configurations or contemporaneous variance across populations). When a scholar holds a strong cross-sectional dataset paired with a longitudinal question, apologizing in the Limitations section does nothing, and reaching for a fancier estimator fails. The only productive fix is changing the question to match what the data can genuinely answer.",
          "The Thirty-Second Verb Test: Write your research question in one sentence and circle the main verb. If the verb is increases, reduces, leads to, shapes, drives, constrains, improves, or causes, your question is about change or causation. If your data were collected at a single point in time, you have an immediate design–question mismatch—catchable on a one-page proposal before spending a rupee on fieldwork.",
          "What This Means for Research in India (And Constrained Settings): Scholars studying Indian enterprises—especially informal, rural, or high-altitude ventures—frequently face genuine barriers to multi-year panel access, making single-wave surveys the default design. Rather than importing a longitudinal question and apologizing for cross-sectional data, two high-leverage moves emerge from Bono and McNamara’s closing advice: (1) deploy a multi-study design—such as pairing a cross-sectional field survey of enterprises with a controlled scenario experiment testing the causal mechanism, or adding pre-survey qualitative interviews to verify the mechanism on the ground; or (2) let the setting inspire questions about cross-sectional variation and configuration that single-wave data answer cleanly.",
          "Where the Editorial Is Weak: First, its outlook is almost exclusively quantitative—interpretive and inductive researchers must wait until Part 7 of the series (Bansal & Corley, 2012, Week 17 Tuesday) for guidance calibrated to qualitative design. Second, a catalogue of rejection reasons at one flagship journal is an empirical frequency list rather than a comprehensive theory of research design. Third, while design is fixed within a single review cycle, rejected cross-sectional studies often evolve into pilot studies or Wave 1 baselines over a multi-year research program."
        ],
        table: {
          headers: ["Control Variable Condition", "Diagnostic Check", "Consequence of Violating"],
          rows: [
            ["Condition 1 · DV Link", "Is there a strong theoretical or empirical expectation it correlates with the dependent variable?", "Including irrelevant variables wastes degrees of freedom and inflates error"],
            ["Condition 2 · IV Link", "Is there a strong expectation it correlates with the hypothesized predictor(s)?", "Without IV correlation, the variable cannot confound the focal relationship"],
            ["Condition 3 · Non-Central Role", "Is there a logical reason it is neither a focal predictor nor a mediating mechanism?", "Controlling for a mediator artificially suppresses the true causal effect"]
          ]
        }
      },
      {
        heading: "6 · Apply the Learning: The Thirty-Second Verb Test & Ten-Point Design Audit",
        body: [
          "Run the Thirty-Second Verb Test: Write your research question in one sentence. Check two boxes: (1) Does the main verb describe change or causal impact? (2) Were your data collected at one point in time? Two checkmarks mean a design–question mismatch—revise the research question before touching your statistical software.",
          "Run the Controls Purge: List every control variable in your regression table and write one sentence beside each proving Conditions 1, 2, and 3. Drop any control inherited purely ‘because prior studies included it.’ Most drafts shed a third of their controls and become far easier to defend.",
          "Run the Mediator Check: Write ‘A affects B because of M.’ Verify first that M is directly measured, and second that you have accounted for established, conceptually related mediators rather than treating M as if it operates in a vacuum."
        ],
        table: {
          headers: ["Design Audit Check", "Specific Failure It Prevents"],
          rows: [
            ["1. Question–Design Alignment", "Asking a longitudinal change question with single-wave cross-sectional data (Family 1)"],
            ["2. Sample Fit & Justification", "Using convenience samples without a task-experience match or explicit rationale in the text"],
            ["3. Temporal Procedure Match", "Compressing multi-stage feedback and decision processes into one brief lab session"],
            ["4. Construct Boundaries", "Jingle-jangle fallacies from overlapping or vaguely bounded construct definitions (Family 2)"],
            ["5. Zero Construct Drift", "Shifting from one construct in the Introduction to a neighboring term in the Discussion"],
            ["6. Scale Adaptation Evidence", "Shortening or rewording validated scales without an appendix list and validity checks"],
            ["7. Source / Method Separation", "Common method variance from single-source, single-survey predictor and outcome measures"],
            ["8. Three-Condition Controls", "Ritualistic control blocks that soak up degrees of freedom or mask mediation (Family 3)"],
            ["9. Measured & Rival Mediators", "Theorizing mechanisms without measuring them or ignoring known competing pathways"],
            ["10. Multi-Study Triangulation", "Relying on one compromised study when two modest studies with distinct strengths could triangulate"]
          ]
        }
      },
      {
        heading: "7 · Further Reading & Series Continuation",
        body: [
          "Rest of the ‘Publishing in AMJ’ Series in Series 1: Colquitt, J. A., & George, G. (2011). Part 1: Topic choice (Week 2, Tuesday—the other irreversible decision); Grant, A. M., & Pollock, T. G. (2011). Part 3: Setting the hook (Week 3, Tuesday); Sparrowe, R. T., & Mayer, K. J. (2011). Part 4: Grounding hypotheses (Week 6, Tuesday); Zhang, Y., & Shaw, J. D. (2012). Part 5: Crafting the methods and results (Week 8, Tuesday); Geletkanycz, M., & Tepper, B. J. (2012). Part 6: Discussing the implications (Week 9, Tuesday); and Bansal, P., & Corley, K. (2012). Part 7: What’s different about qualitative research? AMJ, 55(3), 509–513 (Week 17, Tuesday).",
          "Foundational Methodological Sources Cited: Becker, T. E. (2005). Potential problems in the statistical control of variables in organizational research. Organizational Research Methods, 8(3), 274–289; Podsakoff, P. M., MacKenzie, S. B., Lee, J.-Y., & Podsakoff, N. P. (2003). Common method biases in behavioral research. Journal of Applied Psychology, 88(5), 879–903; Block, J. (1995). A contrarian view of the five-factor approach to personality description. Psychological Bulletin, 117(2), 187–215; and Suddaby, R. (2010). Construct clarity in theories of management and organization. Academy of Management Review, 35(3), 346–358.",
          "Worked Exemplars Praised by Bono & McNamara: Nyberg, A. J., Fulmer, I. S., Gerhart, B., & Carpenter, M. A. (2010). Agency theory revisited: CEO return and shareholder interest alignment. AMJ, 53(5), 1029–1049 (panel fixed effects); Devers, C. E., Wiseman, R. M., & Holmes, R. M. (2007). The effects of endowment and loss aversion in managerial stock option valuation. AMJ, 50(1), 191–208 (experience-matched sample); and Grant, A. M., & Berry, J. W. (2011). The necessity of others is the mother of invention. AMJ, 54(1), 73–96 (field + lab multi-study design).",
          "Series 1 Navigation: Previous — B04 · The Theory Lab · Week 4, Saturday: Weick (1989), Theory construction as disciplined imagination. Next — B05 · The Theory Lab · Week 5, Saturday: Alvesson & Sandberg (2011), Generating research questions through problematization. Then — A06 · The Editor’s Desk · Week 6, Tuesday: Sparrowe & Mayer (2011) on grounding hypotheses. Carousel Deck: W5 Tuesday · The Editor’s Desk 05 (9 portrait cards)."
        ]
      }
    ],
    examples: [
      {
        type: "Documented",
        label: "The Same 100 Undergraduates: Poor Fit vs. Good Fit",
        text: "Bono and McNamara (2011) contrast two uses of an undergraduate sample: asking students with little work experience to make executive hiring decisions is a disqualifying mismatch, whereas asking those same students in a scenario experiment to choose which manager they prefer to work for matches their lived experience cleanly."
      },
      {
        type: "Illustrative",
        label: "The Thirty-Second Verb Test on a Cross-Sectional Proposal",
        text: "If a proposal asks ‘How does founder social capital increase venture survival?’ and collects data in a single survey wave, the verb ‘increase’ signals an implicit change claim that cross-sectional data cannot test—requiring either a multi-wave/multi-study design or reframing around cross-sectional variation."
      },
      {
        type: "Contested",
        label: "Quantitative Focus & Design Irreversibility Across Project Lifecycles",
        text: "While Bono and McNamara’s three failure families capture common quantitative rejection triggers at AMJ, they omit qualitative inductive design (covered in Part 7 by Bansal & Corley, 2012), and designs that cannot be fixed within one journal review round can still be salvaged across a multi-year program as pilots or Wave 1 baselines."
      }
    ],
    limitations:
      "Bono and McNamara (2011) catalogue quantitative rejection patterns observed during one editorial term at AMJ rather than offering a universal philosophy of research design. Qualitative and interpretive designs fall outside its scope (addressed later in Part 7 of the series), and while core design flaws cannot be repaired during a single journal revision cycle, rejected cross-sectional datasets can often serve as pilot studies or baseline waves in multi-study programs."
  },
    {
    slug: "w5-saturday",
    wk: 5,
    day: "Saturday",
    seriesLabel: "The Theory Lab",
    title: "Generating Research Questions Through Problematization",
    paperShort: "Mats Alvesson & Jörgen Sandberg (2011) • Academy of Management Review • Research Note B05",
    apaCitation:
      "Alvesson, M., & Sandberg, J. (2011). Generating research questions through problematization. Academy of Management Review, 36(2), 247–271. https://doi.org/10.5465/amr.2009.0188",
    pdfPath: "/theory-lab/W5_Saturday_TL.pdf",
    coreTakeaway:
      "Gap-spotting accepts the very assumptions that define a field’s boundaries, making it self-limiting by design. Problematization turns ‘common-sense truths’ into testable assumptions across five levels—without sliding into prepackaged critique—and builds an alternative assumption ground that sits between obvious and absurd.",
    sections: [
      {
        heading: "1 · Start Here",
        body: [
          "Four weeks of this series have told you that filling a gap is not a reason. Jay Barney called it ‘one unacceptable reason.’ An AMJ reviewer wrote ‘not all gaps need to be filled.’ Grant and Pollock urged authors to problematize rather than poke. Murray Davis argued that influence turns on overturning an assumption an audience holds. All of them tell you what not to do—none tells you how to do the alternative.",
          "***Generating Research Questions Through Problematization*** does. Alvesson and Sandberg open by placing two familiar facts side by side and exposing their contradiction: the field agrees, after Davis (1971), that great theories challenge assumptions—yet the field almost never generates research questions that way.",
          "Instead, ‘established ways of generating research questions rarely express more ambitious and systematic attempts to challenge the assumptions underlying existing theories. Instead, they mainly try to identify or create gaps in existing literature that need to be filled.’ The sentence this paper is remembered for captures the cost: ‘Gap-spotting tends to underproblematize existing literature and, thus, reinforces rather than challenges already influential theories.’",
          "Learning Outcomes: After reading this note, you should be able to (1) name the three varieties of gap-spotting and identify which one your current project uses, (2) explain why a gap is visible only to someone who has accepted the assumptions defining its edges, (3) locate any assumption at one of five levels and say who holds it, (4) run the six principles on a single exemplar paper rather than an entire literature, and (5) explain why deeper assumptions are not automatically better targets."
        ]
      },
      {
        heading: "2 · The Original Scholarship & How to Read It",
        body: [
          "Publication Details: ***Academy of Management Review***, Vol. 36, Issue 2 (April 2011), pp. 247–271. DOI: 10.5465/amr.2009.0188. Length: Twenty-four pages. Type: Peer-reviewed theoretical and methodological article (not an editorial).",
          "Why It Pairs With This Week’s Tuesday: Bono and McNamara (2011) show how to align research design with a research question. Alvesson and Sandberg address the logically prior step—how to construct the research question itself before design begins.",
          "How to Read It: Twenty-four pages, best read non-linearly on a first pass. Read the first four pages for the diagnosis, jump directly to the typology of five assumptions roughly a third of the way in (one of the most reusable pages in the entire series), then read the six principles. Save the extended worked example on ***Dutton, Dukerich, and Harquail (1994)*** for a second reading."
        ]
      },
      {
        heading: "3 · Detailed Explanation: Why Gap-Spotting Dominates, Five Assumption Levels & Six Principles",
        body: [
          "The Diagnosis (With Evidence Attached): That management research relies overwhelmingly on gap-spotting is documented, not anecdotal. Locke and Golden-Biddle (1997) examined 82 qualitative articles in ***Administrative Science Quarterly*** and ***Academy of Management Journal*** (1976–1996): all but 8 constructed their contribution by arguing the literature was incomplete or overlooked a perspective. Sandberg and Alvesson’s own review of 52 articles (2003–2005) across ***ASQ***, ***Journal of Management Studies***, ***Organization***, and ***Organization Studies*** found that every single study generated its research question by identifying or constructing a gap.",
          "Three Varieties of Gap-Spotting: Gap-spotting is rarely effortless—it often requires creative literature arrangement (such as synthesized coherence, citing previously unconnected streams together). Its three forms—confusion spotting (resolving competing explanations), neglect spotting (scanning for overlooked areas), and application spotting (extending an existing theory to a new setting)—all leave underlying assumptions untouched.",
          "Why the Objection Is Architectural: A gap exists only relative to a literature’s boundaries. To spot a gap, you must already accept the assumptions that placed those edges there. If you reject those assumptions, what you see is not a gap—it is a disagreement. Gap-spotting can extend a conversation; by construction, it cannot question one.",
          "Why Everyone Does It Anyway (Three Sociological Forces): (1) System incentives—Linda Johanson, managing editor of ***ASQ*** for 26 years after reading over 19,000 reviews, advised authors that without a convincing gap argument they will struggle to show a contribution; (2) Career politics—questioning assumptions challenges senior scholars, reviewers, and editors who built their careers on them; and (3) Rhetorical packaging—authors often do bolder work and dress it in incremental gap-spotting prose to survive peer review (Starbuck, 2006).",
          "Steering Between Two Extremes: Alvesson and Sandberg guard the far boundary just as carefully. Radical traditions (certain strands of postmodernism, critical theory, or feminism) tend to overproblematize—aiming at ‘negative knowledge’ or importing ‘ready-made’ critiques from master thinkers (such as Foucault or Baudrillard) while leaving the critic’s own assumptions untouched. Problematization sits deliberately in the middle: constructive, targeted, and self-reflective.",
          "The Six Iterative Principles (Not a Mechanical Recipe): (1) Identify a domain of literature—deliberately narrow, focusing on one path-defining exemplar or authoritative review rather than exhaustive coverage; (2) Identify and articulate underlying assumptions—transforming ‘common-sense truths’ into explicit choices; (3) Evaluate the articulated assumptions for theoretical potential, timing, and triviality; (4) Develop an alternative assumption ground—not a mere negation or the nearest opposing paradigm; (5) Consider the assumption in relation to its audience—mapping research politics and emotional receptivity; and (6) Evaluate the alternative assumption ground using Davis’s (1971) ‘obvious–interesting–absurd’ band, rhetorical politeness, and feedback from target readers.",
          "The Worked Example (***Dutton, Dukerich, & Harquail, 1994***): Alvesson and Sandberg demonstrate that a single landmark study is enough to run the method. Unpacking two sentences of organizational-identification theory, they expose hidden assumptions: that organizations are club-like entities with stable, distinctive, enduring attributes; that individuals similarly possess stable attributes; and a dualist ontology separating person from world. Even subsequent critiques (Pratt; Gioia et al.) largely preserved the assumption that identity ‘can and should be managed.’ Their alternative reframes organizations as shifting terrains of sentiments and contexts rather than static attribute containers—candidly noting there are no guarantees the new questions will outperform gap-spotting, only that they open genuinely new terrain."
        ],
        figure: {
          caption: "Figure 1 · Alvesson & Sandberg’s Six-Principle Iterative Problematization Loop",
          nodes: [
            {
              tag: "Principles 1–2 • Uncover",
              title: "Select Exemplar & Surface Assumptions",
              detail: "Choose a narrow, influential domain (often 1–3 key texts) and reclassify taken-for-granted ‘facts’ into explicit assumptions."
            },
            {
              tag: "Principles 3–4 • Reconstruct",
              title: "Evaluate Potential & Build Alternative",
              detail: "Test whether challenging the assumption unlocks new research; craft a substantive alternative ground—not a simple negation."
            },
            {
              tag: "Principles 5–6 • Calibrate",
              title: "Map Audience & Test ‘Interestingness’",
              detail: "Assess research politics and emotional receptivity; calibrate the alternative inside Davis’s band between ‘obvious’ and ‘absurd.’"
            }
          ]
        },
        table: {
          headers: ["Assumption Level (Shallow → Deep)", "What It Represents", "Paper’s Illustration & Depth Trade-Off"],
          rows: [
            ["1. In-house", "Unquestioned beliefs shared within a specific school of thought", "Trait leadership theories assuming leadership resides in individual attributes (high depth, lower defensiveness)"],
            ["2. Root metaphor", "The overarching image through which an object is framed", "Organizations as unitary ‘cultures’ vs. fragmented, ambiguous terrains (strong leverage for reframing)"],
            ["3. Paradigm", "Ontological, epistemological, and methodological commitments", "Dualist ontology separating worker attributes from work activities vs. interpretive lived experience"],
            ["4. Ideology", "Political, moral, or gender-related commitments", "Asking ‘Why don’t workers work harder?’ instead of ‘Why do people work as hard as they do?’ (Burawoy)"],
            ["5. Field", "Premises shared across rival schools or whole disciplines", "Rational decision-making challenged by Simon’s bounded rationality (hardest to spot, highest risk of superficiality)"]
          ]
        }
      },
      {
        heading: "4 · Key Concepts",
        body: [
          "Gap-spotting: Identifying or constructing gaps in prior research through confusion spotting (competing explanations), neglect spotting (overlooked topics), or application spotting (new contexts)—leaving underlying assumptions intact.",
          "Underproblematization vs. overproblematization: The two failure modes framing the paper—gap-spotting reinforces existing assumptions uncritically, while prepackaged radical critique attacks everything without examining its own premises.",
          "Problematization: A dialectical method for identifying and challenging assumptions inside a domain of literature and constructing an alternative assumption ground to generate novel research questions.",
          "The five types of assumption: In-house, root metaphor, paradigm, ideology, and field—ordered by depth and breadth of consensus; deeper challenges carry higher risk of superficiality and reviewer defensiveness.",
          "Field assumption: Premises shared across seemingly opposed theoretical camps—spotted by asking what rival debaters must both accept to argue at all.",
          "Alternative assumption ground: A constructive replacement for challenged premises, distinct from mere negation or swapping in the nearest rival paradigm.",
          "The obvious–absurd band: Davis’s (1971) reception test applied to problematization—accepting some audience assumptions while denying others so the claim registers as ‘interesting.’",
          "The exemplar route: Applying problematization to one path-defining study (such as ***Dutton, Dukerich, & Harquail, 1994***) rather than attempting exhaustive literature coverage."
        ]
      },
      {
        heading: "5 · Theory Lab Interpretation: Truths Into Assumptions & The Editorial Contradiction",
        body: [
          "The Paper’s Most Important Line Is About Truths, Not Gaps: ‘A key issue here is to transform what are commonly seen as truths or facts into assumptions.’ That single sentence captures why problematization is harder perceptually than analytically. From inside a literature, an assumption looks identical to common sense. Seeing it requires a point of comparison—another discipline, another cultural setting, or a practitioner who finds a field’s core construct strange. Alvesson and Sandberg practiced exactly this: they exposed gap-spotting as a field assumption of management studies by borrowing from Murray Davis (1971), a sociologist outside the discipline.",
          "The Contradiction Between Tuesday and Saturday: Place two quotes side by side. Jay Barney (***AMR***, Week 4): ‘One unacceptable reason why a theoretical issue is important is simply that it has not been addressed previously.’ Linda Johanson (***ASQ*** managing editor for 26 years, quoted here): ‘If you can’t make a convincing argument that you are filling an important gap in the literature, you will have a hard time establishing that you have a contribution.’ Both are reporting accurately—one describes what counts as a theoretical reason, the other what the review process has been trained to recognize as a claim.",
          "Deeper Is Not Automatically Better: Challenging a field-level assumption sounds heroic, yet Alvesson and Sandberg warn explicitly that broad challenges often turn shallow. An insightful, deeply argued challenge to an in-house or root-metaphor assumption typically generates stronger theory—and faces less defensive reviewer resistance—than a sweeping attack on a whole paradigm.",
          "Note on Source Scope: In keeping with the principle that this method is not a view from nowhere, Alvesson and Sandberg acknowledge that every problematizer stands inside some metatheoretical position; the goal is unpacking enough of one’s own assumptions to create contrast, never pretending to be blank."
        ],
        table: {
          headers: ["Gap-Spotting Variety", "Core Research Move", "What Remains Untouched"],
          rows: [
            ["Confusion Spotting", "Identifies competing or contradictory explanations and seeks to resolve them", "Shared premises that define the variables in dispute"],
            ["Neglect Spotting", "Scans literature for overlooked areas, populations, or under-researched links", "Theoretical assumptions defining what counts as worth studying"],
            ["Application Spotting", "Applies an established theory or lens to a new empirical setting or context", "Core causal logic and ontology of the imported theory"]
          ]
        }
      },
      {
        heading: "6 · Apply the Learning: Running the Six Principles on One Paper",
        body: [
          "The Exemplar Exercise (One Paper, One Afternoon): Select one path-defining article in your subfield—not fifty papers. Print its core definitions and central conceptual claims. For each claim, run three quick steps: (1) rewrite a ‘fact’ sentence as an ‘assumption’ (‘This study assumes that…’); (2) classify that assumption at one of the five levels (in-house, root metaphor, paradigm, ideology, or field); and (3) draft an alternative assumption ground that keeps part of the original while overturning one load-bearing premise.",
          "Audience Calibration Check: Before locking in your alternative, test it verbally on two colleagues inside the target community. Notice whether they react with ‘that’s obvious’ (too close), ‘that’s absurd’ (too distant), or ‘wait—say more about that’ (inside Davis’s interesting band)."
        ],
        table: {
          headers: ["Diagnostic Check", "Question to Ask Your Current Draft"],
          rows: [
            ["1. Gap-Spotting Type", "Am I spotting confusion, neglect, or a new application—and calling it a contribution?"],
            ["2. Hidden Boundary", "Which unstated assumption makes this ‘gap’ appear in the first place?"],
            ["3. Assumption Level", "Is my target in-house, root metaphor, paradigm, ideology, or field?"],
            ["4. Depth vs. Breadth", "Am I tackling a narrower level deeply, or sweeping across a field shallowly?"],
            ["5. Substantive Alternative", "Have I built a constructive replacement rather than a mere negation?"],
            ["6. Politeness & Politics", "Have I acknowledged prior work respectfully while testing audience receptivity?"]
          ]
        }
      },
      {
        heading: "7 · Further Reading & Series Continuation",
        body: [
          "Primary Empirical Sources Cited: Locke, K., & Golden-Biddle, K. (1997). Constructing opportunities for contribution: Structuring intertextual coherence and ‘problematizing’ in organizational studies. ***Academy of Management Journal***, 40(5), 1023–1062; and Sandberg, J., & Alvesson, M. (2011). Ways of constructing research questions: Gap-spotting or problematization? ***Organization***, 18(1), 23–44.",
          "The Worked Exemplar Analyzed: Dutton, J. E., Dukerich, J. M., & Harquail, C. V. (1994). Organizational images and member identification. ***Administrative Science Quarterly***, 39(2), 239–263.",
          "Series 1 Connections: Davis, M. S. (1971). ***That’s interesting!*** (Week 1, Saturday); Barney, J. B. (2018). ***Positioning a theory paper for publication*** (Week 4, Tuesday); and Weick, K. E. (1989). ***Theory construction as disciplined imagination*** (Week 4, Saturday).",
          "Series 1 Navigation: Previous — A05 · The Editor’s Desk · Week 5, Tuesday: Bono & McNamara (2011), ***Publishing in AMJ, Part 2: Research Design***. Next — A06 · The Editor’s Desk · Week 6, Tuesday: Sparrowe & Mayer (2011), ***Publishing in AMJ, Part 4: Grounding Hypotheses***. Carousel Deck: W5 Saturday · The Theory Lab 05 (9 portrait cards)."
        ]
      }
    ],
    examples: [
      {
        type: "Documented",
        label: "82 Qualitative Papers & 52 Journal Articles: Gap-Spotting Dominance",
        text: "Locke and Golden-Biddle (1997) found 74 of 82 qualitative articles in ***ASQ*** and ***AMJ*** built contributions by claiming incompleteness rather than questioning premises; Sandberg and Alvesson’s review of 52 articles across four leading journals found 100% constructed research questions through gap-spotting."
      },
      {
        type: "Illustrative",
        label: "Transforming ‘Truths’ Into Assumptions via an Outsider’s Lens",
        text: "Inside rationalistic leadership research, ‘leaders possess measurable traits that drive follower performance’ reads like an empirical fact. Reclassifying it as an in-house assumption opens alternative questions about relational co-construction, social context, or followership."
      },
      {
        type: "Contested",
        label: "Risk of Overproblematization & Rhetorical Gap Packaging",
        text: "Alvesson and Sandberg caution against perpetual problematization that yields ‘negative knowledge’ without constructive results, and note the field’s tension: bold, assumption-challenging papers are often repackaged in incremental gap-spotting language purely to survive conservative peer review."
      }
    ],
    limitations:
      "Alvesson and Sandberg (2011) position problematization as a complement to—not a total replacement for—gap-spotting, warning that perpetual overproblematization leads to intellectual fatigue and thin positive findings. Challenging deeper paradigm or field assumptions carries higher risks of superficial treatment and reviewer defensiveness, and because problematization relies on a creative act of comparison, it cannot be reduced to a mechanical checklist."
  },

];