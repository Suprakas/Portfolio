import clsx from 'clsx';
import Section from '@/components/ui/Section';
import SkillChip from '@/components/ui/SkillChip';
import { skillGroups } from '@/data/skills';

const Skills = () => (
  <Section id="skills" title="Skills" intro="What I use in the projects above.">
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-5">
      {skillGroups.map((group) => (
        <div
          key={group.title}
          className={clsx('border-line bg-card rounded-2xl border p-6', group.wide && 'col-span-full')}
        >
          <h3 className="font-display text-lg font-semibold">{group.title}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <SkillChip key={item.name} name={item.name} icon={item.icon} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
