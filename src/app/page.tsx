import PlayingCard from "@/components/PlayingCard";
import MahjongTile from "@/components/MahjongTile";
import { MAHJONG_HANDS, POKER_HANDS } from "@/data/hands";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
          Happy Birthday, Maggie!
        </p>
        <h1 className="mt-2 text-3xl font-bold sm:text-5xl">Game Night Cheat Sheet</h1>
        <p className="mx-auto mt-3 max-w-xl text-base opacity-70">
          Every winning hand in poker and mahjong, all in one place.
        </p>
        <nav className="mt-6 flex justify-center gap-3 text-sm font-medium">
          <a
            href="#poker"
            className="rounded-full border border-current/20 px-4 py-2 hover:bg-foreground/5"
          >
            Poker hands
          </a>
          <a
            href="#mahjong"
            className="rounded-full border border-current/20 px-4 py-2 hover:bg-foreground/5"
          >
            Mahjong hands
          </a>
        </nav>
      </header>

      <section id="poker" className="scroll-mt-6">
        <h2 className="text-2xl font-bold sm:text-3xl">Poker Hand Rankings</h2>
        <p className="mt-1 opacity-70">
          From strongest to weakest. Faded cards don&apos;t count toward the hand.
        </p>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {POKER_HANDS.map((hand, i) => (
            <li
              key={hand.name}
              className="rounded-2xl border border-emerald-900/20 bg-emerald-800 p-4 text-white shadow-sm"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-sm font-semibold text-emerald-200">{i + 1}</span>
                <h3 className="text-lg font-semibold">{hand.name}</h3>
              </div>
              <p className="mt-1 text-sm text-emerald-100/90">{hand.description}</p>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {hand.cards.map(([rank, suit, counts], j) => (
                  <PlayingCard key={j} rank={rank} suit={suit} dim={!counts} />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="mahjong" className="mt-16 scroll-mt-6">
        <h2 className="text-2xl font-bold sm:text-3xl">Mahjong Winning Hands</h2>
        <p className="mt-1 opacity-70">
          Fourteen tiles each, grouped into their sets and pair.
        </p>
        <ol className="mt-6 grid gap-4">
          {MAHJONG_HANDS.map((hand) => (
            <li
              key={hand.name}
              className="rounded-2xl border border-red-900/20 bg-red-800 p-4 text-white shadow-sm"
            >
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h3 className="text-lg font-semibold">{hand.name}</h3>
                {hand.chinese && (
                  <span className="text-base text-red-200">{hand.chinese}</span>
                )}
              </div>
              <p className="mt-1 text-sm text-red-100/90">{hand.description}</p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-3">
                {hand.groups.map((group, j) => (
                  <figure key={j} className="flex flex-col items-center">
                    <div className="flex flex-wrap justify-center gap-0.5">
                      {group.tiles.map((t, k) => (
                        <div key={k} className="w-9 sm:w-11">
                          <MahjongTile code={t} />
                        </div>
                      ))}
                    </div>
                    <figcaption className="mt-1 text-xs text-red-100/80">
                      {group.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
