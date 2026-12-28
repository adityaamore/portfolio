import type { Metadata } from 'next';
import Image from 'next/image';
import HeadingAnchor from '@/components/HeadingAnchor';
import TransitionLink from '@/components/TransitionLink';
import { plates, site, stackItems, type Plate } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'YatraSetu',
  description:
    'Case study of YatraSetu, a travel disruption recovery prototype built with Team CodeHunters (HackCelestial 3.0 Finalist).',
  path: '/projects/yatrasetu/',
});

function FramedPlate({ plate }: { plate: Plate }) {
  return (
    <div className="sidenote-block framed">
      <div className="sidenote-content">
        <div className="framed-inner">
          <Image
            src={plate.src}
            alt={plate.alt}
            width={plate.width}
            height={plate.height}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
      <span className="sidenote">
        Plate {plate.plate}: {plate.title}. {plate.caption}
      </span>
    </div>
  );
}

export default function YatraSetuPage() {
  const [dashboard, impact, recovery, plan, updated] = plates;

  return (
    <>
      <h1>YatraSetu</h1>

      <p>
        <em>
          Built with Team CodeHunters for HackCelestial 3.0 (Finalist). Live on Vercel.
        </em>
      </p>

      <p>
        Most travel apps help you book the trip. Problems start later, when a single
        flight slips three hours and pushes the pickup, hotel check-in, morning tour and
        onward train out of sync. YatraSetu models that chain of bookings right in the
        browser.
      </p>

      <div className="sidenote-block framed">
        <div className="sidenote-content">
          <div className="framed-inner">
            <svg
              className="chain-diagram"
              viewBox="0 0 560 96"
              role="img"
              aria-label="Dependency chain: Flight, Transfer, Hotel, Tour and Train connected sequentially."
            >
              <line x1="60" y1="44" x2="500" y2="44" stroke="#d8dbdf" strokeWidth="1.5" />
              <line
                x1="60"
                y1="44"
                x2="170"
                y2="44"
                stroke="#4a515b"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              {[
                { x: 60, label: 'Flight', sub: '10:40 → +3h', fill: '#3b4149' },
                { x: 170, label: 'Transfer', sub: 'Missed', fill: '#697381' },
                { x: 280, label: 'Hotel', sub: 'Check-in', fill: '#b3b9c1' },
                { x: 390, label: 'Tour', sub: '10:00 AM', fill: '#b3b9c1' },
                { x: 500, label: 'Train', sub: 'Eurostar', fill: '#b3b9c1' },
              ].map((node) => (
                <g key={node.label}>
                  <circle cx={node.x} cy="44" r="5" fill="#fcfcfc" stroke={node.fill} strokeWidth="2" />
                  <text
                    x={node.x}
                    y="24"
                    textAnchor="middle"
                    fill="#3b4149"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="sansCore, system-ui, sans-serif"
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x}
                    y="70"
                    textAnchor="middle"
                    fill="#8c95a1"
                    fontSize="10"
                    fontFamily="Kyoto, Georgia, serif"
                    fontStyle="italic"
                  >
                    {node.sub}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
        <span className="sidenote">
          Each booking reads timing from the one before it, so a single delay ripples
          forward before you pick a fix.
        </span>
      </div>

      <HeadingAnchor id="trip-chain">A trip is a chain</HeadingAnchor>

      <p>
        You can add flights, hotels, trains, transfers and activities with date checks,
        or load a sample Mumbai → Paris → Amsterdam trip in one click. Five bookings sit
        on one timeline: Air India AI-142, CDG airport transfer, Hotel Lumière, Eiffel
        Tower Tour and Eurostar 9321.
      </p>

      <FramedPlate plate={dashboard} />

      <HeadingAnchor id="delay-to-recovery">Impact propagation</HeadingAnchor>

      <p>
        You can simulate a flight delay or cancellation, a train delay, an unavailable
        hotel, or a cancelled activity. As you adjust the delay,{' '}
        <code>src/utils/impactEngine.ts</code> runs client-side TypeScript math:
      </p>

      <ol>
        <li>
          <strong>Flight:</strong> adds the simulated delay to the scheduled landing time.
        </li>
        <li>
          <strong>Airport transfer:</strong> estimates terminal exit as landing plus 60
          minutes for immigration, bags and customs. If pickup comes before exit, it marks
          the transfer missed; under 45 minutes flags a tight buffer.
        </li>
        <li>
          <strong>Hotel, tour and train:</strong> adds a 45-minute drive for hotel arrival,
          then checks later bookings against the new timeline.
        </li>
      </ol>

      <FramedPlate plate={impact} />

      <HeadingAnchor id="three-plans">Recovery planner</HeadingAnchor>

      <p>It compares three fixed plans side by side:</p>

      <ul>
        <li>
          <strong>Recommended:</strong> keep the flight, move pickup to 11:00 PM and shift
          the Eiffel Tower tour to 20 September.
        </li>
        <li>
          <strong>Lowest cost:</strong> keep the flight, re-dispatch the transfer and
          cancel the tour for a refund.
        </li>
        <li>
          <strong>Fastest:</strong> switch to an earlier partner flight and leave the
          transfer and tour untouched, at the highest added cost.
        </li>
      </ul>

      <FramedPlate plate={recovery} />

      <FramedPlate plate={plan} />

      <HeadingAnchor id="apply-plan">State persistence</HeadingAnchor>

      <p>
        Applying a plan updates every affected booking. <code>TripProvider</code> writes
        state to browser <code>localStorage</code> under <code>yatrasetu_trip</code>,{' '}
        <code>yatrasetu_recovered</code> and <code>yatrasetu_delay</code>, so refreshing
        during a demo keeps the recovered itinerary on screen.
      </p>

      <FramedPlate plate={updated} />

      <HeadingAnchor id="limits">Limits</HeadingAnchor>

      <p>
        The prototype handles one trip and one disruption at a time. There is no backend,
        database, live airline or hotel API, booking flow or payment integration. Although
        the hackathon title mentions AI, the logic in <code>impactEngine.ts</code> uses
        deterministic TypeScript rules with no LLM or machine learning model.
      </p>

      <HeadingAnchor id="stack">Stack and links</HeadingAnchor>

      <p>
        Built with {stackItems.join(', ')}. Type-checked with <code>tsc</code>, linted
        with <code>oxlint</code>, and backed by scenario assertions in{' '}
        <code>scripts/verify-scenarios.js</code>.
      </p>

      <p>
        <a
          className="prose-link"
          href={site.demo}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open the live prototype
        </a>
        , or{' '}
        <a
          className="prose-link"
          href={site.youtube}
          target="_blank"
          rel="noopener noreferrer"
        >
          watch the 2 min 28 sec walkthrough
        </a>
        . Back to{' '}
        <TransitionLink className="prose-link" href="/projects/">
          projects
        </TransitionLink>
        .
      </p>
    </>
  );
}
