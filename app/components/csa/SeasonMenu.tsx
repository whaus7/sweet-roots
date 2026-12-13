import {
  JOHNNYS_HOME,
  SEASON_GROUPS,
  SEASON_LABEL,
  johnnysUrl,
} from "@/app/lib/season";

export function SeasonMenu() {
  return (
    <section
      id="season-menu"
      aria-labelledby="season-menu-title"
      className="scroll-mt-24 border-t border-[#d9d0c0] bg-[#f4efe4] px-6 py-16 text-[#1c1812] sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#5c5348]">
          {SEASON_LABEL}
        </p>
        <h2
          id="season-menu-title"
          className="catalog-display mt-3 text-4xl leading-tight sm:text-5xl"
        >
          This season&apos;s planting menu
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3c342c]">
          Here is what we are planting for the upcoming season. Every variety
          below is a seed from{" "}
          <a
            href={JOHNNYS_HOME}
            className="underline decoration-[#1c1812]/30 underline-offset-4 hover:decoration-[#1c1812]"
            rel="noreferrer"
            target="_blank"
          >
            Johnny&apos;s Selected Seeds
          </a>
          , so you can read about each one at the source.
        </p>

        <div className="mt-12 space-y-12">
          {SEASON_GROUPS.map((group) => (
            <section key={group.id} aria-labelledby={`season-${group.id}`}>
              <h3
                id={`season-${group.id}`}
                className="catalog-display text-2xl sm:text-3xl"
              >
                {group.title}
              </h3>
              <p className="mt-2 text-base text-[#5c5348]">{group.blurb}</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.crops.map((crop) => (
                  <li
                    key={crop.itemId}
                    className="flex flex-col justify-between rounded-lg border border-[#d9d0c0] bg-white p-5"
                  >
                    <div>
                      <p className="catalog-display text-xl leading-tight">
                        {crop.name}
                      </p>
                      <p className="mt-1 text-base text-[#3c342c]">
                        {crop.type}
                      </p>
                      {crop.organicSeed ? (
                        <p className="mt-2 inline-block rounded-full bg-[#00340c]/10 px-2.5 py-0.5 text-xs font-semibold text-[#00340c]">
                          Organic seed
                        </p>
                      ) : null}
                    </div>
                    <a
                      href={johnnysUrl(crop)}
                      className="mt-4 text-sm font-semibold text-[#00340c] underline decoration-[#00340c]/30 underline-offset-4 hover:decoration-[#00340c]"
                      rel="noreferrer"
                      target="_blank"
                    >
                      View at Johnny&apos;s
                      <span className="sr-only"> ({crop.name})</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-12 max-w-2xl text-sm leading-relaxed text-[#5c5348]">
          This is the planned menu. What reaches your share depends on weather
          and germination, and we may swap a variety if it does not perform.
          Jord Haus Farms is not affiliated with Johnny&apos;s Selected Seeds.
          Links go to their site.
        </p>
      </div>
    </section>
  );
}
