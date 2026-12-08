import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { CameraMotionBlur } from '@remotion/motion-blur';
import { PerspectiveCamera, Vector3 } from 'three';
import { ProposalPage, TypeReveal } from './Editorial';
import { DesktopUI, ImportPanel, Mark, PhoneUI } from './ProductUI';
import { mix, outlineWipe, progress, travel, depart } from './motion';
import { cut, voice } from './timeline';

type FrameProps = { frame: number };

function DocumentIntake({ frame }: FrameProps) {
  const intake = progress(frame, cut.selected - 20, cut.selected + 2, travel);
  return <div className="document-intake" style={{
    transform: `translate3d(${mix(2, 1215, intake)}px,${mix(35, 18, intake)}px,0) rotate(${mix(-18, 0, intake)}deg) scale(${mix(.64, .095, intake)})`,
    clipPath: `inset(0 0 ${progress(frame, cut.selected - 3, cut.selected + 4) * 100}% 0)`,
  }}><ProposalPage /></div>;
}

export function ImportSequence({ frame }: FrameProps) {
  const entry = progress(frame, cut.importer, cut.importer + 24, travel);
  const focus = progress(frame, cut.selected - 5, cut.selected + 36, travel);
  const edit = progress(frame, cut.timeSkip, cut.timeSkip + 11, travel);
  const close = progress(frame, cut.ready + 13, cut.table + 9, depart);
  const state = frame < cut.selected ? 'choose' : frame < cut.ready ? 'read' : 'ready';
  const timedCut = frame >= cut.timeSkip && frame < cut.ready;
  const afterLabel = progress(frame, cut.timeSkip + 2, cut.timeSkip + 11);
  return <AbsoluteFill className="import-stage" style={{ clipPath: outlineWipe(entry) }}>
    <div className="import-shadow" />
    {!timedCut && <div className="import-panel-position" style={{ transform: `translate3d(${mix(38, -11, focus) - 78 * close}px,${mix(11, -14, focus)}px,0) scale(${mix(1.05, 1.24, focus) + 0.15 * close})` }}>
      <ImportPanel state={state} />
    </div>}
    {frame <= cut.selected + 3 && <DocumentIntake frame={frame} />}
    {frame >= cut.selected && frame < cut.timeSkip && <svg className="analysis-sightline" viewBox="0 0 1920 1080" aria-hidden="true">
      <path d="M28 756H590L668 679H744" fill="none" stroke="#476185" strokeWidth="2" />
      <path d="M28 756H590L668 679H744" pathLength={1} fill="none" stroke="#a9cbff" strokeWidth="3" strokeDasharray=".24 1" strokeDashoffset={1 - (frame - cut.selected) / 27} />
    </svg>}
    {timedCut && <div className="elapsed-paper" style={{ transform: `translate(${mix(420, 810, edit)}px,${mix(-180, -310, edit)}px) rotate(${mix(-13, -21, edit)}deg) scale(1.26)` }}><ProposalPage active={1} /></div>}
    <div className="import-title">
      <TypeReveal amount={progress(frame, voice.meet - 2, voice.meet + 13)} className="meet">Meet</TypeReveal>
      <TypeReveal amount={progress(frame, voice.eflow - 7, voice.eflow + 9)} className="meet-mark"><Mark light width={288} /></TypeReveal>
    </div>
    {frame >= cut.timeSkip + 1 && <div className="elapsed-caption" style={{ opacity: afterLabel * (1 - close) }}><i />After processing</div>}
  </AbsoluteFill>;
}

function StudioGeometry({ amount }: { amount: number }) {
  const camera = new PerspectiveCamera(37, 16 / 9, .1, 50);
  camera.position.set(mix(.2, 1.35, amount), 3.25, mix(8.5, 10.6, amount));
  camera.lookAt(-.15, -.12, 0);
  camera.updateMatrixWorld();
  const projected = (points: number[][]) => points.map(([x, y, z]) => {
    const p = new Vector3(x, y, z).project(camera);
    return `${((p.x + 1) * 960).toFixed(2)},${((1 - p.y) * 540).toFixed(2)}`;
  }).join(' ');
  const a = [-5.4, -1.74, 2.55], b = [5.1, -1.74, 2.55], c = [5.1, -1.74, -1.85], d = [-5.4, -1.74, -1.85];
  return <svg className="studio-geometry" viewBox="0 0 1920 1080" aria-hidden="true">
    <defs>
      <linearGradient id="table-key" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor="#7086a6" /><stop offset="1" stopColor="#435979" />
      </linearGradient>
    </defs>
    <polygon points={projected([a,b,[5.1,-1.89,2.55],[-5.4,-1.89,2.55]])} fill="#314461" />
    <polygon points={projected([b,c,[5.1,-1.89,-1.85],[5.1,-1.89,2.55]])} fill="#283951" />
    <polygon points={projected([a,b,c,d])} fill="url(#table-key)" />
    <polyline points={projected([a,b,c])} fill="none" stroke="#95adc9" strokeWidth="1.5" />
  </svg>;
}

