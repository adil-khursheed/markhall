'use client'

import {
  Badge,
  Button,
  Check,
  Icon,
  Roll,
  Row,
  Segmented,
  Stage,
  Swap,
  Window,
} from './stageshow/kit'
import './landing-stage.css'

export type LandingStageName = 'seat' | 'doubt' | 'mark' | 'check' | 'review' | 'syllabus'

type LandingStageProps = {
  label: string
  name: LandingStageName
}

const WIDTH = 380
const HEIGHT = 304
// Narrow containers get a 320-wide design at full scale instead of a 380 one
// shrunk to two thirds, so the screens stay readable on a phone.
const COMPACT = { below: 350, width: 320, height: HEIGHT }

function StageFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div aria-label={label} className="ls-stage" role="img">
      {children}
    </div>
  )
}

function WindowBody({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <Window
      body={{ className: 'ls-body' }}
      chrome="hairline"
      className="ls-window"
      url={url}
    >
      {children}
    </Window>
  )
}

type SeatState = { done: boolean }

function SeatStage() {
  return (
    <Stage<SeatState>
      cursor={{ at: 'seat-go', kind: 'pointer', ripple: true }}
      compact={COMPACT}
      height={HEIGHT}
      initial={{ done: false }}
      play="hover"
      poster={{ done: true }}
      script={async (a) => {
        await a.enter('seat-go')
        await a.wait(420)
        await a.click('seat-go')
        await a.set({ done: true })
        a.mark('done')
        await a.wait(1600)
      }}
      width={WIDTH}
    >
      {(s) => (
        <WindowBody url="markhall.app/start">
          <div className="ls-swap" data-done={s.done || undefined}>
            <div className="ls-sheet">
              <p className="ls-kicker">Your seat</p>
              <h3 className="ls-title">Class and board</h3>
              <p className="ls-sub">Two fields, set once.</p>
              <div className="ls-fields">
                <div className="ls-field">
                  <span className="ls-label">Class</span>
                  <Segmented
                    items={['9', '10']}
                    targets={['class-9', 'class-10']}
                    value={1}
                  />
                </div>
                <div className="ls-field">
                  <span className="ls-label">Board</span>
                  <Segmented
                    items={['CBSE', 'ICSE', 'UP']}
                    targets={['board-cbse', 'board-icse', 'board-up']}
                    value={1}
                  />
                </div>
              </div>
              <Button
                className="ls-go"
                data-target="seat-go"
                size="large"
                variant="primary"
              >
                Take your seat
              </Button>
              <p className="ls-note">Subjects and chapters follow this choice.</p>
            </div>

            <div className="ls-done">
              <Check on size={24} />
              <p className="ls-kicker">Desk ready</p>
              <h3 className="ls-done-title">Class 10 · ICSE</h3>
              <p className="ls-done-meta">
                <strong>6</strong> subjects · <strong>42</strong> chapters
              </p>
              <p className="ls-note">Every doubt, practice set and mock paper is filtered to this.</p>
            </div>
          </div>
        </WindowBody>
      )}
    </Stage>
  )
}

type DoubtState = { open: boolean }

