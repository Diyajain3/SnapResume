import { ArrowUpRight } from "lucide-react";

const questions = [
  { question: "Is SnapResume really free?", answer: "Yes. You can create, edit, and export a resume without a subscription. Optional AI writing tools are available when you want a little extra help." },
  { question: "Will my resume work with applicant tracking systems?", answer: "Our templates use readable typography, a clear hierarchy, and familiar sections so applicant tracking systems can parse your experience." },
  { question: "Can I tailor a resume for different roles?", answer: "Absolutely. Keep multiple versions for different opportunities, then update the summary, skills, and experience to match each role." },
  { question: "Can I edit my resume after saving it?", answer: "Yes. Your saved resumes remain available in your dashboard so you can return to them whenever your experience changes." },
];

export default function FAQSection() {
  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="faq-intro">
        <span className="eyebrow">A FEW GOOD ANSWERS</span>
        <h2 id="faq-heading">Before you<br />get started.</h2>
        <a className="text-link" href="mailto:hello@snapresume.app">Still curious? Get in touch <ArrowUpRight size={16} /></a>
      </div>
      <div className="faq-list">
        {questions.map((item) => (
          <details className="faq-item" key={item.question}>
            <summary>{item.question}<span className="faq-plus" aria-hidden="true" /></summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
