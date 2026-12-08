export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION = 20 * FPS;

const at = (seconds: number) => Math.round(seconds * FPS);

// Seconds from the untrimmed VO file, measured on its 10 ms RMS envelope.
export const voice = {
  whatIf: at(0.23),
  became: at(1.75),
  plan: at(4.02),
  task: at(5.17),
  decision: at(6.22),
  together: at(7.44),
  effortlessly: at(8.68),
  friction: at(9.99),
  momentum: at(11.2),
  meet: at(12.82),
  eflow: at(13.31),
  execution: at(14.06),
  flow: at(16.13),
  end: at(17.4758958),
};

export const cut = {
  overhead: voice.plan - 10,
  alignment: voice.together,
  momentum: voice.friction,
  importer: voice.meet - 20,
  selected: voice.meet + 7,
  timeSkip: voice.eflow + 14,
  ready: voice.execution + 3,
  table: voice.execution + 21,
  groupOne: voice.execution + 25,
  groupTwo: voice.execution + 46,
  dependency: voice.flow - 39,
  selectedPredecessor: voice.flow - 23,
  dependencySaved: voice.flow - 1,
  pullback: voice.flow + 8,
  phone: voice.flow + 12,
  outro: voice.end + 1,
};
