import Game404 from "@/components/Game404";
import TransitionLink from "@/components/TransitionLink";

export default function NotFound() {
  return (
    <div className="wrap page notfound">
      <p className="mono">Error 404</p>
      <h1 className="display notfound__title">Nothing here. Have a game instead.</h1>
      <p className="notfound__lead">
        This page does not exist. Move your pointer — or use the arrow keys — to dodge the blocks,
        then take one of the links below.
      </p>

      <Game404 />

      <nav className="notfound__links" aria-label="Recovery">
        <TransitionLink href="/" className="btn" cursorLabel="Home">
          Back home
        </TransitionLink>
        <TransitionLink href="/work" className="btn btn--ghost" cursorLabel="Work">
          See the work
        </TransitionLink>
      </nav>
    </div>
  );
}
