'use client';
export default function ServiceLink({ name }: { name: string }) {
  return <a href="#contact" onClick={() => window.dispatchEvent(new CustomEvent('select-service', { detail: name }))}>Explore Service →</a>;
}
