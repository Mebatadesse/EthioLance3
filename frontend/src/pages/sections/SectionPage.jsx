import { t, useLanguage } from "../../services/language";

function SectionPage({ title, description }) {
  const language = useLanguage();
  return (
    <section className="freelancer-section-page">
      <div className="freelancer-panel">
        <div className="freelancer-panel-heading">
          <div className="freelancer-panel-title">
            <h2>{t(title, language)}</h2>
          </div>
        </div>

        <p>{t(description, language)}</p>
      </div>
    </section>
  );
}

export default SectionPage;
