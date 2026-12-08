import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { groups, project, sourceLines } from './fixture';
import { depart, mix, outlineWipe, progress, travel } from './motion';
import { cut, voice } from './timeline';

type FrameProps = { frame: number };

export function TypeReveal({ children, amount, className = '' }: {
  children: React.ReactNode;
  amount: number;
  className?: string;
}) {
  return <div className={`type-mask ${className}`}>
    <div style={{ transform: `translateY(${(1 - amount) * 106}%)`, opacity: mix(0.72, 1, amount) }}>{children}</div>
  </div>;
}

export function ProposalPage({ active = -1 }: { active?: number }) {
  return <div className="proposal-page">
    <div className="proposal-header"><span>Project proposal</span><span>January 2027</span></div>
    <div className="proposal-title">Community<br />Garden Pilot</div>
    <p className="proposal-lead">Prepare a shared garden site and organize a volunteer build for the pilot launch.</p>
    <div className="proposal-plan">
      {groups.map((group, index) => (
        <div key={group.title}>
          <strong className={active === 0 && index === 0 ? 'proposal-selected' : ''}>{group.title}</strong>
          <div className={active === 1 && index === 1 ? 'proposal-selected' : ''}>{group.task}</div>
          <div className="proposal-child">{group.subtask}</div>
        </div>
      ))}
    </div>
    <div className={`proposal-decision ${active === 2 ? 'proposal-selected' : ''}`}>
      <b>Launch decision</b><span>{sourceLines[2].text}.</span>
    </div>
    <div className="proposal-footer">{project}</div>
  </div>;
}

function PaperStack() {
  const frame = useCurrentFrame();
  const order = progress(frame, voice.became - 4, voice.became + 54, travel);
  const push = progress(frame, cut.overhead - 38, cut.overhead + 11, depart);
  const drift = Math.min(1, frame / cut.overhead);
  return <div className="intro-paper" style={{
    transform: `translate3d(${mix(26, -32, drift) - 153 * push}px,${mix(14, -30, drift) - 80 * push}px,0) rotate(${mix(-17, -9, order)}deg) scale(${mix(1.12, 1.21, order) + 0.52 * push})`,
  }}>
    {[2, 1].map((sheet) => <div key={sheet} className={`paper-under paper-under-${sheet}`} style={{
      transform: `translate(${mix(62 * sheet, 11 * sheet, order)}px,${mix(-43 * sheet, 12 * sheet, order)}px) rotate(${mix(9 * sheet, 1.2 * sheet, order)}deg)`,
    }} />)}
    <ProposalPage active={order > 0.8 ? 0 : -1} />
  </div>;
}

export function Intro({ frame }: FrameProps) {
  const opening = progress(frame, voice.whatIf - 6, voice.whatIf + 23);
  const complexity = progress(frame, voice.whatIf + 19, voice.whatIf + 47);
  const clarity = progress(frame, voice.became - 5, voice.became + 30);
  const exit = progress(frame, cut.overhead - 20, cut.overhead + 4, depart);
  return <AbsoluteFill className="intro-stage">
    <div className="intro-light" />
    <svg className="intro-rule" viewBox="0 0 1920 1080" aria-hidden="true">
      <path d={`M0 762 H${mix(490, 1295, clarity)}`} stroke="#7da7fc" strokeWidth="2" />
      <circle cx={mix(490, 1295, clarity)} cy="762" r="4" fill="#b1ceff" />
    </svg>
    {frame >= cut.overhead - 22 ? <CameraMotionBlur shutterAngle={110} samples={5}><PaperStack /></CameraMotionBlur> : <PaperStack />}
    <div className="intro-type" style={{ transform: `translateX(${-160 * exit}px)` }}>
      <TypeReveal amount={opening} className="intro-small">What if</TypeReveal>
      <TypeReveal amount={complexity} className="intro-large">complexity<span>…</span></TypeReveal>
      <TypeReveal amount={clarity} className="intro-result">became <em>clarity?</em></TypeReveal>
    </div>
  </AbsoluteFill>;
}

const editorialWords = ['plan.', 'task.', 'decision.'];
const editorialCues = [voice.plan, voice.task, voice.decision];

