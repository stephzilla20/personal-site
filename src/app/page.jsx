'use client'

import { useCallback, useEffect, useState } from 'react';
import { AiFillGithub, AiFillLinkedin } from 'react-icons/ai';
import { IoMdDocument } from 'react-icons/io';
import { MdEmail } from 'react-icons/md';
import { projects, experience, photos } from './data/data';
import { Viewer } from './components/Photos';

/* Extra facts per project, keyed by title (kept here so data.js stays as-is). */
const PROJECT_META = {
  'This Site': { context: 'Personal site', when: 'Ongoing' },
  Gist: { context: 'DeerHacks III', when: '2024' },
  'Smoggle Maps': { context: 'DeltaHacks X', when: '2024' },
  EcoEats: { context: 'TerraHacks', when: '2024' },
};

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'photos', label: 'Photos' },
];

const LINKS = [
  { label: 'GitHub', href: 'https://github.com/stephzilla20', Icon: AiFillGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/stephentao-/', Icon: AiFillLinkedin },
  { label: 'Email', href: 'mailto:stephentao04@gmail.com', Icon: MdEmail },
  { label: 'Résumé', href: '/resume.pdf', Icon: IoMdDocument },
];

const external = (href) =>
  href.startsWith('http') || href.endsWith('.pdf') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

const fmtWhen = (s) => (s ? s.replace(/^(\d{4})\s*-\s*\d{2}(\d{2})$/, '$1–$2') : s);

/* ── Tile shell ───────────────────────────────────────────── */
function Tile({ area, tags, tab, className = '', children, ...rest }) {
  const dim = tab !== 'all' && !tags.includes(tab);
  return (
    <div
      className={`tile ${className}${dim ? ' is-dim' : ''}`}
      style={{ gridArea: area }}
      aria-hidden={dim || undefined}
      {...rest}
    >
      {children}
    </div>
  );
}

/* ── Tabs (same sliding-pill idea as the old Detail dial) ─── */
function Tabs({ tab, onChange }) {
  return (
    <div className="tabs" role="tablist" aria-label="Filter tiles">
      {TABS.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={tab === t.id}
          className={`tabs-option${tab === t.id ? ' is-on' : ''}`}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

/* ── Currently: edit this line whenever it changes ─────── */
const CURRENTLY = 'Interning at RBC';
const LOCATION = 'Toronto';

/* ── Photo tile: slow crossfade, click to open the viewer ─── */
function PhotoTile({ title, year, images }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (images.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((c) => (c + 1) % images.length), 4500);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <>
      <button type="button" className="photo-tile" onClick={() => setOpen(i)} aria-label={`Open ${title} photos`}>
        {images.map((src, n) => (
          <img key={src} src={src} alt="" className={n === i ? 'is-on' : ''} loading={n === 0 ? 'eager' : 'lazy'} />
        ))}
        <span className="photo-caption">
          <span>{title}</span>
          <span className="photo-year">{fmtWhen(year)}</span>
        </span>
      </button>
      {open !== null && <Viewer images={images} title={title} start={open} onClose={close} />}
    </>
  );
}

/* ── Page ─────────────────────────────────────────────────── */
export default function Home() {
  const [tab, setTab] = useState('all');
  const china = photos.find((w) => w.title.startsWith('Trip to China'));
  const gdg = photos.find((w) => w.title.startsWith('Google Developer'));
  const t = { tab };

  return (
    <main className="bento-page">
      <div className="bento-top">
        <Tabs tab={tab} onChange={setTab} />
      </div>

      <div className="bento">
        <Tile area="intro" tags={['about']} className="intro" {...t}>
          <h1 className="intro-text">
            Hey there, I&apos;m <b>Stephen</b>. I&apos;m a computer science student at{' '}
            <b>Toronto Metropolitan University</b>, and I like building <b>things</b>.
          </h1>
          <p className="intro-text">
            I&apos;ve shipped <b>hackathon projects</b>, interned as a <b>software developer</b> at Info-Tech,
            and ran events as <b>VP at GDG on Campus TMU</b>.
          </p>
          <p className="intro-text">
            In my free time, I enjoy <b>basketball</b>, <b>cooking</b>, and <b>travelling</b>.
          </p>
        </Tile>


        <Tile area="curr" tags={['about']} className="currently" {...t}>
          <span className="tile-label"><span className="pulse" aria-hidden="true" />Currently…</span>
          <p className="currently-text">{CURRENTLY}</p>
          <span className="currently-loc">{LOCATION}</span>
        </Tile>

        <Tile area="links" tags={['about']} className="links-tile" {...t}>
          {LINKS.map(({ label, href, Icon }) => (
            <a key={label} href={href} className="link-btn" aria-label={label} title={label} {...external(href)}>
              <Icon aria-hidden="true" />
            </a>
          ))}
        </Tile>

        {projects.map((p, n) => {
          const meta = PROJECT_META[p.title] ?? {};
          const href = p.link || p.source;
          return (
            <Tile key={p.title} area={`p${n + 1}`} tags={['projects']} className="project" {...t}>
              <a href={href} className="project-link" {...external(href)}>
                <span className="tile-label">{meta.context}</span>
                <span className="project-title">{p.title}</span>
                <span className="project-tags">{p.tags.slice(0, 3).join(' · ')}</span>
                <span className="project-foot">
                  <span>{meta.when}</span>
                  <span className="arrow" aria-hidden="true">↗</span>
                </span>
              </a>
            </Tile>
          );
        })}

        {china && (
          <Tile area="china" tags={['photos']} className="is-photo" {...t}>
            <PhotoTile title={china.title} year={china.year} images={china.images} />
          </Tile>
        )}

        {gdg && (
          <Tile area="gdg" tags={['photos', 'about']} className="is-photo" {...t}>
            <PhotoTile title="GDG on Campus TMU" year={gdg.year} images={gdg.images} />
          </Tile>
        )}

        <Tile area="exp" tags={['about']} className="exp" {...t}>
          <span className="tile-label">Experience</span>
          <ol className="exp-list">
            {experience.map((e) => (
              <li key={e.title}>
                <span className="exp-co">{e.company.replace('Toronto Metropolitan University', 'TMU')}</span>
                <span className="exp-role">{e.title}</span>
                <span className="exp-when">{fmtWhen(e.year)}</span>
                {e.summary && <span className="exp-did">{e.summary}</span>}
              </li>
            ))}
          </ol>
        </Tile>
      </div>

      <footer className="bento-foot">
        <span>© {new Date().getFullYear()} Stephen Tao</span>
      </footer>
    </main>
  );
}
