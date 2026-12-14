export default function Footer() {
  return (
    <footer><div className="wrap">
      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><img className="lg" style={{ height: 26 }} src="/logo-mark.png" alt="RO" />© {new Date().getFullYear()} RO Agency. Build. Automate. Grow.</span>
      <span>Founder: Rohit Rikame</span>
    </div></footer>
  );
}
