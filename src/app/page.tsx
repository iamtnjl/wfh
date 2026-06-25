import { getCtaUrl } from "@/lib/cta";

export const dynamic = "force-dynamic";

export default async function Home() {
  const ctaUrl = await getCtaUrl();

  return (
    <main className="landing-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">বাংলাদেশ থেকে রিমোট কাজ</p>
          <h1>ঘরে বসে কাজ শুরু করুন, নিজের সময় নিজের মতো সাজান।</h1>
          <p className="lead">
            নতুনদের জন্য সহজ নির্দেশনা, দরকারি রিসোর্স এবং বাস্তবসম্মত
            ওয়ার্ক-ফ্রম-হোম সুযোগ এক জায়গায়।
          </p>
          <p className="contact-note">
            বিস্তারিত দেখতে চাইলে যোগাযোগ করুন Facebook এর মাধ্যমে।
          </p>
          <a className="cta-button" href={ctaUrl}>
            Facebook এ SMS দিন
          </a>
        </div>

        <div className="workspace-visual" aria-hidden="true">
          <div className="window-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="screen-row">
            <div>
              <p>আজকের ফোকাস</p>
              <strong>ক্লায়েন্ট কাজ</strong>
            </div>
            <div>
              <p>সময়</p>
              <strong>৬ ঘন্টা</strong>
            </div>
          </div>
          <div className="progress-line" />
          <div className="desk">
            <div className="laptop" />
            <div className="notebook" />
            <div className="mug" />
          </div>
        </div>
      </section>

      <section className="details-section" aria-labelledby="details-heading">
        <div>
          <p className="eyebrow">কীভাবে কাজ করবেন</p>
          <h2 id="details-heading">ওয়ার্ক ফ্রম হোম কাজের বিস্তারিত</h2>
        </div>
        <ul className="details-list">
          <li>ঘরে বসেই মোবাইল বা কম্পিউটার দিয়ে কাজ শেখা ও শুরু করার সুযোগ।</li>
          <li>নতুনদের জন্য ধাপে ধাপে গাইডলাইন, যাতে শুরুটা সহজ হয়।</li>
          <li>সময় নিজের সুবিধামতো সাজিয়ে পার্ট-টাইম বা ফুল-টাইমভাবে কাজ করা যায়।</li>
          <li>বাংলা ভাষায় সাপোর্ট, তাই বুঝতে ও সিদ্ধান্ত নিতে সুবিধা হবে।</li>
          <li>কাজের নিয়ম, প্রয়োজনীয় স্কিল এবং পরবর্তী ধাপ Facebook এ জানানো হবে।</li>
        </ul>
      </section>

      <section className="quick-points" aria-label="কেন শুরু করবেন">
        <article>
          <h2>সহজ শুরু</h2>
          <p>স্কিল, প্রোফাইল এবং প্রথম কাজের জন্য পরিষ্কার গাইডলাইন।</p>
        </article>
        <article>
          <h2>বাংলা সাপোর্ট</h2>
          <p>নিজের ভাষায় শেখা, বোঝা এবং সিদ্ধান্ত নেওয়ার সুবিধা।</p>
        </article>
        <article>
          <h2>ফ্লেক্সিবল কাজ</h2>
          <p>বাসা, ক্যাফে বা নিজের ডেস্ক থেকেই কাজের সুযোগ খুঁজুন।</p>
        </article>
      </section>
    </main>
  );
}
