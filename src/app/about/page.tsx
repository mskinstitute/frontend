import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Compass,
  Cpu,
  Database,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  HeartHandshake,
  Laptop,
  Layers,
  Lightbulb,
  Linkedin,
  MapPin,
  Monitor,
  Phone,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  Wifi,
} from 'lucide-react';
import allCoursesData from '../../../public/data/all-courses.json';
import tutorialsData from '../../../public/data/tutorials.json';
import socialRegistry from '../../../public/data/social-links.json';
import { INSTITUTE_CONFIG } from '@/config/institute';
import { constructMetadata } from '@/lib/seo';
import { SocialCommunitySection, GoogleRatingTrustBadge } from '@/components/SocialLinks';
import AboutProjectsSection from '@/components/about/AboutProjectsSection';
import {
  CAMPUS_FACILITIES,
  CAREER_TIMELINE,
  CERTIFICATIONS,
  FOUNDER_PROFILE,
  FOUNDER_PROJECTS,
  TEACHING_PILLARS,
  TECHNICAL_SKILLS,
} from '@/data/aboutData';

export const metadata: Metadata = constructMetadata({
  title: 'About MSK Institute & Er. Sumit Kumar | Shikohabad',
  description:
    'Learn about MSK Institute in Shikohabad and its founder Er. Sumit Kumar — practical coding classes, Python, Full-Stack Development, and career-ready IT training.',
  canonical: 'https://www.mskinstitute.in/about',
  image: 'https://www.mskinstitute.in/brand/og-banner.png',
  keywords: [
    'MSK Institute',
    'MSK Institute Shikohabad',
    'Founder of MSK Institute',
    'Er. Sumit Kumar',
    'Computer Institute in Shikohabad',
    'Coding Classes in Shikohabad',
    'Python Training Institute',
    'Full Stack Development Training',
  ],
});

const SKILL_ICON_MAP: Record<string, typeof Code2> = {
  programming: Terminal,
  frontend: LayoutIconFallback(),
  backend: Server,
  databases: Database,
  devops: Cpu,
  specializations: Layers,
};

function LayoutIconFallback() {
  return Monitor;
}

const FACILITY_ICONS = [Monitor, Wifi, Laptop, BookOpen] as const;

const PILLAR_ICONS = [
  Laptop,
  Code2,
  HeartHandshake,
  Globe,
  Terminal,
  ShieldCheck,
] as const;

