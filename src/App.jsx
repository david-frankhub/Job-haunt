import { useMemo, useState } from 'react';
import { ArrowRight, Search, MapPin, Clock3, Bookmark, BriefcaseBusiness, GraduationCap, HeartHandshake, Landmark, Menu, X, ChevronDown, Sparkles, Bell, SlidersHorizontal } from 'lucide-react';

const categories = [
  { name: 'All opportunities', icon: Sparkles },
  { name: 'NGO Jobs', icon: HeartHandshake },
  { name: 'Government Jobs', icon: Landmark },
  { name: 'Private Sector', icon: BriefcaseBusiness },
  { name: 'Scholarships', icon: GraduationCap },
  { name: 'Internships', icon: Clock3 },
];

const opportunities = [
  { id: 1, category: 'NGO Jobs', title: 'Programme Assistant', organization: 'Development Support Initiative', location: 'Abuja, FCT', type: 'Full-time', deadline: 'Jan 18, 2027', posted: '2 hours ago', tag: 'Featured', color: 'mint', description: 'Support programme coordination, field activities and reporting across community development projects.' },
  { id: 2, category: 'Scholarships', title: '2027 Undergraduate Scholarship', organization: 'National Education Support Fund', location: 'Across Nigeria', type: 'Scholarship', deadline: 'Jan 25, 2027', posted: '5 hours ago', tag: 'Closing soon', color: 'gold', description: 'Financial support opportunity for eligible Nigerian undergraduates in accredited institutions.' },
  { id: 3, category: 'Government Jobs', title: 'Administrative Officer II', organization: 'Federal Public Service', location: 'Nationwide', type: 'Full-time', deadline: 'Feb 02, 2027', posted: 'Yesterday', tag: 'New', color: 'blue', description: 'An entry-level public service role supporting administrative operations and official correspondence.' },
  { id: 4, category: 'Private Sector', title: 'Customer Success Associate', organization: 'Nexa Technologies', location: 'Lagos / Hybrid', type: 'Full-time', deadline: 'Jan 30, 2027', posted: 'Yesterday', tag: '', color: 'purple', description: 'Help customers get the best from digital products while working with a growing technology team.' },
  { id: 5, category: 'Internships', title: 'Graduate Trainee Programme', organization: 'Westbridge Consulting', location: 'Lagos, Nigeria', type: 'Graduate programme', deadline: 'Feb 10, 2027', posted: '2 days ago', tag: 'Popular', color: 'orange', description: 'A structured development programme for recent graduates interested in business and operations.' },
  { id: 6, category: 'NGO Jobs', title: 'Community Engagement Officer', organization: 'HopeWorks Foundation', location: 'Yola, Adamawa', type: 'Contract', deadline: 'Feb 06, 2027', posted: '2 days ago', tag: '', color: 'mint', description: 'Coordinate community outreach and stakeholder engagement for local impact programmes.' },
];