function DoubtStage() {
  return (
    <Stage<DoubtState>
      cursor={{ at: 'check-row', kind: 'pointer', ripple: true }}
      compact={COMPACT}
      height={HEIGHT}
      initial={{ open: false }}
      play="hover"
      poster={{ open: true }}
      script={async (a) => {
        await a.enter('check-row')
        await a.wait(340)
        await a.click('check-row')
        await a.set({ open: true })
        a.mark('open')
        await a.wait(1800)
      }}
      width={WIDTH}
    >
      {(s) => (
        <WindowBody url="markhall.app/doubt">
          <header className="ls-head">
            <span className="ls-kicker">Doubt desk</span>
            <span className="ls-tag">Class 10 · ICSE</span>
          </header>

          <div className="ls-thread">
            <div className="ls-ask">
              <span className="ls-who">You</span>
              <p className="ls-question">Solve x² − 5x + 6 = 0.</p>
            </div>

            <div className="ls-answer">
              <span className="ls-who">Markhall</span>
              <div className="ls-step">
                <span className="ls-step-no">1</span>
                <div className="ls-step-body">
                  <span className="ls-step-label">Factorise</span>
                  <p className="ls-formula">x² − 5x + 6 = (x − 2)(x − 3)</p>
                </div>
              </div>
              <div className="ls-step">
                <span className="ls-step-no">2</span>
                <div className="ls-step-body">
                  <span className="ls-step-label">Solve each factor</span>
                  <p className="ls-formula ls-answer-line">x = 2 or x = 3</p>
                </div>
              </div>

              <button className="ls-check-row" data-target="check-row" type="button">
                <Check on size={14} />
                <span>Checked by code</span>
                <span className="ls-check-hint">{s.open ? '2 substitutions' : 'Open'}</span>
              </button>

              <div className="ls-check-detail" data-open={s.open || undefined}>
                <div>
                  <p>2² − 5(2) + 6 = 0</p>
                  <p>3² − 5(3) + 6 = 0</p>
                </div>
              </div>
            </div>
          </div>

          <div className="ls-composer">
            <span>Ask a follow-up</span>
            <span className="ls-send">
              <Icon name="send" size={12} />
            </span>
          </div>
        </WindowBody>
      )}
    </Stage>
  )
}

type MarkState = { open: boolean }

function MarkStage() {
  return (
    <Stage<MarkState>
      cursor={{ at: 'lost', kind: 'pointer', ripple: true }}
      compact={COMPACT}
      height={HEIGHT}
      initial={{ open: false }}
      play="hover"
      poster={{ open: true }}
      script={async (a) => {
        await a.enter('lost')
        await a.wait(380)
        await a.click('lost')
        await a.set({ open: true })
        a.mark('open')
        await a.wait(1800)
      }}
      width={WIDTH}
    >
      {(s) => (
        <WindowBody url="markhall.app/marked">
          <header className="ls-head">
            <span className="ls-kicker">Marked answer</span>
            <span className="ls-tag">Sample · 3 marks</span>
          </header>

          <div className="ls-scoreline">
            <p className="ls-question">Why does rate increase with temperature?</p>
            <p className="ls-score">
              2<span>/3</span>
            </p>
          </div>

          <ul className="ls-points">
            <li>
              <span className="ls-pt">1</span>
              <span>Particles collide more often.</span>
            </li>
            <li>
              <span className="ls-pt">1</span>
              <span>More clear the activation energy.</span>
            </li>
          </ul>

          <button className="ls-lost" data-target="lost" type="button">
            <span className="ls-pt is-lost">0</span>
            <span className="ls-lost-label">Lost: the link to collisions</span>
            <Icon name="chevron-down" size={12} />
          </button>

          <div className="ls-lost-detail" data-open={s.open || undefined}>
            <div>
              <p>
                Says particles move faster, but not how that produces more successful
                collisions.
              </p>
            </div>
          </div>

          <div className="ls-revise-foot">
            <span>Revise</span>
            Chemical reactions
            <Icon name="arrow" size={11} />
          </div>
        </WindowBody>
      )}
    </Stage>
  )
}

type CheckState = { phase: 'on' | 'pending' }

