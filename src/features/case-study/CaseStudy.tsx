import { ArrowDown, ArrowRight, ArrowUpRight, Expand } from "lucide-react";
import Image from "next/image";
import { FadeUp } from "@/components/motion/FadeUp";
import { Stagger } from "@/components/motion/Stagger";
import { WordReveal } from "@/components/motion/WordReveal";
import { Button } from "@/components/ui/Button";
import { careprepUrls, conceptAuthor, signupLabel } from "@/lib/site";
import styles from "./case-study.module.css";

const comparisons = [
  {
    id: "hero",
    title: "The landing page",
    change:
      "I kept Mr. Alvarez and let his case play out on the case screen: the handoff, the bedside conversation, the monitor, the chart and the debrief.",
    before: "Original CarePrep desktop homepage with a sample chat beside the headline.",
    after: "Redesigned desktop homepage with Mr. Alvarez’s case window over a hospital room photograph.",
  },
  {
    id: "pricing",
    title: "The pricing page",
    change:
      "I brought the founding offer out of the Pro card and gave schools a named plan. Students can compare what each plan includes in one place.",
    before: "Original CarePrep pricing page with Free, Pro, and Enterprise cards and two disabled student buttons.",
    after: "Redesigned pricing page with a founding member banner and separate student and school plans.",
  },
  {
    id: "mobile",
    title: "The mobile entry point",
    change:
      "On a phone, the free case has a place in the navigation, and the sample case starts playing right under the introduction.",
    before:
      "Original CarePrep mobile homepage with Join Beta in the navigation and the sample chat below the introduction.",
    after:
      "Redesigned mobile homepage with a free-case button in the floating header and a link to watch the sample case.",
  },
] as const;

const findings = [
  {
    title: "The preview stops mid-conversation",
    severity: "High",
    detail:
      "The homepage already shows a three-message bedside exchange and a heart rate of 118. The reading stays fixed, and the preview ends before the debrief. A student can see what to say, but has to imagine what they learn from the case.",
  },
  {
    title: "Students have to take clinical review on trust",
    severity: "High",
    detail:
      "The homepage says practicing RNs and nurse educators review the cases. I couldn’t find a named reviewer or an example of what a reviewer checked. One approved case with a named reviewer and a short review note would make the claim easier to assess.",
  },
  {
    title: "It’s unclear what students can start today",
    severity: "High",
    detail:
      "The homepage offers a first case and leads to signup. Pricing lists two free simulations, yet both the Free and Pro buttons say “Coming soon.” The pages agree on $19.99/month. I’d clarify the free allowance and which plans students can access today.",
  },
  {
    title: "The introductory copy is hard to read",
    severity: "Medium",
    detail:
      "In the desktop capture, the gray introduction against cream measures about 3.35 to 1, below the 4.5 to 1 target for regular body text. On mobile, the sample patient only begins to appear at the bottom of the first screen.",
  },
  {
    title: "Schools enter through student pricing",
    severity: "Medium",
    detail:
      "The Enterprise card on Pricing already offers institutions a “Talk to us” link. A faculty member arriving on the homepage has to discover that route. I’d give schools their own plan on the homepage, with a demo button, so a faculty member can see what they’d use with a cohort.",
  },
  {
    title: "Other destinations interrupt the first-case decision",
    severity: "Medium",
    detail:
      "Careers sits beside Pricing in the main navigation, and the separate CarePrep Search product gives visitors another destination to understand. I’d move both to the footer and keep the main navigation to the product, pricing and the student community.",
  },
  {
    title: "A shared link carries little context",
    severity: "High",
    detail:
      "The server returns an app shell. The homepage and pricing page omit a meta description and Open Graph tags, and the favicon points to the default Vite asset. I’d give each production page a description and share image that explain what a student will find.",
  },
  {
    title: "Common questions have no home",
    severity: "Low",
    detail:
      "The homepage has no FAQ. A student deciding whether to sign up may want to know who checks clinical accuracy, what happens to their answers, and when a simulation is more useful than a question bank.",
  },
] as const;

