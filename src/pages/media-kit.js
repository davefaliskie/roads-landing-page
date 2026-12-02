import fs from 'fs';
import path from 'path';
import { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import GetAppLink from '@/components/home/GetAppLink';
import landing from '@/styles/Landing.module.scss';
import styles from '@/styles/MediaKit.module.scss';
import { renderSchemaScript } from '@/utils/schema';

const CONTACT_EMAIL = 'dave@roadsaudio.com';
const SCREENSHOT_DIR = '/media-kit/framed';
// Built by scripts/build-media-kit-zip.sh.
const ZIP_FILE = '/media-kit/roads-audio-media-kit.zip';
// Shown in the contact section when the file exists.
const FOUNDER_PHOTO = '/media-kit/dave-faliskie-headshot.jpeg';

const facts = [
  { term: 'App name', value: 'Roads Audio' },
  { term: 'Tagline', value: 'Collaborative Voice Memos' },
  { term: 'Category', value: 'Social Networking' },
  { term: 'Made by', value: 'Dave Faliskie, 1ManStartup LLC' },
  { term: 'Platforms', value: 'iPhone and Android' },
  { term: 'First released', value: 'Fall 2023' },
  { term: 'Price', value: 'Free, with an optional paid tier called Roads Audio Plus' },
  {
    term: 'Plus adds',
    value: 'Transcripts, playback speed, Auto Play, downloads and audio uploads',
  },
  { term: 'Privacy', value: 'Private groups that only invited members can hear' },
  { term: 'Accessibility', value: 'Works with VoiceOver on iPhone and TalkBack on Android' },
  { term: 'Built with', value: 'Flutter and Django' },
];

const blurbs = [
  {
    title: 'One line',
    body: 'Collaborative voice memos for friends and family.',
  },
  {
    title: 'Short description',
    body: 'Roads Audio is a free app for friends and family who want to stay close through voice conversations in private groups. One person records a message, and everyone else listens on their own time. Anyone can reply by voice at any point while listening, and each reply becomes a "road" that later listeners can choose to follow, so the conversation keeps its context. Roads is available on iPhone and Android and works with VoiceOver and TalkBack.',
  },
];

// Pin colors match the friends' avatar rings in the app.
const milestones = [
  {
    date: 'Fall 2023',
    title: 'Roads launches on the App Store and Google Play',
    body: 'Recordings, private channels and voice replies pinned to a moment.',
    pin: '#f772a8',
  },
  {
    date: 'Fall 2024',
    title: 'Roads Audio Plus',
    body: 'An optional paid tier arrives with downloads, followed by playback speed.',
    pin: '#0984e3',
  },
  {
    date: 'Summer 2025',
    title: 'A screen reader overhaul',
    body: 'VoiceOver and TalkBack support is reworked with feedback from blind users.',
    pin: '#8e63db',
  },
  {
    date: 'Winter 2025',
    title: 'Transcripts',
    body: 'Read along with a recording, or skim one when you can\u2019t listen.',
    pin: '#25b5e8',
  },
  { date: 'Spring 2026', title: 'Dark mode', pin: '#f4511e' },
  {
    date: 'Fall 2026',
    title: 'Auto Play',
    body: 'A whole conversation plays back to back, at speeds from 0.5x to 3x.',
    pin: '#f772a8',
  },
];

const covers = [
  {
    file: '/media-kit/covers/RoadsAudio-VoiceMemosConversations.jpg',
    title: 'Voice memos that turn into conversations',
    alt: "Cover image reading 'Voice memos that turn into conversations', beside the Roads app showing a conversation in the Day Ones channel.",
  },
  {
    file: '/media-kit/covers/RoadsAudio-ReplyToTheExactMoment.jpg',
    title: 'Reply to the exact moment',
    alt: "Cover image reading 'Reply to the exact moment', beside the Roads player asking 'Play This Road?' for a friend's reply.",
  },
  {
    file: '/media-kit/covers/RoadsAudio-EveryFriendshipInOnePlace.jpg',
    title: 'Every friendship in one place',
    alt: "Cover image reading 'Every friendship in one place', beside the Roads home screen with five channels and new conversations.",
  },
];

const logos = [
  {
    file: '/media-kit/logos/roads-audio-app-icon-1024.png',
    title: 'App icon',
    body: '1024 px PNG',
    icon: true,
  },
  {
    file: '/media-kit/logos/roads-audio-icon-round-900.png',
    title: 'Round icon',
    body: '900 px PNG',
  },
  {
    file: '/media-kit/logos/roads-wordmark-black.png',
    title: 'Wordmark, black',
    body: 'For light backgrounds',
  },
  {
    file: '/media-kit/logos/roads-wordmark-white.png',
    title: 'Wordmark, white',
    body: 'For dark backgrounds',
    dark: true,
  },
];

const coverage = [
  {
    date: 'July 17, 2026',
    title: 'What Blind Users Taught Me About Building Better Flutter Apps',
    href: 'https://www.youtube.com/watch?v=MVNgPo-QhGE',
    source: 'Fluttercon USA 2026, conference talk by Dave',
  },
  {
    date: 'April 23, 2026',
    title: 'Roads Audio App Offers Cross-Platform Voice Messaging App with Accessibility in Focus',
    href: 'https://doubletaponair.com/roads-audio-app-offers-cross-platform-voice-messaging-app-with-accessibility-in-focus/',
    source: 'Double Tap, interview',
  },
  {
    date: 'April 2026',
    title: 'Episode 279, Meet the Dev of Roads Audio',
    href: 'https://podcasts.apple.com/us/podcast/blind-android-users-podcast/id1545781495?i=1000760871317',
    source: 'Blind Android Users Podcast',
  },
  {
    date: 'November 1, 2024',
    title: 'Roads Audio: A New Way to Stay Connected Through Private, Podcast-Style Conversations',
    href: 'https://podnews.net/press-release/roads-audio',
    source: 'Podnews, press release',
  },
  {
    date: 'July 17, 2024',
    title: 'Roads Audio on Product Hunt',
    href: 'https://www.producthunt.com/products/roads-audio',
    source: 'Product Hunt launch, ranked #16 for the day',
  },
  {
    date: 'June 23, 2024',
    title: "5 Practical Startups That'll Benefit Your Whole Life",
    href: 'https://mypalsammy.substack.com/p/5-practical-startups-thatll-benefit',
    source: 'My Pal Sammy, Collision Conference 2024 recap',
  },
];

// Tells search engines and AI assistants what the page is about.
const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Roads Audio',
  description: blurbs[1].body,
  url: 'https://roadsaudio.com',
  image: 'https://roadsaudio.com/media-kit/logos/roads-audio-app-icon-1024.png',
  operatingSystem: 'iOS, Android',
  applicationCategory: 'SocialNetworkingApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  installUrl: [
    'https://apps.apple.com/us/app/roads-audio-chat-with-friends/id6443961864',
    'https://play.google.com/store/apps/details?id=com.onemanstartup.roads',
  ],
  author: { '@type': 'Person', name: 'Dave Faliskie', url: 'https://roadsaudio.com/media-kit' },
};

