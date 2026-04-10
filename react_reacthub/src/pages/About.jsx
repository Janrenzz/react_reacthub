import { CalendarDays, Mail, MapPin } from 'lucide-react';

const contributors = [
  {
    name: 'Dan Abramov',
    role: 'React Core',
    initial: 'D',
    className: 'contributor-avatar contributor-avatar--orange',
  },
  {
    name: 'Sophie Alpert',
    role: 'Engineering',
    initial: 'S',
    className: 'contributor-avatar contributor-avatar--pink',
  },
  {
    name: 'Sebastian M',
    role: 'Architecture',
    initial: 'S',
    className: 'contributor-avatar contributor-avatar--blue',
  },
  {
    name: 'Andrew Clark',
    role: 'Core Team',
    initial: 'A',
    className: 'contributor-avatar contributor-avatar--green',
  },
];

function About() {
  return (
    <div>
      <div className="page-header">
        <h1>
          About <span className="page-title-accent">.</span>
        </h1>
        <span className="page-badge">v18.3.0</span>
      </div>

      <section className="about-hero">
        <div className="about-logo">R</div>

        <div className="about-hero__content">
          <h2>ReactHub</h2>
          <p>Advanced React Learning Platform</p>
        </div>
      </section>

      <section className="about-stats-grid">
        <div className="about-stat-card">
          <strong>50+</strong>
          <span>Articles</span>
        </div>

        <div className="about-stat-card">
          <strong>12</strong>
          <span>Contributors</span>
        </div>

        <div className="about-stat-card">
          <strong>10K</strong>
          <span>Readers</span>
        </div>

        <div className="about-stat-card">
          <strong>2024</strong>
          <span>Since</span>
        </div>
      </section>

      <section className="about-section-block">
        <h3 className="about-section-title">About</h3>

        <div className="about-copy">
          <p>
            ReactHub is a curated platform for learning advanced React concepts.
            The platform collaborates with React core team members and industry
            experts to bring in-depth tutorials, real-world patterns, and
            insider knowledge about the React ecosystem.
          </p>

          <p>
            Whether you&apos;re mastering hooks, exploring concurrent features,
            or building production applications, the content is designed to
            accelerate the journey from intermediate to expert React developer.
          </p>
        </div>
      </section>

      <section className="about-section-block">
        <h3 className="about-section-title">Contributors</h3>

        <div className="contributors-grid">
          {contributors.map((person) => (
            <div key={person.name} className="contributor-card">
              <div className={person.className}>{person.initial}</div>
              <h4>{person.name}</h4>
              <span>{person.role}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-card">
        <h3>Get in Touch</h3>

        <div className="contact-grid">
          <div className="contact-row">
            <Mail size={18} />
            <span>hello@reacthub.dev</span>
          </div>

          <div className="contact-row">
            <MapPin size={18} />
            <span>San Francisco, CA</span>
          </div>

          <div className="contact-row">
            <CalendarDays size={18} />
            <span>Mon-Fri, 9am-6pm PST</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;