function App() {
  const [activeCategory, setActiveCategory] = useState('All opportunities');
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('All Nigeria');
  const [saved, setSaved] = useState([]);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filtered = useMemo(() => opportunities.filter((item) => {
    const matchesCategory = activeCategory === 'All opportunities' || item.category === activeCategory;
    const query = search.toLowerCase().trim();
    const matchesSearch = !query || [item.title, item.organization, item.category, item.location].join(' ').toLowerCase().includes(query);
    const matchesLocation = location === 'All Nigeria' || item.location.toLowerCase().includes(location.toLowerCase());
    return matchesCategory && matchesSearch && matchesLocation;
  }), [activeCategory, search, location]);

  const toggleSaved = (id) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#" aria-label="Legi-Job-Hunt home"><span className="brand-mark">L<span>J</span></span><span>Legi<span className="brand-light">-Job-Hunt</span><small>OPPORTUNITIES THAT MOVE YOU</small></span></a>
        <nav className={mobileMenu ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          <a className="nav-active" href="#latest" onClick={() => setMobileMenu(false)}>Find opportunities</a>
          <a href="#categories" onClick={() => setMobileMenu(false)}>Categories</a>
          <a href="#how" onClick={() => setMobileMenu(false)}>How it works</a>
          <a href="#newsletter" onClick={() => setMobileMenu(false)}>Get alerts</a>
        </nav>
        <div className="header-actions">
          <button className="saved-link" onClick={() => scrollTo('latest')}><Bookmark size={16} /> Saved <span>{saved.length}</span></button>
          <button className="post-button" onClick={() => scrollTo('newsletter')}>Get job alerts <ArrowRight size={15} /></button>
        </div>
        <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={mobileMenu} onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-pattern" />
          <div className="hero-content">
            <div className="eyebrow"><span /> YOUR NEXT OPPORTUNITY STARTS HERE</div>
            <h1>Find jobs, scholarships<br />and opportunities that<br /><em>move you forward.</em></h1>
            <p>A trusted place to discover opportunities across Nigeria — from meaningful careers to funding your education.</p>
            <div className="search-panel">
              <label className="search-field"><Search size={19} /><input value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && scrollTo('latest')} placeholder="Job title, keyword or organisation" aria-label="Search opportunities" /></label>
              <span className="search-divider" />
              <label className="location-field"><MapPin size={18} /><select value={location} onChange={(e) => setLocation(e.target.value)} aria-label="Filter by location"><option>All Nigeria</option><option>Abuja</option><option>Lagos</option><option>Yola</option></select><ChevronDown size={14} /></label>
              <button className="search-button" onClick={() => scrollTo('latest')}>Search opportunities <ArrowRight size={16} /></button>
            </div>
            <div className="hero-note"><span><span className="tiny-check">✓</span> NGO & government roles</span><span><span className="tiny-check">✓</span> Scholarships & internships</span><span><span className="tiny-check">✓</span> Nationwide opportunities</span></div>
          </div>
        </section>

        <section className="stats-strip" aria-label="Portal coverage">
          <div className="stats-intro"><strong>One destination.</strong><span>More ways to move forward.</span></div>
          <div className="stat"><strong>05<span>+</span></strong><small>Opportunity categories</small></div>
          <div className="stat"><strong>36</strong><small>States in Nigeria</small></div>
          <div className="stat"><strong>01</strong><small>Place to start</small></div>
        </section>

        <section className="categories-section" id="categories">
          <div className="section-heading"><div><div className="section-kicker">EXPLORE WHAT'S NEXT</div><h2>Opportunities for every next step</h2></div><p>Find the right path, whether you're building a career or investing in your future.</p></div>
          <div className="category-grid">{categories.slice(1).map(({ name, icon: Icon }, index) => <button className={'category-tile tile-' + index} key={name} onClick={() => { setActiveCategory(name); scrollTo('latest'); }}><span className="category-icon"><Icon size={21} /></span><span><strong>{name}</strong><small>{['Purpose-led roles with impact','Public sector opportunities','Opportunities with growing companies','Funding for your education','Build experience and skills'][index]}</small></span><ArrowRight className="category-arrow" size={18} /></button>)}</div>
        </section>

        <section className="latest-section" id="latest">
          <div className="section-heading latest-heading"><div><div className="section-kicker">FRESH PICKS</div><h2>Latest opportunities</h2><p className="latest-sub">Explore curated openings and keep track of the ones that matter to you.</p></div><span className="updated-label"><span /> OPPORTUNITY PREVIEW</span></div>
          <div className="filter-row"><div className="filter-tabs">{categories.map(({ name }) => <button key={name} className={activeCategory === name ? 'filter-tab selected' : 'filter-tab'} onClick={() => setActiveCategory(name)}>{name}</button>)}</div><button className="filter-button" onClick={() => { setActiveCategory('All opportunities'); setSearch(''); setLocation('All Nigeria'); }}><SlidersHorizontal size={15} /> Reset filters</button></div>
          <div className="results-note">Showing <strong>{filtered.length} opportunities</strong><span>·</span> Nigeria</div>
          <div className="opportunity-grid">{filtered.map((item) => <article className="opportunity-card" key={item.id}><div className="card-top"><span className={'org-avatar ' + item.color}>{item.organization.split(' ').map((word) => word[0]).slice(0,2).join('')}</span><span className="card-category">{item.category}</span><button className={saved.includes(item.id) ? 'bookmark-button is-saved' : 'bookmark-button'} aria-label={saved.includes(item.id) ? 'Remove saved opportunity' : 'Save opportunity'} onClick={() => toggleSaved(item.id)}><Bookmark size={18} fill={saved.includes(item.id) ? 'currentColor' : 'none'} /></button></div><div className="card-title-row"><h3>{item.title}</h3>{item.tag && <span className={'tag tag-' + item.tag.toLowerCase().replace(' ', '-')}>{item.tag}</span>}</div><p className="org-name">{item.organization}</p><p className="card-description">{item.description}</p><div className="card-meta"><span><MapPin size={14} />{item.location}</span><span><BriefcaseBusiness size={14} />{item.type}</span></div><div className="card-footer"><span className="deadline"><Clock3 size={14} /> Deadline: <strong>{item.deadline}</strong></span><button onClick={() => window.alert('Full opportunity details and official application links will appear when the listings database is connected.')}>View details <ArrowRight size={15} /></button></div><div className="posted-time">Sample listing · Posted {item.posted}</div></article>)}</div>
          {filtered.length === 0 && <div className="empty-state"><Search size={28} /><h3>No matching opportunities yet</h3><p>Try another keyword or clear your filters to see more openings.</p><button onClick={() => { setActiveCategory('All opportunities'); setSearch(''); setLocation('All Nigeria'); }}>Clear filters</button></div>}
          <div className="demo-notice">Preview content: these sample listings demonstrate the portal. Live opportunities and verified application links will be added when the listings database is connected.</div>
        </section>

        <section className="how-section" id="how"><div className="how-copy"><div className="section-kicker">SIMPLE. CLEAR. ACCESSIBLE.</div><h2>Less searching.<br /><em>More discovering.</em></h2><p>Bring opportunities from different sectors into one easy-to-use place, so you can spend less time looking and more time preparing for what's next.</p><a href="#latest">Explore opportunities <ArrowRight size={16} /></a></div><div className="steps"><div className="step"><span>01</span><div><strong>Find your fit</strong><p>Browse by category, location or keyword to find opportunities that match your goals.</p></div></div><div className="step"><span>02</span><div><strong>Know the details</strong><p>Check eligibility, requirements, deadlines and application instructions.</p></div></div><div className="step"><span>03</span><div><strong>Take your shot</strong><p>Follow the official application link and take the next step in your journey.</p></div></div></div></section>

        <section className="newsletter-section" id="newsletter"><div className="newsletter-icon"><Bell size={22} /></div><div><div className="section-kicker">DON'T MISS YOUR NEXT CHANCE</div><h2>Good opportunities don't wait.</h2><p>Get ready for job and scholarship alerts. Email notifications are coming soon.</p></div><a href="mailto:hello@jobhaunt.ng?subject=Notify%20me%20about%20Legi-Job-Hunt">Notify me <ArrowRight size={16} /></a></section>
      </main>
      <footer className="footer"><a className="brand footer-brand" href="#"><span className="brand-mark">L<span>J</span></span><span>Legi<span className="brand-light">-Job-Hunt</span><small>OPPORTUNITIES THAT MOVE YOU</small></span></a><span>Helping Nigerians find what's next.</span><span>© 2026 Legi-Job-Hunt. All rights reserved.</span></footer>
    </div>
  );
}

export default App;
