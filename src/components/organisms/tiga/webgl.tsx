import { Component, type ReactNode } from 'react';

export class Jaga extends Component<{ ganti: ReactNode; children: ReactNode }, { gagal: boolean }> {
  state = { gagal: false };
  static getDerivedStateFromError() { return { gagal: true }; }
  render() { return this.state.gagal ? this.props.ganti : this.props.children; }
}

export const adaWebGL = () => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch { return false; }
};
export const kurangiGerak = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
