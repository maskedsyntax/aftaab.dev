import type { Metadata } from "next";
import Link from "next/link";
import { ContactList } from "@/components/contact-list";
import { DotPortrait } from "@/components/dot-portrait";
import { PostList } from "@/components/post-list";
import { ProjectList } from "@/components/project-list";
import { Support } from "@/components/support";
import { getAllBlogs } from "@/lib/getBlogs";
import { apps, openSource } from "@/lib/projects";
import { siteUrl, socials } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: siteUrl },
};

const profiles = [
  { label: "GitHub", href: socials.github },
  { label: "LinkedIn", href: socials.linkedin },
  { label: "X", href: socials.x },
];

function External({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-link"
    >
      {children}
    </a>
  );
}

export default function Home() {
  const posts = getAllBlogs();

  return (
    <main className="mx-auto max-w-[1120px] px-6 pt-6 lg:pt-14">
      <div className="columns-3-aligned">
        <DotPortrait className="w-52 lg:w-full" />
        <section
          aria-label="About"
          className="intro mt-6 lg:col-span-2 lg:mt-0"
        >
          <h1 className="text-[2.5rem] font-medium leading-[1.05] tracking-[-0.035em] sm:text-[3.25rem]">
            Aftaab Siddiqui
          </h1>
          <div className="mt-6 max-w-[38rem] space-y-4 text-pretty text-lg leading-relaxed text-soft">
            <p className="text-ink">
              I’m an independent developer and product designer in India. I make
              apps for iPhone, Mac, Apple Watch and Android, and{" "}
              <span className="whitespace-nowrap">open-source</span> tools for
              developers.
            </p>
            <p>
              Before this I spent two years as a systems engineer at Tata
              Consultancy Services. My apps come out under{" "}
              <External href="https://www.launchdoor.studio">
                Launchdoor
              </External>{" "}
              and{" "}
              <External href="https://www.gentlelooplabs.com">
                Gentleloop Labs
              </External>
              , and my machine learning tools under{" "}
              <External href="https://www.cachevector.org">
                CacheVector
              </External>
              .
            </p>
          </div>
          <ul className="intro-links mt-7 flex lg:mt-auto gap-x-6 text-[17px] text-soft">
            <li>
              <a href={`mailto:${socials.email}`} className="nav-link">
                Email
              </a>
            </li>
            {profiles.map((p) => (
              <li key={p.label}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link"
                >
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section id="apps" className="section">
        <h2 className="section-title">Apps</h2>
        <ProjectList projects={apps} />
      </section>

      <section id="open-source" className="section">
        <h2 className="section-title">Open source</h2>
        <ProjectList projects={openSource} />
        <p className="mt-4 text-[15px]">
          <External href={socials.github}>More on GitHub</External>
        </p>
      </section>

      <section id="writing" className="section">
        <h2 className="section-title">Writing</h2>
        <PostList posts={posts.slice(0, 6)} />
        <p className="mt-4 text-[15px]">
          <Link href="/blog" className="text-link">
            All {posts.length} posts
          </Link>
        </p>
      </section>

      <section id="contact" className="section">
        <h2 className="section-title">Contact</h2>
        <p className="mt-3 text-soft">
          I take on client work for iOS, Mac and Flutter apps. Email is the
          quickest way to reach me.
        </p>
        <ContactList />
      </section>

      <section id="support" className="section">
        <h2 className="section-title">Support</h2>
        <div className="mt-3">
          <Support>
            The open-source projects are free to use. If one of them helps you,
            you can buy me a coffee.
          </Support>
        </div>
      </section>
    </main>
  );
}
