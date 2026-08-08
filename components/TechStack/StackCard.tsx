import type { StackCategory } from "@/data/techStack";

export default function StackCard({ category }: { category: StackCategory }) {
  return (
    <div className={`stack-card${category.upcoming ? " upcoming" : ""}`} data-card>
      <div>
        <span className="stack-num">{category.number}</span>
        <h3 className="font-display font-medium text-[clamp(24px,2.4vw,36px)] mt-4">
          {category.title}
        </h3>
        <p className="text-off-white-dim text-[14.5px] leading-[1.7] mt-4 font-light max-w-[90%]">
          {category.description}
        </p>
      </div>
      <div className="stack-tags">
        {category.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </div>
  );
}