function DeviceBodies({ amount, phone }: { amount: number; phone: number }) {
  return <>
    <div className="stand-contact" style={{ opacity: amount, transform: `translateX(${-181 * amount}px) scale(${mix(1.2, .87, amount)})` }} />
    <div className="desktop-stand" style={{ opacity: amount, left: mix(926, 726, amount), top: mix(740, 739, amount) }}><div /><i /></div>
    <div className="phone-contact" style={{ opacity: phone, transform: `translateY(${(1 - phone) * 90}px) scale(${phone})` }} />
  </>;
}

function PhoneChassis() {
  const frame = useCurrentFrame();
  const arrival = progress(frame, cut.phone, cut.phone + 33, travel);
  const moveBack = progress(frame, cut.phone + 25, cut.phone + 51, travel);
  return <div className="phone-rig" style={{
    transform: `translate3d(${mix(503, 0, arrival) + 6 * moveBack}px,${mix(186, 0, arrival) - 22 * moveBack}px,0) rotateY(${mix(-36, -8, arrival)}deg) rotateZ(${mix(9, 3, arrival)}deg) scale(${mix(1.49, 1.01, moveBack)})`,
  }}>
    <div className="phone-rim" /><div className="phone-screen"><PhoneUI /></div><div className="phone-island" />
  </div>;
}

export function WorkspaceReveal({ frame }: FrameProps) {
  const entry = progress(frame, cut.table, cut.table + 15, travel);
  const tableSet = progress(frame, cut.table, cut.table + 45, settleTable);
  const columnPush = progress(frame, cut.dependency - 12, cut.dependency + 10, travel);
  const pull = progress(frame, cut.pullback, cut.pullback + 61, travel);
  const phone = progress(frame, cut.phone, cut.phone + 34, travel);
  const departure = progress(frame, cut.outro - 11, cut.outro + 19, depart);
  const scale = mix(1.49, .91, pull) + .08 * columnPush * (1 - pull);
  const stage = amountToInk(pull);
  return <AbsoluteFill className="workspace-stage" style={{
    background: stage, clipPath: `inset(${mix(20, 0, entry)}% ${mix(6, 0, entry)}% ${mix(38, 0, entry)}% ${mix(35, 0, entry)}% round ${mix(13, 0, entry)}px)`,
  }}>
    <div className="studio-light" style={{ opacity: pull }} />
    <div className="studio-floor" style={{ opacity: pull, transform: `translateY(${(1 - pull) * 330}px)` }}><StudioGeometry amount={pull} /></div>
    <div className="device-perspective" style={{ transform: `translateX(${-124 * departure}px)` }}>
      <DeviceBodies amount={pull} phone={phone} />
      <div className="desktop-rig" style={{
        transform: `translate3d(${mix(0, -187, pull) - 23 * columnPush * (1 - pull) + 492 * (1 - entry)}px,${mix(mix(42, 30, tableSet), -35, pull) + 103 * (1 - entry)}px,0) rotateY(${mix(0, 8.5, pull)}deg) rotateX(${mix(0, -2.4, pull)}deg) scale(${scale - .37 * (1 - entry)})`,
      }}>
        <div className="desktop-back" style={{ opacity: pull }} />
        <div className="desktop-frame" style={{ borderColor: `rgba(26,38,62,${pull})` }} />
        <div className="desktop-screen"><DesktopUI frame={frame} /></div>
      </div>
      {frame >= cut.phone && (frame < cut.phone + 27
        ? <CameraMotionBlur shutterAngle={105} samples={5}><PhoneChassis /></CameraMotionBlur>
        : <PhoneChassis />)}
    </div>
  </AbsoluteFill>;
}

const settleTable = (value: number) => 1 - (1 - value) ** 3;
const amountToInk = (amount: number) => `rgb(${Math.round(mix(215, 13, amount))} ${Math.round(mix(224, 22, amount))} ${Math.round(mix(241, 43, amount))})`;

export function BrandClose({ frame }: FrameProps) {
  const wipe = progress(frame, cut.outro, cut.outro + 19, travel);
  const lockup = progress(frame, cut.outro + 5, cut.outro + 25);
  const tail = progress(frame, cut.outro + 15, cut.outro + 32);
  const orbit = progress(frame, cut.outro, cut.outro + 59, travel);
  return <AbsoluteFill className="brand-close" style={{ clipPath: outlineWipe(wipe) }}>
    <svg viewBox="0 0 1920 1080" className="brand-arc" aria-hidden="true">
      <g transform={`translate(${mix(275, 0, orbit)},${mix(92, 0, orbit)})`}>
        <path d="M1933 40C1582 -19 1307 229 1301 550c-5 271 166 480 450 576l166-1c-303-120-475-303-464-545 10-228 163-393 482-430z" fill="#131f40" />
        <path d="M1925 151c-277 49-413 185-453 363" fill="none" stroke="#294781" strokeWidth="2" />
        <path d="M1464 579c-6 17-7 26-8 43" fill="none" stroke="#60a5fa" strokeWidth="3" />
      </g>
    </svg>
    <div className="brand-lockup">
      <TypeReveal amount={lockup}><Mark light width={267} /></TypeReveal>
      <TypeReveal amount={progress(frame, cut.outro + 9, cut.outro + 28)} className="brand-line">Make everything flow.</TypeReveal>
      <TypeReveal amount={tail} className="brand-subline">Your work. Wherever you go.</TypeReveal>
    </div>
  </AbsoluteFill>;
}