const references = [
  {
    name: "Curevanta",
    href: "https://curevanta.framer.website/",
    took: "The overall look. Inter headings, black and white with warm grey cards, pill buttons with a round arrow badge, split card layouts, a photo with a card laid over it, and the dark rounded block I used for the feedback section.",
    otherLabel: "What I left out",
    other:
      "Its floating pill navigation, the small tags above every heading, star ratings and named reviewers, and its clinic-style section order. CarePrep sells a product, so the page leads with the product.",
    shaped: "The feedback and trust sections.",
    image: "shaped-curevanta.png",
    alt: "The redesign’s dark feedback section with six clinical judgment score cards.",
  },
  {
    name: "Attio",
    href: "https://attio.com/",
    took: "The hero behaviour. One product window at a fixed size that rises as you scroll, pins in place and plays a real scenario by itself.",
    otherLabel: "What I left out",
    other: "Its colours and its product. Here the window is CarePrep’s case screen.",
    shaped: "The hero case replay.",
    image: "shaped-attio.png",
    alt: "The redesign’s hero with Mr. Alvarez’s case window under the headline.",
  },
  {
    name: "Lumière",
    href: "https://lumiere.framer.wiki/",
    took: "One section per screen, with the heading near the top and the content filling the rest; weighted smooth scrolling; cards that rise in one after another.",
    otherLabel: "What I left out",
    other: "Its pinned process section, for now.",
    shaped: "The spacing and motion across the whole page.",
    image: "shaped-lumiere.png",
    alt: "The redesign’s question bank comparison section filling one screen.",
  },
  {
    name: "CarePrep itself",
    href: careprepUrls.home,
    took: "The headline “The safest place to make clinical mistakes”, Mr. Alvarez’s case, the trust claims, the three pricing plans and their contents, and the final line “Make your mistakes here first.”",
    otherLabel: "What I changed",
    other:
      "The case now plays out instead of stopping after three messages, the pricing buttons no longer say “Coming soon”, and schools get their own plan card.",
    shaped: "The pricing section.",
    image: "shaped-careprep.png",
    alt: "The redesign’s pricing section with Free, Pro and Schools plans.",
  },
] as const;

const discarded = [
  [
    "A clickable quiz in the hero.",
    "Visitors picked from two or three answers. It looked like the multiple-choice format the page argues against, so it became a case that plays by itself.",
  ],
  ["A second demo.", "A short admission conversation with another patient repeated the hero’s job, so I cut it."],
  [
    "A six-patient case library.",
    "Four of the six patients didn’t exist in CarePrep yet, so I removed it rather than show cases students can’t open.",
  ],
  [
    "A terracotta accent.",
    "I first matched the existing site’s colour, then learned it wasn’t a deliberate brand choice. The page is now black and white, and the only colour is on the patient monitor.",
  ],
  [
    "Three rebuilds of the feedback section.",
    "A minimal tab version and a dark photo band both lost to the original score card. The final version keeps that card’s detail in Curevanta’s dark six-card layout.",
  ],
  ["A comparison table and a stats bar.", "Both repeated points other sections already made."],
  [
    "A floating pill navigation.",
    "It matched the template but felt detached from the page, so I went back to a full-width bar with three links.",
  ],
  [
    "A second hero button and a reassurance line.",
    "“Watch a case” competed with “Start free case”, and the case screen sits right below it anyway, so the hero keeps one button.",
  ],
] as const;

const funnel = ["Visit", signupLabel, "Finish case 1", "Finish case 2 + feedback", "Paid / founding member"];

const experiments = [
  [
    "Seeing the handoff and debrief will help more visitors start a case.",
    "Visitors who start a first case ÷ eligible visitors",
    "10% relative lift over the current preview",
  ],
  [
    "A brief bedside orientation will help more students finish their first case.",
    "First cases completed ÷ first cases started",
    "5 percentage points above the current flow",
  ],
  [
    "Showing one practice suggestion at debrief will bring more students back for a second case.",
    "First-case finishers who finish a second case within 7 days ÷ first-case finishers",
    "5 percentage points above the current debrief",
  ],
] as const;

