import type { Metadata } from 'next'
import Link from 'next/link'

import { Wordmark } from '@/components/brand/Wordmark'
import { LandingStage, type LandingStageName } from '@/components/landing/LandingStage'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const proof = [
  'Step-by-step working, not just the final answer',
  'Every number computed and checked by code',
  'Marks explained point by point',
]

type Step = {
  title: string
  body: string
  figure: LandingStageName
  figureLabel: string
}

const steps: Step[] = [
  {
    title: 'Set your class and board',
    body: 'Two fields at sign-up. Every subject, chapter and question you see is filtered to that choice.',
    figure: 'seat',
    figureLabel:
      'Setup screen with Class 10 and ICSE selected; confirming it shows a desk filtered to six subjects and 42 chapters.',
  },
  {
    title: 'Bring a doubt or pick a chapter',
    body: 'One question, one practice set, or one full mock test. Nothing else to set up.',
    figure: 'doubt',
    figureLabel:
      'Doubt desk: a quadratic question, two working steps, and a code check that opens to show both roots substituted.',
  },
  {
    title: 'Read the mark, fix the gap',
    body: 'See the points you earned, the line that was missing, and the chapter to revise next.',
    figure: 'mark',
    figureLabel:
      'Marked answer scoring 2 of 3; the lost mark opens to the missing sentence and the chapter to revise.',
  },
]

type Trust = {
  title: string
  body: string
  figure: LandingStageName
  figureLabel: string
}

const trust: Trust[] = [
  {
    title: 'Numbers come from code',
    body: 'The model explains; a maths sandbox computes and verifies every value. If a step cannot be checked, the answer is labelled Unverified instead of passed off as final.',
    figure: 'check',
    figureLabel:
      'Code check screen substituting both roots and the discriminant into the equation, then re-running the check.',
  },
  {
    title: 'Humans publish the questions',
    body: 'Generated and uploaded questions wait in a review queue. Only reviewed questions reach your practice sets and mock tests.',
    figure: 'review',
    figureLabel:
      'Review queue: a generated question approved and published to Class 10 ICSE, with the waiting count falling.',
  },
  {
    title: 'Built around your syllabus',
    body: 'Subjects, chapters and questions carry your board and class, so practice stays inside what you will be examined on.',
    figure: 'syllabus',
    figureLabel:
      'Syllabus screen switching from ICSE to CBSE; the chapter list changes to the chapters that board examines.',
  },
]

const plan = [
  { label: 'Number Systems', seat: '01', state: 'present' },
  { label: 'Algebra', seat: '02', state: 'present' },
  { label: 'Democracy and Citizenship', seat: '03', state: 'weak' },
  { label: 'Chemical reactions', seat: '04', state: 'present' },
  { label: 'Cell cycle', seat: '05', state: 'next' },
  { label: 'English paper 1', seat: '06', state: 'empty' },
  { label: 'Maps and topography', seat: '07', state: 'empty' },
  { label: 'Hindi / regional', seat: '08', state: 'empty' },
] as const

const planState: Record<(typeof plan)[number]['state'], string> = {
  empty: 'Not started',
  next: 'Next up',
  present: 'Present',
  weak: 'Revise',
}

const faqs = [
  {
    q: 'Which classes and boards does it cover?',
    a: 'Class 9 and Class 10 for CBSE, ICSE / CISCE and UP Board. You pick your board at sign-up, and every subject and chapter is filtered to it.',
  },
  {
    q: 'Can I send a photo of the question?',
    a: 'Yes. Upload a JPEG, PNG or WebP photo of the page or of your handwritten attempt. Markhall shows you what it read, then starts from the first line that went wrong.',
  },
  {
    q: 'What if an answer is wrong?',
    a: 'It can happen, so Markhall does not hide it. Numbers are computed and checked by code, and an answer that cannot be checked is labelled “Unverified”. You can report a bad answer from the doubt desk.',
  },
  {
    q: 'Is this official board material?',
    a: 'No. Markhall is independent and not affiliated with any examination board. Questions that are not reviewed board material are labelled as sample.',
  },
  {
    q: 'What does it cost?',
    a: 'You can create an account and start without paying or adding a card.',
  },
  {
    q: 'Do I need to install anything?',
    a: 'No. It runs in your browser on a phone, tablet or laptop.',
  },
]

