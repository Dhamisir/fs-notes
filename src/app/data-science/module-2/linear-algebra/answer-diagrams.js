export const stages = (...options) => ({ options });

export const step = (label, result, diagram, explanation) => ({
  label,
  result,
  ...diagram,
  explanation,
});

export const flow = (...items) => ({ flow: items });

export const table = (label, rows, active) => ({ label, rows, active });
export const grid = (...matrices) => ({ matrices });

export const plot = (...vectors) => ({ vectors });
export const vector = (label, to, from) => ({ label, to, from });
export const line = (label, from, to) => ({ label, from, to, line: true });
