import { photo } from "@/lib/photos"
import type { StoryProps } from "@/trips/registry"
import { THREAD } from "./thread"

export default function Story({ trip }: StoryProps) {
  return (
    <div className="mt-8">
      <p className="max-w-xl font-serif text-lg text-ink italic">
        Madrid, vu par Jules pour deux : quatre jours de messages envoyés à Lucie, restée à son bureau, photos à l'appui.
      </p>

      <div className="mx-auto mt-8 max-w-xl overflow-hidden rounded-2xl border border-navy/15 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-navy/10 bg-paper px-4 py-3">
          <span aria-hidden className="grid size-10 place-items-center rounded-full bg-blush font-serif text-lg text-navy">L</span>
          <div>
            <p className="font-serif text-lg leading-tight text-navy">Lucie</p>
            <p className="text-xs text-stone">répond entre deux réunions</p>
          </div>
        </div>

        <div className="space-y-8 px-3 py-6 sm:px-5">
          {THREAD.map((day) => (
            <section key={day.id} aria-labelledby={`day-${day.id}`}>
              <h2 id={`day-${day.id}`} className="mx-auto w-fit rounded-full bg-navy/5 px-3 py-1 text-xs font-medium tracking-wider text-stone uppercase">
                {day.label}
              </h2>
              <ol className="mt-5 space-y-6">
                {day.messages.map((m) => {
                  const eager = day.id === THREAD[0].id
                  return (
                    <li key={m.time} className="space-y-2">
                      <div className={`ml-auto rounded-2xl rounded-br-sm bg-ocean p-1.5 text-white ${m.img && m.img.h > m.img.w ? "max-w-[17rem]" : "max-w-[88%] sm:max-w-[80%]"}`}>
                        {m.img && (
                          <img
                            src={photo(trip.slug, m.img.file)}
                            alt={m.img.alt}
                            width={m.img.w}
                            height={m.img.h}
                            loading={eager ? "eager" : "lazy"}
                            className={`h-auto rounded-xl bg-white object-cover w-full`}
                          />
                        )}
                        <p className="px-2 pt-2 pb-1 text-base leading-snug">{m.text}</p>
                        <p className="px-2 pb-1 text-right text-xs text-white/75">
                          <span className="sr-only">Jules, </span>
                          <time>{m.time}</time>
                        </p>
                      </div>
                      {m.reply && (
                        <div className="max-w-[75%] rounded-2xl rounded-bl-sm bg-blush px-3 py-2 text-ink">
                          <p className="text-base leading-snug">{m.reply.text}</p>
                          <p className="mt-0.5 text-xs text-stone">
                            <span className="sr-only">Lucie, </span>
                            <time>{m.reply.time}</time>
                          </p>
                        </div>
                      )}
                    </li>
                  )
                })}
              </ol>
            </section>
          ))}
        </div>
      </div>

      <p className="mt-12 border-t border-navy/15 pt-6 text-right font-serif text-ink">
        Fin du fil. Lucie a tout lu, parfois en différé.
        <span className="mt-1 block text-sm text-stone italic">Le correspondant officiel de Madrid (une seule abonnée, mais fidèle)</span>
      </p>
    </div>
  )
}