function Tick() {
  return (
    <svg aria-hidden="true" className="landing-tick" viewBox="0 0 16 16">
      <rect fill="none" height="15" stroke="currentColor" width="15" x="0.5" y="0.5" />
      <path d="M4 8.4 6.6 11 12.4 5" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  )
}

function CheckMark() {
  return (
    <svg aria-hidden="true" className="landing-check-mark" viewBox="0 0 14 14">
      <rect fill="currentColor" height="14" width="14" />
      <path
        d="M3.2 7.4 5.8 10 10.8 4.2"
        fill="none"
        stroke="var(--paper-light)"
        strokeWidth="1.8"
      />
    </svg>
  )
}

export default function LandingPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Markhall',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web',
        isAccessibleForFree: true,
        inLanguage: 'en-IN',
        educationalLevel: ['Class 9', 'Class 10'],
        audience: {
          '@type': 'EducationalAudience',
          educationalRole: 'student',
        },
        about: ['CBSE', 'ICSE', 'CISCE', 'UP Board', 'Board Exam Preparation'],
        description:
          'AI study desk for Class 9–10 CBSE, ICSE and UP Board students. Step-by-step doubt solving with maths checked by code, chapter practice, and timed mock tests marked like a board examiner.',
        featureList: [
          'Step-by-step doubt solving from text or photo',
          'Code-verified mathematical calculations',
          'Board- and syllabus-filtered chapter practice',
          'Timed mock tests with point-by-point marking',
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  }

  return (
    <main className="landing">
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />
      <header className="landing-topbar">
        <Link className="wordmark-link" href="/">
          <Wordmark />
        </Link>
        <p className="landing-topline">Class 9–10 · CBSE · ICSE · UP Board</p>
        <nav aria-label="Landing navigation" className="landing-topnav">
          <Link className="landing-nav-link" href="#what">
            What you get
          </Link>
          <Link className="landing-nav-link" href="#how">
            How it works
          </Link>
          <Link className="landing-nav-link" href="#faq">
            FAQ
          </Link>
          <Link className="landing-signin" href="/login">
            Sign in
          </Link>
          <Link className={cn(buttonVariants({ size: 'sm' }))} href="/login?mode=signup">
            Start free
          </Link>
        </nav>
      </header>

      <section aria-labelledby="landing-title" className="landing-hero">
        <div className="landing-hero-copy">
          <h1 id="landing-title">Ask any doubt. Get the answer, checked.</h1>
          <p className="landing-lede">
            Markhall is an AI study desk for Class 9–10 CBSE, ICSE and UP Board students. Type a
            question or send a photo, and get a step-by-step solution with the maths checked by
            code. Then practise the chapter and sit a timed mock test marked like a board examiner.
          </p>
          <ul className="landing-proof">
            {proof.map((item) => (
              <li key={item}>
                <Tick />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="landing-hero-actions">
            <Link className={cn(buttonVariants({ size: 'lg' }))} href="/login?mode=signup">
              Create free account
            </Link>
            <Link className="landing-text-link" href="#marked">
              See a marked answer
            </Link>
          </div>
          <p className="landing-smallprint">No card needed · Sample questions are labelled</p>
        </div>

        <figure className="landing-desk">
          <div className="landing-desk-head">
            <span className="landing-desk-title">Doubt desk</span>
            <span className="landing-desk-tag">Sample doubt</span>
          </div>
          <div className="landing-desk-body">
            <div className="landing-chat-user">
              <span className="landing-chat-label">You</span>
              <p className="landing-question">Solve x² − 5x + 6 = 0.</p>
            </div>
            <div>
              <span className="landing-chat-label">Markhall</span>
              <div className="landing-working">
                <p className="landing-working-step">1 · Factorise</p>
                <p className="landing-formula">x² − 5x + 6 = (x − 2)(x − 3)</p>
                <p className="landing-working-step">2 · Set each factor to zero</p>
                <p className="landing-formula">x − 2 = 0 or x − 3 = 0</p>
                <p className="landing-working-step">3 · Solve</p>
                <p className="landing-formula landing-formula-answer">x = 2 or x = 3</p>
              </div>
              <p className="landing-check">
                <CheckMark />
                <span>Checked by code: both roots satisfy the equation.</span>
              </p>
            </div>
            <p className="landing-desk-foot">Type it, or send a photo of the page.</p>
          </div>
          <figcaption>Sample doubt, in the same format you will use.</figcaption>
        </figure>
      </section>

      <section aria-labelledby="what-title" className="landing-section" id="what">
        <div className="landing-section-head">
          <h2 id="what-title">One desk for doubts, practice and mock tests.</h2>
          <p className="landing-section-note">
            Everything is filtered to your class, your board and the chapter you are on.
          </p>
        </div>

        <div className="landing-features">
          <article className="landing-feature">
            <div className="landing-feature-copy">
              <h3>Ask any doubt</h3>
              <p>
                Type it in your own words or send a photo of the page. You get the full working,
                step by step, and you can keep asking until it makes sense.
              </p>
              <p className="landing-feature-meta">Typed · Photo · Follow-up questions</p>
            </div>
            <div aria-hidden="true" className="landing-mini">
              <div className="landing-mini-head">
                <span>Doubt desk</span>
                <span>Photo received</span>
              </div>
              <p className="landing-mini-label">Read from your photo</p>
              <p className="landing-mini-question">
                Find x if 3x + 7 = 25.
              </p>
              <p className="landing-mini-label">Markhall</p>
              <p className="landing-mini-line">3x = 25 − 7 = 18</p>
              <p className="landing-mini-line landing-mini-answer">x = 6</p>
              <p className="landing-mini-verdict">Checked by code: 3(6) + 7 = 25.</p>
            </div>
          </article>

          <article className="landing-feature">
            <div className="landing-feature-copy">
              <h3>Practise the chapter</h3>
              <p>
                Short questions from the chapter you are studying. A wrong answer shows the method
                you missed; a right one moves your chapter mastery up.
              </p>
              <p className="landing-feature-meta">Instant check · Chapter mastery</p>
            </div>
            <div aria-hidden="true" className="landing-mini">
              <div className="landing-mini-head">
                <span>Practice · Algebra</span>
                <span>1 mark</span>
              </div>
              <p className="landing-mini-question">Which of these is a quadratic equation?</p>
              <p className="landing-mini-option is-picked">x² + 3x − 4 = 0</p>
              <p className="landing-mini-option">2x + 5 = 11</p>
              <p className="landing-mini-verdict">
                Correct. The highest power of x is 2.
              </p>
            </div>
          </article>

          <article className="landing-feature landing-feature-mock">
            <div className="landing-feature-copy">
              <h3>Sit a timed mock test</h3>
              <p>
                A full paper against the clock, with answers saved as you go. Objective answers are
                scored instantly. Written answers are marked against marking points, with a note
                on every mark you did or did not earn.
              </p>
              <p className="landing-feature-meta">Timer · Autosave · Marking scheme</p>
            </div>
            <div aria-hidden="true" className="landing-mini">
              <div className="landing-mini-head">
                <span>Mock paper · 40 marks</span>
                <span className="landing-mini-timer">01:24:08 left</span>
              </div>
              <div className="landing-mini-score">
                <span>Question 12 of 20</span>
                <span className="landing-mini-marks">34 / 40</span>
              </div>
              <p className="landing-mini-label">Marked</p>
              <p className="landing-mini-line">Objective 24 / 24</p>
              <p className="landing-mini-line">Written 10 / 16</p>
              <p className="landing-mini-verdict">2 marks lost in Q14: no condition stated.</p>
            </div>
          </article>
        </div>
        <p className="landing-sample-note">Previews use sample questions and marks.</p>
      </section>

      <section aria-labelledby="how-title" className="landing-section" id="how">
        <div className="landing-section-head">
          <h2 id="how-title">How it works</h2>
          <p className="landing-section-note">Three steps, from one doubt to a clear next step.</p>
        </div>
        <ol className="landing-steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="landing-step-number">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
              <LandingStage label={step.figureLabel} name={step.figure} />
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="marked-title" className="landing-marked" id="marked">
        <div className="landing-marked-copy">
          <h2 id="marked-title">See exactly where the marks went.</h2>
          <p>
            A score alone tells you nothing. Every marked answer is broken into the points a board
            examiner looks for: what you earned, what you missed, and the line that would have got
            it.
          </p>
          <ul className="landing-marked-list">
            <li>Marks for each step of the answer</li>
            <li>The sentence that was missing</li>
            <li>The chapter to revise next</li>
          </ul>
        </div>

        <article aria-label="Sample marked answer" className="landing-paper">
          <div className="landing-paper-head">
            <p className="landing-paper-label">Marked answer · Sample paper</p>
            <p className="landing-paper-score">
              2 <span>/</span> 3
            </p>
          </div>
          <p className="landing-paper-question">
            Q4 · Chemistry — Explain why the rate of a reaction increases when the temperature is
            raised.
          </p>
          <ul className="landing-points">
            <li>
              <span className="landing-point-mark is-earned">1 / 1</span>
              <span>Particles collide more often at a higher temperature.</span>
            </li>
            <li>
              <span className="landing-point-mark is-earned">1 / 1</span>
              <span>More particles have energy above the activation energy.</span>
            </li>
            <li className="is-lost">
              <span className="landing-point-mark">0 / 1</span>
              <span>Says particles move faster, but not how that produces more successful collisions.</span>
            </li>
          </ul>
          <p className="landing-paper-note">
            <strong>Examiner note</strong> Add the link: more successful collisions per second. That
            is the third mark.
          </p>
          <span aria-hidden="true" className="landing-stamp">
            Marked
          </span>
        </article>
      </section>

      <section aria-labelledby="trust-title" className="landing-trust">
        <div className="landing-trust-intro">
          <h2 id="trust-title">Answers you can check, not just trust.</h2>
          <p>Built for board exams, where a confident wrong answer costs marks.</p>
        </div>
        <div className="landing-trust-grid">
          {trust.map((item) => (
            <div key={item.title}>
              <div className="landing-trust-copy">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
              <LandingStage label={item.figureLabel} name={item.figure} />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="plan-title" className="landing-plan-band">
        <div>
          <h2 id="plan-title">Every chapter has a seat.</h2>
          <p>
            Your syllabus is one seating plan, not an endless list. Chapters you can hold under
            exam pressure are marked present. Weak ones stay flagged until you revise them.
          </p>
          <ul className="landing-legend">
            <li>
              <span className="landing-legend-mark is-present" /> Present
            </li>
            <li>
              <span className="landing-legend-mark is-next" /> Next up
            </li>
            <li>
              <span className="landing-legend-mark is-weak" /> Revise
            </li>
            <li>
              <span className="landing-legend-mark is-empty" /> Not started
            </li>
          </ul>
        </div>
        <div>
          <ul aria-label="Sample chapter coverage" className="landing-plan">
            {plan.map((seat) => (
              <li className={`landing-plan-seat is-${seat.state}`} key={seat.seat}>
                <span className="landing-plan-number">{seat.seat}</span>
                <span className="landing-plan-name">{seat.label}</span>
                <span className="landing-plan-state">{planState[seat.state]}</span>
              </li>
            ))}
          </ul>
          <p className="landing-sample-note">Sample coverage, shown for illustration.</p>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="landing-faq" id="faq">
        <div>
          <h2 id="faq-title">Questions students ask.</h2>
          <p>
            Still unsure?{' '}
            <Link href="/login?mode=signup">Create an account</Link> and ask your own doubt.
          </p>
        </div>
        <div className="landing-faq-list">
          {faqs.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="landing-cta">
        <div>
          <h2>Start with one doubt.</h2>
          <p>Pick your class and board, then bring the question you are stuck on right now.</p>
          <p className="landing-cta-brand">Every chapter has a seat.</p>
        </div>
        <div className="landing-cta-actions">
          <Link className={cn(buttonVariants({ size: 'lg' }))} href="/login?mode=signup">
            Create free account
          </Link>
          <Link className="landing-text-link" href="/login">
            Sign in
          </Link>
        </div>
      </section>

      <footer className="landing-footer">
        <p>
          Markhall · A study desk for Class 9–10
          <br />
          Independent study tool. Not affiliated with any examination board.
          <br />
          Sample questions and marked answers are labelled.
        </p>
        <nav aria-label="Footer">
          <Link href="#what">What you get</Link>
          <Link href="#how">How it works</Link>
          <Link href="#faq">FAQ</Link>
          <Link href="/login">Sign in</Link>
        </nav>
      </footer>
    </main>
  )
}