export function Overhead({ frame }: FrameProps) {
  const index = frame >= voice.decision ? 2 : frame >= voice.task ? 1 : 0;
  const entry = progress(frame, cut.overhead, cut.overhead + 15, travel);
  const push = progress(frame, voice.plan, cut.alignment, travel);
  const focus = progress(frame, editorialCues[index], editorialCues[index] + 16);
  return <AbsoluteFill className="overhead-stage" style={{ clipPath: outlineWipe(entry) }}>
    <div className="overhead-surface" />
    <div className="overhead-paper" style={{
      transform: `translate(${mix(9, -55, push)}px,${mix(25, -81, push)}px) rotate(${mix(-10, -4, push)}deg) scale(${mix(1.14, 1.18, push)})`,
    }}>
      <ProposalPage active={frame >= voice.plan ? index : -1} />
    </div>
    <div className="overhead-type" style={{ top: 267 + index * 83 }}>
      <div className="overhead-rule"><span style={{ width: `${mix(15, 100, focus)}%` }} /></div>
      <TypeReveal amount={progress(frame, editorialCues[index] - 3, editorialCues[index] + 12)} className="overhead-every">Every</TypeReveal>
      <TypeReveal amount={focus} className="overhead-word">{editorialWords[index]}</TypeReveal>
    </div>
  </AbsoluteFill>;
}

export function Together({ frame }: FrameProps) {
  const entry = progress(frame, cut.alignment, cut.alignment + 10, travel);
  const exit = progress(frame, cut.momentum - 14, cut.momentum + 7, depart);
  return <AbsoluteFill className="together-stage" style={{ clipPath: `inset(0 0 ${(1 - entry) * 100}% 0)` }}>
    <div className="together-type">
      <TypeReveal amount={progress(frame, voice.together, voice.together + 24)}>Working together,</TypeReveal>
      <TypeReveal amount={progress(frame, voice.effortlessly - 3, voice.effortlessly + 22)} className="together-em">effortlessly.</TypeReveal>
    </div>
    {sourceLines.map((line, index) => {
      const join = progress(frame, cut.alignment + 11 + index * 7, cut.alignment + 55 + index * 7, travel);
      const x = mix([953, 784, 1147][index], 738, join);
      const y = mix([388, 660, 873][index], 520 + index * 122, join);
      return <div key={line.topic} className="source-line" style={{
        left: x, top: y, width: mix(620, 1005, join),
        transform: `translateX(${exit * 500}px) rotate(${mix([10, -12, 6][index], 0, join)}deg)`,
        borderTopColor: line.color,
      }}><span>{line.topic}</span><b>{line.text}</b></div>;
    })}
  </AbsoluteFill>;
}

export function Momentum({ frame }: FrameProps) {
  const entry = progress(frame, cut.momentum, cut.momentum + 12, travel);
  const lower = progress(frame, voice.momentum - 9, voice.momentum + 20, travel);
  const advance = progress(frame, voice.momentum + 5, cut.importer + 17, travel);
  return <AbsoluteFill className="momentum-stage" style={{ clipPath: outlineWipe(entry) }}>
    <div className="momentum-fold" style={{ transform: `translateX(${mix(30, 320, advance)}px) rotate(-14deg)` }} />
    <div className="momentum-type" style={{ transform: `translateY(${-94 * lower}px)` }}>
      <TypeReveal amount={progress(frame, voice.friction, voice.friction + 22)} className="friction">Less friction.</TypeReveal>
      <TypeReveal amount={progress(frame, voice.momentum - 3, voice.momentum + 25)} className="momentum">More momentum.</TypeReveal>
    </div>
    <svg className="momentum-rules" viewBox="0 0 1920 1080" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${mix(116, -400, lower)} ${756 + i * 33} H${mix(1080 - i * 225, 1550 - i * 480, advance)}`}
          stroke={i === 0 ? '#80b6ff' : '#374a71'} strokeWidth={i === 0 ? 3 : 1.5} opacity={i === 0 ? 1 : 1 - lower * .75} />
      ))}
    </svg>
    <div className="momentum-proposal" style={{ transform: `translate(${mix(355, -22, advance)}px,${mix(205, -12, advance)}px) rotate(${mix(-12, -19, advance)}deg) scale(${mix(0.75, 0.55, advance)})` }}>
      <ProposalPage />
    </div>
  </AbsoluteFill>;
}
