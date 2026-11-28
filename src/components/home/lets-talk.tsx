import { ArrowUpRight } from "lucide-react";

import { InquiryForm } from "@/components/forms/inquiry-form";
import { siteConfig } from "@/config/site";
import { conversationSteps } from "@/data/company";

export function ContactDetails() {
  return (
    <dl className="grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-2">
      <div>
        <dt className="eyebrow text-white/55">Business email</dt>
        <dd className="mt-2">
          <a href={`mailto:${siteConfig.email}`} className="link-underline text-lg">
            {siteConfig.email}
          </a>
        </dd>
      </div>
      <div>
        <dt className="eyebrow text-white/55">Follow</dt>
        <dd className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
          {siteConfig.socials.map((social) => (
            <a key={social.platform} href={social.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 text-lg">
              {social.platform}
              <ArrowUpRight aria-hidden className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </dd>
      </div>
    </dl>
  );
}

export function ConversationSteps() {
  return (
    <ol className="space-y-px">
      {conversationSteps.map((step, i) => (
        <li key={step.title} className="reveal flex gap-5 border-t border-white/15 py-6">
          <span aria-hidden className="font-serif text-2xl text-sage">
            0{i + 1}
          </span>
          <div>
            <h3 className="text-xl text-white">{step.title}</h3>
            <p className="mt-2 text-white/65">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function LetsTalk() {
  return (
    <section aria-labelledby="talk-title" className="on-dark section-y relative isolate overflow-hidden bg-night text-white">
      <div aria-hidden className="absolute top-1/4 -left-60 -z-10 size-[40rem] rounded-full bg-forest/35 blur-[130px]" />
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 id="talk-title" className="reveal text-display">
            Let&rsquo;s Talk.
          </h2>
          <p className="mt-6 max-w-lg text-lede text-white/75">
            Have a challenge to solve, an idea to explore, or a product to build? Let&rsquo;s start a conversation.
          </p>
          <div className="mt-10">
            <ConversationSteps />
          </div>
          <div className="mt-4">
            <ContactDetails />
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-xl bg-paper p-6 text-ink sm:p-9 lg:p-11 [&_:focus-visible]:outline-forest">
            <h3 className="text-title">Tell us about your project</h3>
            <div className="mt-7">
              <InquiryForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