function CheckStage() {
  return (
    <Stage<CheckState>
      cursor={{ at: 'rerun', kind: 'pointer', ripple: true }}
      compact={COMPACT}
      height={HEIGHT}
      initial={{ phase: 'on' }}
      play="hover"
      poster={{ phase: 'on' }}
      script={async (a) => {
        await a.enter('rerun')
        await a.wait(360)
        await a.click('rerun')
        await a.set({ phase: 'pending' })
        await a.wait(650)
        await a.set({ phase: 'on' })
        a.mark('checked')
        await a.wait(1600)
      }}
      width={WIDTH}
    >
      {(s) => (
        <WindowBody url="markhall.app/check">
          <header className="ls-head">
            <span className="ls-kicker">Code check</span>
            <span className="ls-tag">Sandbox</span>
          </header>

          <div className="ls-check-hero">
            <p className="ls-check-answer">x = 2 or x = 3</p>
            <Badge
              icon={<Check on={s.phase === 'on'} pending={s.phase === 'pending'} size={10} />}
              tone="success"
            >
              <Roll>{s.phase === 'on' ? 'Checked' : 'Checking'}</Roll>
            </Badge>
          </div>

          <div className="ls-check-rows">
            <div className="ls-check-line">
              <Check on={s.phase === 'on'} pending={s.phase === 'pending'} size={14} />
              <span className="ls-mono">x = 2</span>
              <span className="ls-arith">2² − 5(2) + 6 = 0</span>
            </div>
            <div className="ls-check-line">
              <Check on={s.phase === 'on'} pending={s.phase === 'pending'} size={14} />
              <span className="ls-mono">x = 3</span>
              <span className="ls-arith">3² − 5(3) + 6 = 0</span>
            </div>
            <div className="ls-check-line">
              <Check on={s.phase === 'on'} pending={s.phase === 'pending'} size={14} />
              <span className="ls-mono">b² − 4ac</span>
              <span className="ls-arith">25 − 24 = 1</span>
            </div>
            <div className="ls-check-line">
              <Check on={s.phase === 'on'} pending={s.phase === 'pending'} size={14} />
              <span className="ls-mono">−b/a</span>
              <span className="ls-arith">2 + 3 = 5</span>
            </div>
          </div>

          <div className="ls-check-foot">
            <span>Both roots satisfy the equation.</span>
            <Button
              data-target="rerun"
              icon={<Icon name="play" size={10} />}
              size="small"
              variant="secondary"
            >
              Re-check
            </Button>
          </div>
        </WindowBody>
      )}
    </Stage>
  )
}

type ReviewState = { approved: boolean }

function ReviewStage() {
  return (
    <Stage<ReviewState>
      cursor={{ at: 'approve-1', kind: 'pointer', ripple: true }}
      compact={COMPACT}
      height={HEIGHT}
      initial={{ approved: false }}
      play="hover"
      poster={{ approved: true }}
      script={async (a) => {
        await a.enter('approve-1')
        await a.wait(380)
        await a.click('approve-1')
        await a.set({ approved: true })
        a.mark('published')
        await a.wait(1900)
      }}
      width={WIDTH}
    >
      {(s) => (
        <WindowBody url="markhall.app/review">
          <header className="ls-head">
            <span className="ls-kicker">Review queue</span>
            <span className="ls-tag">
              <Roll>{s.approved ? '3 waiting' : '4 waiting'}</Roll>
            </span>
          </header>

          <div className="ls-queue">
            <Row
              className="ls-qrow"
              data-approved={s.approved || undefined}
              lead={<span className="ls-qdot" />}
              pad={8}
              subtitle="Generated · Class 10 · ICSE"
              title="Quadratic equations"
            >
              <Swap id={s.approved ? 'done' : 'wait'}>
                {s.approved ? (
                  <Badge icon={<Icon name="check" size={10} />} tone="success">
                    Published
                  </Badge>
                ) : (
                  <Button data-target="approve-1" size="small" variant="secondary">
                    Approve
                  </Button>
                )}
              </Swap>
            </Row>
            <Row
              className="ls-qrow"
              lead={<span className="ls-qdot" />}
              pad={8}
              subtitle="Uploaded · Class 9 · CBSE"
              title="Cell cycle"
            >
              <Button size="small" variant="secondary">
                Approve
              </Button>
            </Row>
            <Row
              className="ls-qrow"
              lead={<span className="ls-qdot" />}
              pad={8}
              subtitle="Generated · Class 10 · ICSE"
              title="Acids and bases"
            >
              <Button size="small" variant="secondary">
                Approve
              </Button>
            </Row>
            <Row
              className="ls-qrow"
              lead={<span className="ls-qdot" />}
              pad={8}
              subtitle="Generated · Class 10 · ICSE"
              title="The periodic table"
            >
              <Button size="small" variant="secondary">
                Approve
              </Button>
            </Row>
          </div>

          <div className="ls-review-foot" data-show={s.approved || undefined}>
            <Swap id={s.approved ? 'done' : 'wait'}>
              {s.approved ? (
                <span className="ls-review-done">
                  <Icon name="check" size={12} /> Published to Class 10 · ICSE
                </span>
              ) : (
                'Only reviewed questions reach practice.'
              )}
            </Swap>
          </div>
        </WindowBody>
      )}
    </Stage>
  )
}

