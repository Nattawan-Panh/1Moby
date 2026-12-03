import LoginFeatureItem from "./LoginFeatureItem";

type TextFunction = (value: { th: string; en: string }) => string;

type LoginHeroProps = {
  text: TextFunction;
};

const features = [
  {
    icon: "✓",
    title: {
      th: "ประเมินสมรรถนะ",
      en: "Assess Competency",
    },
    description: {
      th: "ประเมิน Core, Managerial และ Functional Competency",
      en: "Evaluate core, managerial, and functional competency.",
    },
  },
  {
    icon: "↗",
    title: {
      th: "วางแผนพัฒนา",
      en: "Plan Development",
    },
    description: {
      th: "วิเคราะห์ Gap และสร้างแผนพัฒนารายบุคคล",
      en: "Analyze gaps and generate individual development plans.",
    },
  },
  {
    icon: "★",
    title: {
      th: "เรียนรู้และเติบโต",
      en: "Grow Together",
    },
    description: {
      th: "เรียนผ่าน LMS ทำภารกิจ สะสมคะแนน และรับรางวัล",
      en: "Learn through LMS, complete missions, earn points, and redeem rewards.",
    },
  },
];

export default function LoginHero({ text }: LoginHeroProps) {
  return (
    <section className="login-hero">
      <div className="login-hero-bg login-hero-bg-one" />
      <div className="login-hero-bg login-hero-bg-two" />
      <div className="login-hero-bg login-hero-bg-three" />

      <div className="login-hero-content">
        <div className="login-brand">
          <img src="/images/logo-1moby-white.png" alt="1Moby" />
        </div>

        <div className="login-hero-text">
          <p className="login-eyebrow">
            {text({
              th: "1Moby Learning & Competency Platform",
              en: "1Moby Learning & Competency Platform",
            })}
          </p>

          <h1>
            {text({
              th: "Welcome to 1Moby",
              en: "Welcome to 1Moby",
            })}
          </h1>

          <h2>
            {text({
              th: "Competency Assessment & LMS Engagement System",
              en: "Competency Assessment & LMS Engagement System",
            })}
          </h2>

          <p className="login-hero-description">
            {text({
              th: "ระบบสำหรับประเมินสมรรถนะ วิเคราะห์ช่องว่าง วางแผนพัฒนารายบุคคล เรียนรู้ผ่าน LMS และสร้างการมีส่วนร่วมของพนักงานในองค์กร",
              en: "A platform for competency assessment, gap analysis, individual development planning, LMS learning, and employee engagement.",
            })}
          </p>
        </div>

        <div className="login-feature-list">
          {features.map((feature) => (
            <LoginFeatureItem
              key={feature.title.en}
              icon={feature.icon}
              title={text(feature.title)}
              description={text(feature.description)}
            />
          ))}
        </div>
      </div>

      <p className="login-copyright">
        © 2026 1Moby.
      </p>
    </section>
  );
}