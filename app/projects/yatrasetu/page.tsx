import type { Metadata } from 'next';
import Image from 'next/image';
import HeadingAnchor from '@/components/HeadingAnchor';
import TransitionLink from '@/components/TransitionLink';
import { plates, site, stackItems, type Plate } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'YatraSetu — TripRescue',
  description:
    'Case study of YatraSetu — TripRescue, a travel disruption recovery prototype built with Team CodeHunters and HackCelestial 3.0 Finalist.',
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
        Plate {plate.plate} — {plate.title}. {plate.caption}
      </span>
    </div>
  );
}

export default function YatraSetuPage() {
  const [dashboard, impact, recovery, plan, updated] = plates;

  return (
    <>
      <h1>YatraSetu — TripRescue</h1>

      <p>
        <em>
          The trip changes. The plan adapts. Built with Team CodeHunters as a HackCelestial
          3.0 Finalist prototype, hosted live on Vercel.
        </em>
      </p>

      <p>
        Most travel products focus on booking the trip. The harder engineering problem starts
        when a single flight slips three hours and every downstream booking — pickup, check-in,
        morning tour and onward train — shifts with it. YatraSetu models that dependency chain
        directly in the browser.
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
          Each booking reads timing from the node before it. One delay propagates forward
          before any recovery plan is chosen.
        </span>
      </div>

      <HeadingAnchor id="trip-chain">A trip is a chain</HeadingAnchor>

      <p>
        Trip ingestion accepts flights, hotels, trains, transfers and activities with date
        validation, or loads a ready-made Mumbai → Paris → Amsterdam itinerary in one click.
        Five bookings sit on a single chronological rail: Air India AI-142, CDG airport
        transfer, Hotel Lumière, Eiffel Tower Tour and Eurostar 9321.
      </p>

      <FramedPlate plate={dashboard} />

      <HeadingAnchor id="delay-to-recovery">Impact propagation</HeadingAnchor>

      <p>
        A flight delay or cancellation, train delay, unavailable hotel or cancelled activity
        can be simulated. As the delay is adjusted, the engine in{' '}
        <code>src/utils/impactEngine.ts</code> runs plain client-side TypeScript arithmetic:
      </p>

      <ol>
        <li>
          <strong>Flight:</strong> scheduled touchdown plus simulated delay sets revised
          arrival.
        </li>
        <li>
          <strong>Airport transfer:</strong> terminal exit is modelled as touchdown plus 60
          minutes for immigration, baggage and customs. If pickup falls before exit, it is
          missed; under 45 minutes of margin flags a tight buffer.
        </li>
        <li>
          <strong>Hotel, tour and train:</strong> estimated hotel arrival adds a 45-minute
          drive, then downstream fixed timings are compared against the revised timeline.
        </li>
      </ol>

      <FramedPlate plate={impact} />

      <HeadingAnchor id="three-plans">Recovery planner</HeadingAnchor>

      <p>
        Rather than hiding trade-offs behind a single answer, the recovery planner compares
        three concrete strategies side by side:
      </p>

      <ul>
        <li>
          <strong>Recommended</strong> — Keep the flight, move the airport pickup to 11:00 PM
          and reschedule the Eiffel Tower tour to 20 September.
        </li>
        <li>
          <strong>Lowest cost</strong> — Keep the flight, re-dispatch the transfer and cancel
          the tour for a refund.
        </li>
        <li>
          <strong>Fastest</strong> — Switch to an earlier partner flight and keep the transfer
          and tour untouched, at the highest added cost.
        </li>
      </ul>

      <FramedPlate plate={recovery} />

      <FramedPlate plate={plan} />

      <HeadingAnchor id="apply-plan">State persistence</HeadingAnchor>

      <p>
        Choosing a plan rewrites the itinerary across all affected bookings.{' '}
        <code>TripProvider</code> mirrors state to browser <code>localStorage</code> under{' '}
        <code>yatrasetu_trip</code>, <code>yatrasetu_recovered</code> and{' '}
        <code>yatrasetu_delay</code>, so reloading on the recovered itinerary preserves the
        exact state during a live demo.
      </p>

      <FramedPlate plate={updated} />

      <HeadingAnchor id="scope">Honest scope</HeadingAnchor>

      <p>
        The prototype is intentionally scoped to one trip and one disruption at a time. There
        is no backend, no database, no live airline or hotel API, no real bookings and no
        payments. Although the hackathon title mentions “AI”, the recovery logic inside{' '}
        <code>impactEngine.ts</code> is deterministic TypeScript rules — not an LLM or machine
        learning model.
      </p>

      <HeadingAnchor id="stack">Stack and links</HeadingAnchor>

      <p>
        Built with {stackItems.join(', ')}. Type-checked with <code>tsc</code>, linted with{' '}
        <code>oxlint</code>, and paired with assert-based scenario checks in{' '}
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
