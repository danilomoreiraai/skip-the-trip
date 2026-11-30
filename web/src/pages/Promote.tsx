import { Building2, CircleCheck, CircleX, MapPin, Star } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { BathroomIcon } from "../components/BathroomIcon";
import "./promote.css";

const features = [
  {
    icon: Building2,
    title: "Check HH5 at a glance",
    description:
      "See availability for 12 female, male and accessible bathrooms across the ground floor and three upper floors.",
  },
  {
    icon: Star,
    title: "Save your usual stop",
    description:
      "Pick one favorite in Consult. Its status appears when you open the app, and your choice stays in this browser.",
  },
  {
    icon: MapPin,
    title: "Help the next person",
    description:
      "Check status from anywhere on Mobile device or Mac. To vote, choose Mobile device and confirm you’re near HH5. No account is needed.",
  },
];

export default function Promote() {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "About the project | Skip The Trip";
    heading.current?.focus();
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="promote">
      <header className="product-intro promote-intro">
        <h1 ref={heading} tabIndex={-1}>
          Know before you go.
        </h1>
        <p>
          Check bathroom availability in HH5 before you head over. A quick
          update can save the next person a trip.
        </p>
        <Link className="button promote-primary" to="/">
          Open the app
        </Link>
      </header>

      <figure className="promote-example">
        <figcaption className="promote-example-heading">
          <span className="overview-floor-code">GF</span>
          <strong>HH5 · Ground floor</strong>
          <span>Example</span>
        </figcaption>
        <ul className="overview-grid promote-example-grid">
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

      <section className="promote-section" aria-labelledby="promote-features">
        <h2 id="promote-features">What you can do</h2>
        <ul className="promote-features">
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

      <section className="promote-section" aria-labelledby="promote-status">
        <h2 id="promote-status">How status works</h2>
        <dl className="promote-status">
          <div className="promote-status-yes">
            <dt>
              <CircleCheck size={18} aria-hidden="true" /> Available
            </dt>
            <dd>The default status. A Yes vote reopens a bathroom.</dd>
          </div>
          <div className="promote-status-no">
            <dt>
              <CircleX size={18} aria-hidden="true" /> Unavailable
            </dt>
            <dd>A No vote closes it for 30 minutes or until a Yes vote.</dd>
          </div>
        </dl>
        <p>
          Status refreshes automatically. In Contribute, you can see today’s
          vote totals and the time of the last report. Each browser can vote
          once every five minutes per bathroom.
        </p>
      </section>

      <section className="promote-section" aria-labelledby="promote-resources">
        <h2 id="promote-resources">Project resources</h2>
        <div className="promote-resource-links">
          <Link className="button" to="/HH5">
            View HH5
          </Link>
          <a className="button" href="mailto:support@skipthetrip.info">
            Send feedback
          </a>
        </div>
      </section>
    </main>
  );
}