function Screenshot({ comparison, side }: { comparison: (typeof comparisons)[number]; side: "before" | "after" }) {
  const src = `/case-study/${side}-${comparison.id}.png`;
  const mobile = comparison.id === "mobile";
  const label = side === "before" ? "Before" : "After";

  return (
    <figure className={`${styles.screenshot} card-lift`}>
      <figcaption>
        <strong>{label}</strong>
        <span>{side === "before" ? "CarePrep" : "Redesign concept"}</span>
      </figcaption>
      <a
        href={src}
        className={styles.imageLink}
        aria-label={`Open full-size ${label.toLowerCase()} screenshot of ${comparison.title.toLowerCase()}`}
      >
        <Image
          className={styles.capture}
          src={src}
          alt={comparison[side]}
          width={mobile ? 375 : 1440}
          height={mobile ? 812 : 900}
          sizes={
            mobile ? "(max-width: 767px) 65vw, 240px" : "(max-width: 767px) 100vw, (max-width: 1279px) 45vw, 540px"
          }
        />
        <span className={styles.expandIcon} aria-hidden="true">
          <Expand size={15} />
        </span>
      </a>
    </figure>
  );
}

function ShapedImage({ file, alt }: { file: string; alt: string }) {
  const src = `/case-study/${file}`;
  return (
    <a href={src} className={styles.shapedLink} aria-label={`Open full-size screenshot: ${alt}`}>
      <Image
        className={styles.capture}
        src={src}
        alt={alt}
        width={1512}
        height={827}
        sizes="(max-width: 767px) 100vw, 540px"
      />
    </a>
  );
}

function Heading({ children }: { children: string }) {
  return (
    <WordReveal as="h2" className="type-h2">
      {children}
    </WordReveal>
  );
}