export default function AboutPage() {
  const publishedCourseCount = Array.isArray(allCoursesData)
    ? allCoursesData.filter((c) => c.status === 'PUBLISH').length
    : 0;
  const tutorialTrackCount = Array.isArray(tutorialsData) ? tutorialsData.length : 0;
  const googleRating = socialRegistry.googleReviews?.rating || '4.9';
  const googleReviewCount = socialRegistry.googleReviews?.reviewCount || '38';

  const overviewStats = [
    {
      value: `${publishedCourseCount}+`,
      label: 'Structured Courses',
      sub: 'Programming, Full-Stack, Data & NIELIT',
    },
    {
      value: `${tutorialTrackCount}+`,
      label: 'Free Tutorial Tracks',
      sub: 'Interactive Code & Reference Guides',
    },
    {
      value: `${googleRating} ★`,
      label: 'Google Verified Rating',
      sub: `Based on ${googleReviewCount} Student Reviews`,
    },
    {
      value: '100%',
      label: 'Practical Lab Focus',
      sub: 'Offline Shikohabad & Live Online',
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': 'https://www.mskinstitute.in/about#webpage',
        url: 'https://www.mskinstitute.in/about',
        name: 'About MSK Institute & Er. Sumit Kumar | Shikohabad',
        description:
          'Overview of MSK Institute, its practical technology education mission, and founder Er. Sumit Kumar.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': 'https://www.mskinstitute.in/#website',
          url: 'https://www.mskinstitute.in',
          name: 'MSK Institute',
        },
        mainEntity: {
          '@id': 'https://www.mskinstitute.in/#organization',
        },
        about: {
          '@id': 'https://www.mskinstitute.in/about#founder',
        },
      },
      {
        '@type': 'EducationalOrganization',
        '@id': 'https://www.mskinstitute.in/#organization',
        name: INSTITUTE_CONFIG.name,
        legalName: INSTITUTE_CONFIG.legalName,
        url: INSTITUTE_CONFIG.websiteUrl,
        logo: INSTITUTE_CONFIG.logoUrl,
        slogan: INSTITUTE_CONFIG.tagline,
        description: INSTITUTE_CONFIG.description,
        telephone: INSTITUTE_CONFIG.contact.rawPhone,
        email: INSTITUTE_CONFIG.email,
        taxID: INSTITUTE_CONFIG.gstin,
        identifier: {
          '@type': 'PropertyValue',
          propertyID: 'MSME Udyam Registration',
          value: INSTITUTE_CONFIG.udyam,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: INSTITUTE_CONFIG.address.streetAddress,
          addressLocality: INSTITUTE_CONFIG.address.addressLocality,
          addressRegion: INSTITUTE_CONFIG.address.addressRegion,
          postalCode: INSTITUTE_CONFIG.address.postalCode,
          addressCountry: INSTITUTE_CONFIG.address.addressCountry,
        },
        founder: {
          '@id': 'https://www.mskinstitute.in/about#founder',
        },
        sameAs: [
          INSTITUTE_CONFIG.urls.youtube,
          INSTITUTE_CONFIG.urls.instagram,
          INSTITUTE_CONFIG.urls.linkedin,
          INSTITUTE_CONFIG.socialLinks.github,
          INSTITUTE_CONFIG.urls.maps,
        ],
      },
      {
        '@type': 'Person',
        '@id': 'https://www.mskinstitute.in/about#founder',
        name: FOUNDER_PROFILE.name,
        jobTitle: FOUNDER_PROFILE.designation,
        description:
          'Founder of MSK Institute. Full-Stack Developer, Software Engineer, and Technology Educator specializing in Python, Django, React, Next.js, and PostgreSQL.',
        image: `https://www.mskinstitute.in${FOUNDER_PROFILE.photoUrl}`,
        url: FOUNDER_PROFILE.links.portfolio,
        email: FOUNDER_PROFILE.links.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Shikohabad',
          addressRegion: 'Uttar Pradesh',
          addressCountry: 'IN',
        },
        worksFor: {
          '@id': 'https://www.mskinstitute.in/#organization',
        },
        sameAs: [
          FOUNDER_PROFILE.links.linkedin,
          FOUNDER_PROFILE.links.github,
          FOUNDER_PROFILE.links.portfolio,
        ],
        knowsAbout: [
          'Python',
          'Django',
          'Django REST Framework',
          'Flask',
          'JavaScript',
          'React.js',
          'Next.js',
          'PostgreSQL',
          'Docker',
          'Full-Stack Web Development',
          'Software Architecture',
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.mskinstitute.in/about#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.mskinstitute.in',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'About Us',
            item: 'https://www.mskinstitute.in/about',
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-20 pb-24">
        {/* 1. Hero Section */}
        <section className="relative bg-linear-to-b from-surface via-white to-white border-b border-border-subtle py-16 md:py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wider uppercase bg-secondary-dark/10 text-secondary-dark">
                <Sparkles className="w-3.5 h-3.5 text-secondary" />
                Practical Skills for Real Careers
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-primary tracking-tight leading-[1.1]">
                Practical Technology Education in{' '}
                <span className="text-secondary-dark">Shikohabad</span> &amp; Live Online
              </h1>

              <p className="text-base sm:text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
                <strong>MSK Institute</strong> is a practical computer education and coding institute in Shikohabad, Uttar Pradesh—founded by{' '}
                <strong>Er. Sumit Kumar</strong>, Full-Stack Developer, Software Engineer, and Technology Educator, to help learners build real-world software skills.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-secondary-btn hover:bg-secondary text-white font-bold rounded-xl shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <span>Explore Courses</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/book-demo"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white hover:bg-surface border border-border-subtle text-primary font-bold rounded-xl shadow-xs transition-colors"
                >
                  <span>Book Free Demo</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Institute Overview */}
        <section
          aria-labelledby="overview-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-wider text-secondary-dark">
                Institute Overview
              </span>
              <h2
                id="overview-heading"
                className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight"
              >
                A Complete Learning Ecosystem Built for Practical Mastery
              </h2>
            </div>
            <GoogleRatingTrustBadge />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {overviewStats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-border-subtle shadow-xs flex flex-col justify-between space-y-2"
              >
                <div className="text-3xl sm:text-4xl font-black text-primary tracking-tight">
                  {stat.value}
                </div>
                <div>
                  <div className="text-sm font-bold text-secondary-dark">{stat.label}</div>
                  <div className="text-xs text-text-muted mt-0.5 leading-relaxed">
                    {stat.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-surface rounded-2xl border border-border-subtle p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-text-muted">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                <CheckCircle2 className="w-4 h-4 text-secondary" />
                Offline Computer Lab (Shikohabad)
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                <CheckCircle2 className="w-4 h-4 text-secondary" />
                Live Online Classes (Hindi &amp; English)
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                <CheckCircle2 className="w-4 h-4 text-secondary" />
                Verifiable Digital Certificates
              </span>
            </div>
            <Link
              href="/verify-certificate"
              className="font-bold text-secondary-dark hover:text-primary inline-flex items-center gap-1 transition-colors"
            >
              <span>Verify a Certificate</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* 3. Our Story */}
        <section
          aria-labelledby="story-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="bg-white rounded-3xl border border-border-subtle p-8 sm:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-wider text-secondary-dark">
                Our Story
              </span>
              <h2
                id="story-heading"
                className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight leading-snug"
              >
                Why MSK Institute Was Founded in Shikohabad
              </h2>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary bg-surface px-4 py-2.5 rounded-xl border border-border-subtle">
                <Lightbulb className="w-4 h-4 text-secondary shrink-0" />
                <span>&ldquo;{FOUNDER_PROFILE.quote}&rdquo;</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 text-text-muted text-sm sm:text-base leading-relaxed">
              <p>
                In many Tier-2 and Tier-3 cities, students pursuing computer courses or technical degrees often spend months memorizing notes from textbooks without writing real software, understanding how APIs and databases work, or practicing on live projects.
              </p>
              <p>
                <strong>Er. Sumit Kumar</strong> founded <strong>MSK Institute</strong> in Shikohabad to solve this exact gap—replacing rote theory with hands-on lab training, structured coding exercises, and direct mentorship from an active software developer.
              </p>
              <p>
                Alongside offline classroom batches in Shikohabad, MSK Institute has grown into a broader digital learning ecosystem featuring{' '}
                <Link href="/tutorials" className="text-secondary-dark font-semibold hover:underline">
                  free programming tutorials
                </Link>
                , browser-based developer tools,{' '}
                <Link href="/blogs" className="text-secondary-dark font-semibold hover:underline">
                  technical career guides
                </Link>
                , and live online cohorts in Hindi and English.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Meet the Founder */}
        <section
          id="founder"
          aria-labelledby="founder-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="bg-surface rounded-3xl border border-border-subtle p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 flex flex-col items-center text-center space-y-5">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-3xl overflow-hidden border-4 border-white shadow-md bg-white">
                <Image
                  src={FOUNDER_PROFILE.photoUrl}
                  alt={FOUNDER_PROFILE.photoAlt}
                  fill
                  sizes="(max-width: 640px) 176px, 208px"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="space-y-1">
                <h2
                  id="founder-heading"
                  className="text-2xl font-black text-primary tracking-tight"
                >
                  {FOUNDER_PROFILE.name}
                </h2>
                <p className="text-xs font-extrabold text-secondary-dark uppercase tracking-wider">
                  {FOUNDER_PROFILE.designation}
                </p>
                <p className="text-xs text-text-muted flex items-center justify-center gap-1 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span>{FOUNDER_PROFILE.location}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <a
                  href={FOUNDER_PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 bg-white hover:bg-[#0A66C2] hover:text-white border border-border-subtle rounded-xl text-xs font-bold text-primary inline-flex items-center gap-1.5 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={FOUNDER_PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 bg-white hover:bg-primary hover:text-white border border-border-subtle rounded-xl text-xs font-bold text-primary inline-flex items-center gap-1.5 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={FOUNDER_PROFILE.links.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 bg-white hover:bg-secondary-btn hover:text-white border border-border-subtle rounded-xl text-xs font-bold text-primary inline-flex items-center gap-1.5 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Portfolio</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-secondary-dark">
                  Meet the Founder
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  {FOUNDER_PROFILE.positioning}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                {FOUNDER_PROFILE.intro}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white p-4 rounded-2xl border border-border-subtle space-y-1">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-secondary-dark">
                    Core Engineering Focus
                  </p>
                  <p className="text-sm font-semibold text-primary">
                    Python, Django, Flask, React.js, Next.js &amp; PostgreSQL
                  </p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-border-subtle space-y-1">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-secondary-dark">
                    Institute &amp; Delivery
                  </p>
                  <p className="text-sm font-semibold text-primary">
                    MSK Institute (Shikohabad Offline Lab &amp; Live Online)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Career Journey */}
        <section
          id="experience"
          aria-labelledby="career-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10"
        >
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-secondary-dark">
              <Briefcase className="w-3.5 h-3.5" />
              Career Journey
            </span>
            <h2
              id="career-heading"
              className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight"
            >
              Experience Across Education &amp; Software Engineering
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              A timeline spanning classroom instruction, freelance full-stack product delivery, and building technology ventures.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-border-subtle space-y-8">
            {CAREER_TIMELINE.map((item) => (
              <article
                key={item.id}
                className="relative bg-white rounded-2xl border border-border-subtle p-6 sm:p-7 shadow-xs hover:border-primary/20 transition-colors"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[33px] sm:-left-[41px] top-7 w-4 h-4 rounded-full border-4 border-white shadow-xs ${
                    item.isCurrent ? 'bg-secondary' : 'bg-primary'
                  }`}
                />

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-4 border-b border-border-subtle/70">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-extrabold text-primary">{item.role}</h3>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          item.employmentType === 'Freelance'
                            ? 'bg-surface text-text-muted border border-border-subtle'
                            : 'bg-secondary-dark/10 text-secondary-dark'
                        }`}
                      >
                        {item.employmentType}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-primary-light mt-0.5">
                      {item.organization}
                    </p>
                  </div>

                  <div className="text-xs text-text-muted sm:text-right space-y-0.5 shrink-0">
                    <p className="font-bold text-primary">{item.period}</p>
                    <p>{item.location}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2">
                  {item.responsibilities.map((resp, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-text-muted leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                {item.stack && item.stack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-border-subtle/60">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-surface border border-border-subtle text-[11px] font-bold text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* 6. Technical Expertise */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10"
        >
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-secondary-dark">
              <Cpu className="w-3.5 h-3.5" />
              Technical Expertise
            </span>
            <h2
              id="skills-heading"
              className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight"
            >
              Production Technologies Taught &amp; Practiced
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              A focused full-stack toolkit spanning backend engineering, modern web interfaces, relational databases, and Linux/Docker deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNICAL_SKILLS.map((category) => {
              const Icon = SKILL_ICON_MAP[category.id] || Code2;
              return (
                <div
                  key={category.id}
                  className="bg-white rounded-2xl border border-border-subtle p-6 shadow-xs space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-surface border border-border-subtle flex items-center justify-center text-secondary shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-primary">
                        {category.title}
                      </h3>
                      <p className="text-xs text-text-muted mt-0.5">{category.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-xl bg-surface border border-border-subtle text-xs font-bold text-primary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 7. Featured Projects */}
        <AboutProjectsSection projects={FOUNDER_PROJECTS} />

        {/* 8. Education & Certifications */}
        <section
          id="certifications"
          aria-labelledby="certifications-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
        >
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-secondary-dark">
              <Award className="w-3.5 h-3.5" />
              Credentials &amp; Certifications
            </span>
            <h2
              id="certifications-heading"
              className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight"
            >
              Verified Technical Certifications
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Industry-recognized certifications in software development, Python machine learning, Docker containerization, Linux administration, and data productivity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="bg-white rounded-2xl border border-border-subtle p-6 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary-dark/10 flex items-center justify-center text-secondary-dark shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-surface border border-border-subtle text-[11px] font-bold text-text-muted">
                    {cert.category}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-extrabold text-primary leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-secondary-dark">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9. Teaching Philosophy */}
        <section
          aria-labelledby="philosophy-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10"
        >
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-secondary-dark">
              Teaching Philosophy
            </span>
            <h2
              id="philosophy-heading"
              className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight"
            >
              How Students Learn at MSK Institute
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Whether you are starting from zero computer knowledge or building full-stack applications, our training methodology prioritizes clarity, practice, and confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEACHING_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="bg-white p-6 rounded-2xl border border-border-subtle shadow-xs space-y-3 hover:border-secondary/40 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary-dark">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-primary">{pillar.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 10. Vision & Mission */}
        <section
          aria-labelledby="vision-mission-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <h2 id="vision-mission-heading" className="sr-only">
            Vision and Mission
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-primary text-white rounded-3xl p-8 sm:p-10 space-y-4 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-secondary-light">
                <Compass className="w-6 h-6" />
              </div>
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-secondary-light">
                Our Vision
              </span>
              <p className="text-lg sm:text-xl font-bold leading-relaxed text-white">
                Make practical, quality technology education accessible to learners in Tier-2 and Tier-3 cities and beyond.
              </p>
            </div>

            <div className="bg-surface rounded-3xl border border-border-subtle p-8 sm:p-10 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-secondary-dark/10 flex items-center justify-center text-secondary-dark">
                <Target className="w-6 h-6" />
              </div>
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-secondary-dark">
                Our Mission
              </span>
              <p className="text-lg sm:text-xl font-bold leading-relaxed text-primary">
                Help learners develop real technical skills through structured education, hands-on projects, mentorship, and accessible learning resources.
              </p>
            </div>
          </div>
        </section>

        {/* 11. Campus & Infrastructure */}
        <section
          aria-labelledby="campus-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="bg-white rounded-3xl border border-border-subtle p-8 sm:p-12 shadow-xs space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-border-subtle pb-6">
              <div className="space-y-2 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-secondary-dark">
                  <Building2 className="w-3.5 h-3.5" />
                  Campus &amp; Infrastructure
                </span>
                <h2
                  id="campus-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight"
                >
                  Practical Computer Lab in Shikohabad
                </h2>
                <p className="text-sm text-text-muted leading-relaxed">
                  Visit our offline training center in Adarsh Nagar, Shikohabad—built for focused coding practice, live demonstrations, and guided lab sessions.
                </p>
              </div>

              <a
                href={INSTITUTE_CONFIG.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-white border border-border-subtle text-xs font-bold text-primary transition-colors self-start lg:self-auto shrink-0"
              >
                <MapPin className="w-4 h-4 text-secondary" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CAMPUS_FACILITIES.map((facility, idx) => {
                const Icon = FACILITY_ICONS[idx % FACILITY_ICONS.length];
                return (
                  <div
                    key={facility.title}
                    className="bg-surface rounded-2xl border border-border-subtle p-5 space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white border border-border-subtle flex items-center justify-center text-secondary-dark">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-extrabold text-primary">{facility.title}</h3>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {facility.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="bg-surface rounded-2xl border border-border-subtle p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-text-muted">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-primary">Campus Address</p>
                  <p className="mt-0.5">{INSTITUTE_CONFIG.address.displayAddress}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-primary">Lab &amp; Office Hours</p>
                  <p className="mt-0.5">{INSTITUTE_CONFIG.hours.display}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-primary">Admissions Helpline</p>
                  <p className="mt-0.5">{INSTITUTE_CONFIG.contact.formattedPhone}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-primary">Official Registrations</p>
                  <p className="mt-0.5">GSTIN: <span className="font-mono font-bold text-primary">{INSTITUTE_CONFIG.gstin}</span></p>
                  <p className="mt-0.5">Udyam: <span className="font-mono font-bold text-primary">{INSTITUTE_CONFIG.udyam}</span></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 12. Connect With Us */}
        <section
          aria-labelledby="connect-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
        >
          <SocialCommunitySection
            title="Connect With MSK Institute & Er. Sumit Kumar"
            subtitle="Follow our official channels for coding lessons, campus updates, student project highlights, and direct admissions counseling."
          />

          <div className="bg-white rounded-2xl border border-border-subtle p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 id="connect-heading" className="text-sm sm:text-base font-extrabold text-primary">
                Founder Direct Profiles
              </h3>
              <p className="text-xs sm:text-sm text-text-muted">
                Connect with Er. Sumit Kumar on LinkedIn, GitHub, or his personal developer portfolio, or reach our admissions team directly.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={FOUNDER_PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-surface hover:bg-[#0A66C2] hover:text-white border border-border-subtle text-xs font-bold text-primary inline-flex items-center gap-1.5 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>Founder LinkedIn</span>
              </a>
              <a
                href={FOUNDER_PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-surface hover:bg-primary hover:text-white border border-border-subtle text-xs font-bold text-primary inline-flex items-center gap-1.5 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Founder GitHub</span>
              </a>
              <a
                href={FOUNDER_PROFILE.links.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-surface hover:bg-secondary-btn hover:text-white border border-border-subtle text-xs font-bold text-primary inline-flex items-center gap-1.5 transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Personal Portfolio</span>
              </a>
              <Link
                href="/contact"
                className="px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-light text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Contact Page</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* 13. Final CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-white rounded-3xl p-8 sm:p-14 text-center space-y-6 shadow-md">
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight max-w-3xl mx-auto leading-tight">
              Start Your Technology Learning Journey With MSK Institute.
            </h2>
            <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Join offline computer lab batches in Shikohabad or live online classes in Hindi &amp; English—and experience our teaching style in a free demo class first.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-secondary-btn hover:bg-secondary text-white font-bold rounded-xl shadow-sm transition-colors"
              >
                <span>Explore Courses</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/book-demo"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-primary hover:bg-surface font-bold rounded-xl shadow-sm transition-colors"
              >
                <span>Book Free Demo</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