type Board = 'CBSE' | 'ICSE'

type SyllabusState = { board: Board; menu: boolean }

const CHAPTERS: Record<Board, [string, string][]> = {
  ICSE: [
    ['Chemical reactions', 'Present'],
    ['Cell cycle', 'Next up'],
    ['Algebra', 'Revise'],
    ['Democracy and citizenship', 'Present'],
    ['Maps and topography', 'Next up'],
  ],
  CBSE: [
    ['Chemical reactions', 'Present'],
    ['Life processes', 'Next up'],
    ['Polynomials', 'Revise'],
    ['Federalism', 'Present'],
    ['Resources and development', 'Next up'],
  ],
}

function SyllabusStage() {
  return (
    <Stage<SyllabusState>
      cursor={{ at: 'board', kind: 'pointer', ripple: true }}
      compact={COMPACT}
      height={HEIGHT}
      initial={{ board: 'ICSE', menu: false }}
      play="hover"
      poster={{ board: 'CBSE', menu: false }}
      script={async (a) => {
        await a.enter('board')
        await a.wait(300)
        await a.click('board')
        await a.set({ menu: true })
        await a.wait(420)
        await a.click('board-cbse')
        await a.set({ board: 'CBSE', menu: false })
        a.mark('switched')
        await a.wait(1700)
      }}
      width={WIDTH}
    >
      {(s) => (
        <WindowBody url="markhall.app/syllabus">
          <header className="ls-head">
            <span className="ls-kicker">Syllabus</span>
            <button className="ls-board" data-target="board" type="button">
              <span>{s.board}</span>
              <span className="ls-board-class">Class 10</span>
              <Icon name="chevron-down" size={11} />
            </button>
          </header>

          <div className="ls-board-menu" data-open={s.menu || undefined}>
            {(['CBSE', 'ICSE'] as Board[]).map((board) => (
              <button
                data-on={s.board === board || undefined}
                data-target={`board-${board.toLowerCase()}`}
                key={board}
                type="button"
              >
                {board}
                <span>Class 10</span>
              </button>
            ))}
          </div>

          <div className="ls-chapters">
            {CHAPTERS[s.board].map(([title, state], i) => (
              <Row
                className="ls-crow"
                key={i}
                lead={<span className="ls-status" data-state={state} />}
                meta={<Swap id={`${s.board}-${i}-meta`}>{state}</Swap>}
                pad={8}
                title={<Swap id={`${s.board}-${i}`}>{title}</Swap>}
              />
            ))}
          </div>

          <p className="ls-footnote">
            Showing 5 of 42 chapters · <Swap id={`${s.board}-foot`}>{`${s.board} Class 10`}</Swap>
          </p>
        </WindowBody>
      )}
    </Stage>
  )
}

export function LandingStage({ label, name }: LandingStageProps) {
  return (
    <div className="landing-figure">
      <StageFrame label={label}>
        {name === 'seat' && <SeatStage />}
        {name === 'doubt' && <DoubtStage />}
        {name === 'mark' && <MarkStage />}
        {name === 'check' && <CheckStage />}
        {name === 'review' && <ReviewStage />}
        {name === 'syllabus' && <SyllabusStage />}
      </StageFrame>
    </div>
  )
}