const jumpLinks = [
  { href: '#story', label: 'The story' },
  { href: '#covers', label: 'Cover images' },
  { href: '#screenshots', label: 'Screenshots' },
  { href: '#logo', label: 'Logo' },
  { href: '#contact', label: 'Contact' },
];

// Captions for the current screenshot set, keyed by the filename's leading number.
// A file without an entry falls back to a caption made from its name.
const screenshotTitles = {
  '01': 'Home',
  '02': 'Player',
  '03': 'A reply at the moment',
  '04': 'Auto Play',
  '05': 'Channel',
  '06': 'Player, paused',
};

// "07_new_screen_dark.png" -> "New screen"
function screenshotLabel(file) {
  const number = file.match(/^\d+/)?.[0];
  if (screenshotTitles[number]) return screenshotTitles[number];

  const words = file
    .replace(/\.[a-z]+$/i, '')
    .replace(/^\d+[\s_-]*/, '')
    .replace(/[\s_-]*(light|dark)[\s_-]*/gi, ' ')
    .replace(/[_-]+/g, ' ')
    .trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : 'Screenshot';
}

// The framed screenshots are whatever image files sit in public/media-kit/framed
// (made from raw simulator screenshots by scripts/frame-screenshots.py).
export async function getStaticProps() {
  const dir = path.join(process.cwd(), 'public', SCREENSHOT_DIR);
  const files = fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter((file) => /\.(png|jpe?g|webp)$/i.test(file))
        .sort()
    : [];
  const toShot = (file) => ({ file: `${SCREENSHOT_DIR}/${file}`, label: screenshotLabel(file) });

  const zip = path.join(process.cwd(), 'public', ZIP_FILE);
  const zipSize = fs.existsSync(zip) ? `${Math.round(fs.statSync(zip).size / 1e6)} MB` : null;

  const hasFounderPhoto = fs.existsSync(path.join(process.cwd(), 'public', FOUNDER_PHOTO));

  return {
    props: {
      zipSize,
      hasFounderPhoto,
      lightShots: files.filter((file) => !/dark/i.test(file)).map(toShot),
      darkShots: files.filter((file) => /dark/i.test(file)).map(toShot),
    },
  };
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard access can be refused; the text is still selectable on the page.
    }
  };

  return (
    <button type="button" className={styles.copy} onClick={copy} aria-live="polite">
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

// Every link reads "Download", so `name` says which file for screen readers.
function Download({ file, name }) {
  return (
    <a href={file} download className={styles.download} aria-label={`Download ${name}`}>
      Download
    </a>
  );
}

function ScreenshotSet({ title, shots, theme }) {
  if (shots.length === 0) return null;

  return (
    <>
      <h3 className={styles.shots_title}>{title}</h3>
      <ul className={styles.shots}>
        {shots.map((shot) => (
          <li key={shot.file}>
            {/* frame-screenshots.py writes every file at 1500 by 3000. */}
            <Image
              src={shot.file}
              alt={`Roads Audio screenshot, ${theme} mode: ${shot.label}`}
              width={1500}
              height={3000}
              sizes="(min-width: 992px) 170px, (min-width: 576px) 30vw, 45vw"
            />
            <div className={styles.caption}>
              <strong>{shot.label}</strong>
              <Download file={shot.file} name={`${shot.label}, ${theme} mode screenshot`} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function MediaKit({ lightShots, darkShots, zipSize, hasFounderPhoto }) {
  return (
    <div id="main-content" className={landing.page}>
      <Head>
        <script {...renderSchemaScript(appSchema)} />
      </Head>
      <header className={`${landing.hero} ${styles.hero}`}>
        <nav className={landing.top_bar} aria-label="Main navigation">
          <Link href="/" className={landing.brand} aria-label="Roads Audio home">
            <Image src="/images/RoadsLogoRound.png" alt="" height={36} width={36} />
            <Image src="/images/RoadsTextBlack.png" alt="Roads Audio" height={32} width={80} />
          </Link>
          <GetAppLink className={landing.top_cta} eventName="MediaKitGetAppClick">
            Get the app
          </GetAppLink>
        </nav>

        <div className={`${landing.hero_inner} ${styles.hero_inner}`}>
          <p className={styles.eyebrow}>Media kit</p>
          <h1 className={`${landing.hero_title} ${styles.hero_title}`}>
            Everything you need to write about <span className={landing.accent}>Roads</span>
          </h1>
          <p className={styles.hero_subtitle}>
            Roads Audio turns voice memos into conversations between friends and family. This page
            has the story behind it, a fact sheet, and images you can use.
          </p>
          {zipSize && (
            <a href={ZIP_FILE} download className={styles.zip}>
              Download all assets <span>.zip, {zipSize}</span>
            </a>
          )}
          <ul className={styles.jump}>
            {jumpLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section className={`${landing.section} ${landing.tinted}`}>
        <div className={landing.section_inner}>
          <h2 className={landing.section_title}>
            The <span className={landing.accent}>facts</span>
          </h2>
          <p className={landing.section_lead}>
            One person records a voice message, and friends listen when they have time. A reply can
            be added at any point while listening, which creates a &quot;road&quot; in the
            conversation that later listeners can choose to follow.
          </p>

          <dl className={styles.facts}>
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={landing.section}>
        <div className={landing.section_inner}>
          <h2 className={landing.section_title}>
            Roads in a <span className={landing.accent}>sentence</span>
          </h2>
          <p className={landing.section_lead}>Copy either description as it is.</p>

          <div className={styles.blurbs}>
            {blurbs.map((blurb) => (
              <article key={blurb.title} className={styles.blurb}>
                <header>
                  <h3>{blurb.title}</h3>
                  <CopyButton text={blurb.body} />
                </header>
                <p>{blurb.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="story" className={`${landing.section} ${landing.tinted}`}>
        <div className={landing.section_inner}>
          <h2 className={landing.section_title}>
            The story, in Dave&apos;s <span className={landing.accent}>words</span>
          </h2>
          <p className={landing.section_lead}>
            Dave Faliskie designs, builds and supports Roads, and still uses it with the friends it
            was made for.
          </p>

          <div className={styles.story}>
            <div>
              <p>Roads started with a podcast that never published an episode.</p>
              <p>
                After college my friends and I ended up spread across time zones, and I was
                traveling a lot. We decided to start a podcast as a way to stay in touch, so each of
                us recorded 10 to 15 minute stories and dropped them into a shared Google Drive
                folder, with a plan to stitch them into podcast episodes later.
              </p>
              <p>
                We never released one, because it turned out none of us wanted a public podcast. The
                "podcast" had simply given us a reason to keep talking, and to tell each other
                longer stories than we could in a text chat.
              </p>
              <p>
                Google Drive was a poor home for that. We recorded in one app and uploaded in
                another, and nobody got a notification when something new arrived. Replying to a
                specific point meant starting your own recording with &quot;in response to what Dave
                said two recordings ago.&quot;
              </p>
              <p>
                So I built Roads Audio. You record when you have something to say, and your friends
                listen when they have time. If you want to respond while you&apos;re listening, you
                create a road, and your reply branches off the recording so the conversation keeps
                its context. I still use it regularly with the same group of friends.
              </p>
            </div>

            <ol className={styles.road} aria-label="Timeline">
              {milestones.map((milestone) => (
                <li key={milestone.date} style={{ '--pin': milestone.pin }}>
                  <time>{milestone.date}</time>
                  <strong>{milestone.title}</strong>
                  {milestone.body && <span>{milestone.body}</span>}
                </li>
              ))}
            </ol>
          </div>

          <div className={`${landing.access} ${styles.access}`}>
            <div>
              <h2>
                The users who <span className={landing.accent}>shaped</span> it
              </h2>
              <p>
                Early on, blind and visually impaired people started finding Roads. An app made
                entirely of voice suits people who would rather not type or read a screen, and they
                began using it to talk with each other and with sighted friends and family.
              </p>
              <p>
                They also told me exactly where VoiceOver and TalkBack got stuck. That feedback has
                guided a large share of the work since, including Auto Play, which lets you hear a
                whole conversation hands-free.
              </p>
              <Link href="/blogs/audio-app-for-blind-users" className={landing.text_link}>
                How Roads works for blind users
              </Link>
            </div>
            <ul>
              <li>Works with VoiceOver on iPhone and TalkBack on Android</li>
              <li>The subject of Dave&apos;s talk at Fluttercon USA 2026</li>
              <li>Updated with direct feedback from blind and visually impaired users</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="covers" className={`${landing.section} ${landing.dark}`}>
        <div className={landing.section_inner}>
          <h2 className={landing.section_title}>
            Cover <span className={landing.accent}>images</span>
          </h2>
          <p className={landing.section_lead}>
            Three options for a header or social card, each a 1200 by 600 JPG.
          </p>

          <ul className={styles.covers}>
            {covers.map((cover) => (
              <li key={cover.file}>
                <Image
                  src={cover.file}
                  alt={cover.alt}
                  width={1200}
                  height={600}
                  sizes="(min-width: 768px) 360px, 100vw"
                />
                <div className={styles.caption}>
                  <strong>{cover.title}</strong>
                  <Download file={cover.file} name={`cover image: ${cover.title}`} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="screenshots" className={landing.section}>
        <div className={landing.section_inner}>
          <h2 className={landing.section_title}>
            <span className={landing.accent}>Screenshots</span>
          </h2>
          <p className={landing.section_lead}>
            Each screen comes in light and dark, as a 1500 by 3000 PNG in a device frame with a
            transparent background. The people and conversations shown are staged demo content.
          </p>

          <ScreenshotSet title="Light mode" shots={lightShots} theme="light" />
          <ScreenshotSet title="Dark mode" shots={darkShots} theme="dark" />
        </div>
      </section>

      <section id="logo" className={`${landing.section} ${landing.tinted}`}>
        <div className={landing.section_inner}>
          <h2 className={landing.section_title}>
            <span className={landing.accent}>Logo</span>
          </h2>
          <p className={landing.section_lead}>
            Please keep the logo&apos;s colors and proportions as they are, and write the name as
            &quot;Roads Audio&quot; on first mention.
          </p>

          <ul className={styles.logos}>
            {logos.map((logo) => (
              <li key={logo.file}>
                <div className={`${styles.logo_tile} ${logo.dark ? styles.logo_tile_dark : ''}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logo.file}
                    alt={`Roads Audio ${logo.title.toLowerCase()}`}
                    className={logo.icon ? styles.logo_icon : undefined}
                    loading="lazy"
                  />
                </div>
                <div className={styles.caption}>
                  <strong>{logo.title}</strong>
                  <span>{logo.body}</span>
                  <Download file={logo.file} name={logo.title.toLowerCase()} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={landing.section}>
        <div className={landing.section_inner}>
          <h2 className={landing.section_title}>
            Coverage and <span className={landing.accent}>launches</span>
          </h2>
          <p className={landing.section_lead}>
            Where Roads has been written about, and where Dave has talked about building it.
          </p>

          <ul className={styles.press}>
            {coverage.map((item) => (
              <li key={item.href}>
                <time>{item.date}</time>
                <div>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.title}
                  </a>
                  <span>{item.source}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className={`${landing.section} ${landing.section_tight}`}>
        <div className={`${landing.section_inner} ${landing.cta} ${landing.dark}`}>
          {hasFounderPhoto && (
            <Image
              src={FOUNDER_PHOTO}
              alt="Dave Faliskie, who makes Roads Audio"
              width={240}
              height={240}
              className={styles.founder}
            />
          )}
          <h2>
            Talk to <span className={landing.accent}>Dave</span>
          </h2>
          <p>
            For questions, interviews, promo codes or anything missing from this page, email Dave
            directly.
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>
            {CONTACT_EMAIL}
          </a>
        </div>
      </section>
    </div>
  );
}
