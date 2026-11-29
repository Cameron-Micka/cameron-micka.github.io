import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TopNav } from '@/ui/TopNav';
import {
  filmTimestamp,
  journeyChapters,
  journeyFilmUrl,
  journeyStills,
  journeyTitle,
} from '@/content/grandfathersJourney';
import { assetUrl } from '@/content/schema';
import { GrandfathersJourneyMap } from './GrandfathersJourneyMap';

export default function GrandfathersJourney() {
  return (
    <>
      <TopNav />
      <main id="main-content" className="page" tabIndex={-1}>
        <article>
          <p className="eyebrow">Family film / 1928–1930</p>
          <h1>{journeyTitle}</h1>
          <p className="lede">
            My grandfather was still a boy when his family sailed out of San
            Francisco in January 1928. They went east around the world and
            returned to the same harbor nearly two years later. His father
            filmed the journey, right up to the moment the California coast came
            back into view.
          </p>
          <p>
            The film is silent, but the title cards tell the story. A family
            passport photo gives way to a ship's deck and then to the locks of
            the Panama Canal. In Switzerland, the children go to school, throw
            snowballs, and race boats on Lake Geneva. There are stops in
            Morocco, Egypt, and India, and near the end two movie stars turn up
            on the ship home.
          </p>
          <a
            className="action-link primary"
            href={journeyFilmUrl(445)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch the trip on YouTube{' '}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <p className="journey-note">
            The journey runs from 7:25 to about 1:37:05 in the family film.
          </p>

          <section id="journey-route" aria-labelledby="journey-map-heading">
            <h2 id="journey-map-heading">The route around the world</h2>
            <GrandfathersJourneyMap />
          </section>

          <section aria-labelledby="journey-stills-heading">
            <h2 id="journey-stills-heading">Scenes from the family film</h2>
            <div className="journey-stills">
              {journeyStills.map(({ seconds, image, title, alt, caption }) => (
                <figure key={image}>
                  <img
                    src={assetUrl(`media/burkett-journey/${image}.webp`)}
                    alt={alt}
                    width={718}
                    height={540}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>
                    <strong>{title}</strong>
                    <p>{caption}</p>
                    <a
                      href={journeyFilmUrl(seconds)}
                      aria-label={`Watch ${title} at ${filmTimestamp(seconds)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Watch at {filmTimestamp(seconds)}
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section aria-labelledby="itinerary-heading">
            <h2 id="itinerary-heading">The itinerary, in film order</h2>
            <p>
              I used the title cards and recognizable scenes to reconstruct the
              trip. The date ranges are estimates unless the film gives a date.
              The reels may group side trips out of order, so a timestamp tells
              you where to find a scene, not when it was filmed.
            </p>
            <ol className="journey-chapters" role="list">
              {journeyChapters.map(({ id, routeLeg, title, dates, stops }) => (
                <li key={id} id={id} className={`journey-leg-${routeLeg}`}>
                  <header className="journey-chapter-heading">
                    <h3>{title}</h3>
                    <p className="journey-note">{dates}</p>
                  </header>
                  <ol className="journey-stops" role="list">
                    {stops.map(([seconds, place, note]) => (
                      <li key={seconds}>
                        <a
                          href={journeyFilmUrl(seconds)}
                          aria-label={`Watch ${place} at ${filmTimestamp(seconds)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {filmTimestamp(seconds)}
                        </a>
                        <p>
                          <strong>{place}.</strong> {note}
                        </p>
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="journey-dates">
            <h2 id="journey-dates">How the trip was dated</h2>
            <p>
              The opening card is dated January 17 to March 6, 1928. Later cards
              give April 4 at Brig, Jane's July 25 birthday in Lausanne, New
              Year's Day 1929 in Vienna, and the August 15 procession at
              Josselin. Dates without a year are placed using the reel sequence
              and the cards around them.
            </p>
            <p>
              The Pacific reel says the family celebrated Christmas twice. Going
              east across the date line means setting the calendar back a day.
              That puts the last crossing in late December 1929. The footage of
              Douglas Fairbanks and Mary Pickford is an independent clue: a{' '}
              <a href="https://www.derbysulzers.com/shipasamamaru.html">
                history of the <em>Asama Maru</em>
              </a>{' '}
              places their departure from Japan on December 21, 1929. That makes
              the ship identification likely and puts the family's return to San
              Francisco around the start of 1930, although the film gives no
              exact arrival day.
            </p>
            <p>
              Two other useful checks are{' '}
              <a href="https://www.greyhoundderby.com/Ascot%20Gold%20Cup1928.html">
                the 1928 Ascot Gold Cup result
              </a>{' '}
              and the{' '}
              <a href="https://archives.ungeneva.org/9th-ordinary-session-of-the-assembly-september-1928-file-containing-verbatim-records">
                September 1928 League of Nations records
              </a>
              . They help date the Ascot and Geneva scenes, but neither date is
              written out in the film.
            </p>
          </section>
        </article>
        <Link className="action-link" to="/blog">
          <ArrowLeft size={16} aria-hidden="true" /> Back to Blog
        </Link>
      </main>
    </>
  );
}
