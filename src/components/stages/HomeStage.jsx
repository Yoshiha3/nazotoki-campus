import { HOME_PAGE } from '../../data/common.js';
import { COURSES } from '../../data/courses/index.js';

export default function HomeStage({ onSelectCourse }) {
  const { intro } = HOME_PAGE;

  return (
    <>
      <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
        {intro.eyebrow}
      </div>
      <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal text-balance">
        {intro.heading}
      </h2>
      <p className="mb-4 max-w-[62ch]">{intro.description}</p>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
        {COURSES.map((course) => (
          <button
            key={course.id}
            type="button"
            data-route={course.id}
            className="card cursor-pointer rounded-lg border border-[#d5dae6] bg-white p-4 text-left text-base-content transition-colors hover:border-base-content focus-visible:border-base-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9b52b]"
            onClick={() => onSelectCourse(course.id)}
          >
            <span className="font-display text-xl">{course.label}</span>
            <span className="tracking-widest text-[#c69112]">{course.stars}</span>
            <span className="text-xs text-[#66708c]">
              対象：{course.target} ／ 全{course.stages.length}問
            </span>
            <span className="mt-1.5 text-sm">{course.summary}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
        <section className="rounded-lg border border-[#e1e4ec] bg-white p-4">
          <h3 className="mb-2 font-display text-base font-normal text-base-content">遊び方</h3>
          <ol className="m-0 list-decimal space-y-1 pl-5 text-sm text-[#39435f]">
            {intro.howToPlay.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="rounded-lg border border-[#e1e4ec] bg-white p-4">
          <h3 className="mb-2 font-display text-base font-normal text-base-content">体験できる分野</h3>
          <div className="flex flex-wrap gap-1.5">
            {intro.fields.map((field) => (
              <span
                key={field}
                className="badge h-auto rounded-full border-[#d5dae6] bg-[#f4f6fb] px-2.5 py-1 text-xs text-base-content"
              >
                {field}
              </span>
            ))}
          </div>
          <p className="mt-3 mb-0 text-xs leading-relaxed text-[#66708c]">{intro.notice}</p>
        </section>
      </div>
    </>
  );
}
