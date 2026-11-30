import { Building2, MapPin, Star } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { BathroomIcon } from "../components/BathroomIcon";
import { env } from "../env";
import "./showcase.css";

const features = [
  {
    icon: Building2,
    title: "Live availability",
    description:
      "Browse bathrooms by floor and type. Status refreshes automatically and shows when the last report was submitted.",
  },
  {
    icon: Star,
    title: "Favorites",
    description:
      "Save a bathroom in this browser to see its current status when you open the app.",
  },
  {
    icon: MapPin,
    title: "Voting with proximity verification",
    description:
      "Visitors can report availability without creating an account. The demo turns off proximity verification so you can try voting from anywhere.",
  },
];

export default function Showcase() {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Project Showcase | Skip The Trip";
    heading.current?.focus();
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="showcase">
      <header className="product-intro showcase-intro">
        <h1 ref={heading} tabIndex={-1}>
          Know before you go.
        </h1>
        <p>
          Skip The Trip is a web app for checking shared bathroom availability
          before you head over. Visitors can report a change to save the next
          person a trip.
        </p>
        <a className="button showcase-primary" href="#architecture">
          Explore the architecture
        </a>
      </header>

      <figure className="showcase-example">
        <figcaption className="showcase-example-heading">
          <strong>Sample availability</strong>
          <span>Illustrative data</span>
        </figcaption>
        <ul className="overview-grid showcase-example-grid">
          <li className="overview-bathroom available">
            <BathroomIcon category="Female" />
            <strong>Female</strong>
            <span>Available</span>
          </li>
          <li className="overview-bathroom unavailable">
            <BathroomIcon category="Male" />
            <strong>Male</strong>
            <span>Unavailable</span>
          </li>
          <li className="overview-bathroom available">
            <BathroomIcon category="Accessible" />
            <strong>Accessible</strong>
            <span>Available</span>
          </li>
        </ul>
      </figure>

      <section className="showcase-section" aria-labelledby="features">
        <h2 id="features">What the app does</h2>
        <ul className="showcase-features">
          {features.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Icon size={20} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="architecture"
        className="showcase-section"
        aria-labelledby="architecture-heading"
      >
        <h2 id="architecture-heading">How it’s built</h2>
        <dl className="showcase-stack">
          <div>
            <dt>Frontend</dt>
            <dd>
              <strong>React · TypeScript · Vite</strong>
              <p>
                TanStack Query fetches and refreshes status. Tailwind CSS and
                the Signal Core theme style the responsive interface.
              </p>
            </dd>
          </div>
          <div>
            <dt>API</dt>
            <dd>
              <strong>Node.js · Fastify · Zod</strong>
              <p>
                The API validates votes and enforces a per-browser cooldown. It
                can require proximity verification. Retried requests count the
                same vote once.
              </p>
            </dd>
          </div>
          <div>
            <dt>Data</dt>
            <dd>
              <strong>PostgreSQL · Drizzle ORM</strong>
              <p>
                PostgreSQL stores reports and current status. A No vote closes a
                bathroom for 30 minutes by default. A Yes vote reopens it.
              </p>
            </dd>
          </div>
        </dl>
      </section>

      <section className="showcase-section" aria-labelledby="operations">
        <h2 id="operations">How it runs</h2>
        <dl className="showcase-operations">
          <div>
            <dt>Deployment</dt>
            <dd>
              Docker Compose runs the services. Nginx serves the frontend and
              routes API requests. Health checks verify service readiness.
            </dd>
          </div>
          <div>
            <dt>Observability</dt>
            <dd>
              Prometheus collects metrics, Grafana visualizes them and
              OpenTelemetry can trace requests from browser to database.
            </dd>
          </div>
          <div>
            <dt>Privacy</dt>
            <dd>
              Proximity is checked in memory. The API stores a temporary
              authorization and discards the exact coordinates.
            </dd>
          </div>
          <div>
            <dt>Delivery</dt>
            <dd>
              GitHub Actions runs Vitest, Playwright and staging smoke tests,
              including a database backup restore drill.
            </dd>
          </div>
        </dl>
        <Link className="button" to="/">
          {env.VITE_DEMO_VOTING ? "Try demo voting" : "Open the app"}
        </Link>
      </section>
    </main>
  );
}
