import Image from "next/image";
import { comfort } from "@/config/landing";
import { images } from "@/config/images";

/**
 * PERSUADE: answers the fears from the research (judgement, pain, upselling, surprise bills).
 * Deep navy band (theme-dark) to break the rhythm of light sections. One graphic idea: the
 * cut-corner photo frame. The photo is stock (Magnific): its alt text describes it plainly
 * and nothing on the page presents it as a real patient of the practice.
 */
export function Comfort() {
  const photo = images.reviewsHero;

  // Hidden on phones (client request, 11 Dec), to keep the phone page short.
  return (
    <section aria-labelledby="comfort-title" className="section theme-dark max-bp768:hidden">
      <div className="container-site grid grid-cols-12 items-center gap-x-grid gap-y-10">
        {photo.src && (
          <div
            className="relative col-span-5 aspect-[4/5] overflow-hidden bg-surface max-bp1200:order-2 max-bp1200:col-span-12 max-bp1200:aspect-[16/10]"
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 4rem) 0, 100% 4rem, 100% 100%, 4rem 100%, 0 calc(100% - 4rem))",
            }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              quality={80}
              sizes="(max-width: 991px) 90vw, 40vw"
              className="object-cover"
              style={{ objectPosition: photo.position }}
            />
          </div>
        )}

        <div className="col-span-6 col-start-7 max-bp1200:order-1 max-bp1200:col-span-12 max-bp1200:col-start-1">
          <h2 id="comfort-title" className="type-h2 text-balance">
            {comfort.title}
          </h2>
          <p className="mt-4 type-lead">{comfort.intro}</p>
          <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 max-bp576:grid-cols-1 max-bp576:gap-y-6">
            {comfort.items.map((item) => (
              <li key={item.title} className="border-t border-line pt-5">
                <h3 className="font-display text-h4 font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 type-body">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