export default function CaseStudy() {
  return (
    <main id="main-content" className={styles.study}>
      <article>
        <header className={styles.opening}>
          <div className={styles.reading}>
            <WordReveal as="h1" className="type-h1">
              Redesigning CarePrep&apos;s front door
            </WordReveal>
            <p className={styles.deck}>
              I’m a product manager with a UX background, not a visual designer. I don’t invent visual styles from
              scratch. What I can do is study what already works, pick the right pieces for a product, make the calls,
              and keep iterating until the page earns its place. This page shows how I did that for CarePrep.
            </p>
            <div className={styles.byline}>
              <strong>By {conceptAuthor}</strong>
              <span aria-hidden="true">·</span>
              <span>Independent redesign concept</span>
            </div>
            <div className={styles.actions}>
              <Button href="/">View the redesign</Button>
              <a className={styles.textLink} href="#how-i-worked">
                Jump to how I worked <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        <section className={`${styles.reading} ${styles.summary} card-lift`}>
          <Heading>TL;DR</Heading>
          <ul>
            <li>
              I turned the static chat preview into a case that plays on the actual case screen: handoff, bedside
              conversation, monitor, chart and debrief.
            </li>
            <li>
              I built the page from three references and CarePrep’s own content, and I say exactly what I took from
              each.
            </li>
            <li>I cut the page from 13 sections to 8, so every section fits on one laptop screen.</li>
          </ul>
        </section>

        <section className={styles.surfaceSection}>
          <div className={styles.reading}>
            <Heading>Before and after</Heading>
            <p className={styles.intro}>
              I compared the public site with the concept at the three points where visitors decide what to do next.
            </p>
          </div>
          <div className={styles.gallery}>
            {comparisons.map((comparison) => (
              <div className={styles.comparison} key={comparison.id}>
                <div className={styles.comparisonHeading}>
                  <h3 className="type-h3">{comparison.title}</h3>
                  <p>{comparison.change}</p>
                </div>
                <FadeUp className={`${styles.pair} ${comparison.id === "mobile" ? styles.phones : ""}`}>
                  <Screenshot comparison={comparison} side="before" />
                  <Screenshot comparison={comparison} side="after" />
                </FadeUp>
              </div>
            ))}
          </div>
        </section>

        <section id="audit" className={`${styles.reading} ${styles.section}`}>
          <Heading>What I found on the public site</Heading>
          <p className={styles.intro}>
            I reviewed the public homepage and pricing page, including how the first screen reads on a phone. The
            severity labels reflect which issues I’d address first. Their effect on signups and learning would need
            testing.
          </p>
          <div className={styles.sourceLinks}>
            <a href={careprepUrls.home}>Original homepage</a>
            <a href={careprepUrls.pricing}>Original pricing page</a>
          </div>
          <Stagger className={styles.findings}>
            {findings.map((finding) => (
              <FadeUp key={finding.title} className={styles.findingCell}>
                <div className={`${styles.finding} card-lift`}>
                  <span className={styles.severity} data-level={finding.severity}>
                    {finding.severity}
                    <span className="sr-only"> priority</span>
                  </span>
                  <h3 className="type-h3">{finding.title}</h3>
                  <p>{finding.detail}</p>
                </div>
              </FadeUp>
            ))}
          </Stagger>
        </section>

        <section id="how-i-worked" className={styles.section}>
          <div className={styles.wideHeader}>
            <Heading>How I worked</Heading>
            <p className={styles.intro}>
              I picked one reference for each problem, used only the part that solved it, and wrote down what I left
              out.
            </p>
          </div>
          <Stagger className={styles.references}>
            {references.map((reference) => (
              <FadeUp key={reference.name} className={styles.referenceCell}>
                <article className={`${styles.reference} card-lift`}>
                  <h3 className="type-h3">
                    <a href={reference.href} target="_blank" rel="noopener noreferrer" className={styles.referenceLink}>
                      {reference.name}
                      <ArrowUpRight size={18} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </h3>
                  <dl className={styles.referenceNotes}>
                    <div>
                      <dt>What I took</dt>
                      <dd>{reference.took}</dd>
                    </div>
                    <div>
                      <dt>{reference.otherLabel}</dt>
                      <dd>{reference.other}</dd>
                    </div>
                    <div>
                      <dt>Shaped</dt>
                      <dd>{reference.shaped}</dd>
                    </div>
                  </dl>
                  <ShapedImage file={reference.image} alt={reference.alt} />
                </article>
              </FadeUp>
            ))}
          </Stagger>
        </section>

        <section className={`${styles.reading} ${styles.section}`}>
          <Heading>What I tried and threw away</Heading>
          <p className={styles.intro}>Most of the work was deciding what not to keep.</p>
          <ul className={styles.actionList}>
            {discarded.map(([lead, detail]) => (
              <li key={lead}>
                <strong>{lead}</strong> {detail}
              </li>
            ))}
          </ul>
        </section>

        <section className={`${styles.reading} ${styles.section}`}>
          <Heading>How it was built</Heading>
          <p className={styles.intro}>
            I wrote a design spec and reviewed every build at desktop and phone sizes. The code was written by AI coding
            tools (OpenAI Codex and Claude Code) working from that spec. My part was the research, the structure, the
            decisions and the reviews: more than forty rounds of feedback on this one page.
          </p>
          <p className={styles.intro}>
            Before sharing it, I had a separate review read the code the way a CarePrep developer would, then cleaned up
            what it found: comments that pointed at the templates, styles written three different ways, unused files,
            and buttons that didn’t match.
          </p>
        </section>

        <section className={`${styles.reading} ${styles.section}`}>
          <Heading>What I’d measure</Heading>
          <p className={styles.intro}>
            A signup tells us who was interested. Finishing the handoff, making a decision, and reaching the debrief
            tells us who actually practiced.
          </p>
          <div className={`${styles.metric} card-lift`}>
            <span>Proposed north-star metric</span>
            <h3>Completed cases per week</h3>
            <p>
              I’d count each full case once when the learner reaches the debrief and track homepage sample completions
              separately. I’d also track unique students completing cases to see whether practice is spreading across
              the cohort.
            </p>
          </div>
          <h3 className={`type-h3 ${styles.subhead}`}>The proposed student journey</h3>
          <ol className={styles.funnel} aria-label="Proposed student journey">
            {funnel.map((step, index) => (
              <li key={step}>
                <span>{step}</span>
                {index < funnel.length - 1 && <ArrowRight size={16} aria-hidden="true" />}
              </li>
            ))}
          </ol>
          <h3 className={`type-h3 ${styles.subhead}`}>Three experiments</h3>
          <p className={styles.intro}>
            These are proposed targets. I’d establish a baseline before each test and compare equivalent groups of new
            visitors or students.
          </p>
          <div
            role="region"
            aria-label="Proposed experiments table"
            tabIndex={0}
            className={`${styles.tableWrap} card-lift`}
          >
            <table>
              <thead>
                <tr>
                  <th scope="col">Hypothesis</th>
                  <th scope="col">Metric</th>
                  <th scope="col">Success threshold</th>
                </tr>
              </thead>
              <tbody>
                {experiments.map(([hypothesis, metric, target]) => (
                  <tr key={hypothesis}>
                    <th scope="row">{hypothesis}</th>
                    <td>{metric}</td>
                    <td>{target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.surfaceSection}>
          <div className={styles.reading}>
            <Heading>What CarePrep could ship this week</Heading>
            <ul className={styles.actionList}>
              <li>
                <strong>Reconcile the free allowance.</strong> Use the same case count, price, and availability wherever
                a student can start or upgrade.
              </li>
              <li>
                <strong>Fix link previews.</strong> Set a title, description, Open Graph image, and CarePrep favicon for
                each public entry page.
              </li>
              <li>
                <strong>Darken the supporting text.</strong> Start with the homepage introduction and check the smallest
                labels against their actual backgrounds.
              </li>
              <li>
                <strong>Give the first case a clear path.</strong> Move Careers and CarePrep Search to the footer, and
                give schools their own plan with a demo link.
              </li>
            </ul>
          </div>
        </section>

        <section className={`${styles.reading} ${styles.section}`}>
          <Heading>The next 30 days</Heading>
          <dl className={styles.decisions}>
            <div>
              <dt>Listen to beta students</dt>
              <dd>
                I’d ask beta students where they first felt unsure what to do, then compare answers from students who
                finished a case with answers from those who left early.
              </dd>
            </div>
            <div>
              <dt>Watch the first case</dt>
              <dd>
                I’d observe students taking the handoff and sending their first bedside message, then test a short
                orientation at the point where they hesitate.
              </dd>
            </div>
            <div>
              <dt>Follow the debrief into the next case</dt>
              <dd>
                I’d trace the path from debrief to second-case completion, then test whether a specific practice
                suggestion helps students return.
              </dd>
            </div>
          </dl>
          <aside className={styles.clinical}>
            <strong>A note on the content</strong>
            <p>
              The patients, conversations, scores and clinical details on this page are illustrative and would need
              review by CarePrep’s nurse educators before students use them. The student quotes, names and photos are
              illustrative too; none of them are real CarePrep users. All photos are generated.
            </p>
          </aside>
          <footer className={`${styles.contact} card-lift`}>
            <h3 className="type-h3">Discuss the case study</h3>
            <p>
              I’d welcome a nurse educator’s perspective on what the debrief should make clear to a first-time student.
            </p>
            <div className={styles.actions}>
              <Button href="https://www.linkedin.com/in/prajwalsr1997/" variant="secondary">
                Connect with Prajwal on LinkedIn
              </Button>
            </div>
          </footer>
        </section>
      </article>
    </main>
  );
}
