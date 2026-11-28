import Countdown from "./Countdown";

export default function Home() {
  return (
    <main className="container">
      <div className="card">
        <p className="eyebrow">Advocacia</p>
        <h1>Laise Bayer</h1>
        <p className="subtitle">Advogada</p>
        <div className="divider" />
        <p className="message">Site em construção</p>
        <p className="note">Em breve, um novo espaço para você nos conhecer.</p>
        <Countdown />
        <p className="launch-date">Lançamento em 5 de dezembro, às 18h</p>
      </div>
      <footer>© {new Date().getFullYear()} Laise Bayer Advogada</footer>
    </main>
  );
}
