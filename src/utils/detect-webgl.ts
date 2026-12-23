
export function detectWebGL() {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');

  if (!gl) return { supported: false };

  if (gl.getError() !== gl.NO_ERROR) return { supported: false };

  return { supported: true, context: gl };
}