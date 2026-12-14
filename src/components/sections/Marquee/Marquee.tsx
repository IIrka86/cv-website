import { getCv } from '@/content';
import styles from './Marquee.module.css';
import { Section } from '@/components/ui/Section';
import { Typography } from '@/components/ui/Typography';

/**
 * Copies of the list in the row. Every copy moves left by its own width,
 * so the loop is seamless while all copies but one cover the screen:
 * with one copy at ~1300px, three are enough up to ~2600px
 */
const COPIES = 3;

export const Marquee = async () => {
  const { profile } = await getCv();
  const skills = profile.marqueeSkills;

  return (
    <Section tone={'marquee'} padding={'none'} className={styles.marquee}>
      {Array.from({ length: COPIES }, (_, copy) => (
        <ul
          key={copy}
          role={'list'}
          className={styles.list}
          // Only for the loop: screen readers read the first copy only
          aria-hidden={copy > 0 || undefined}
        >
          {skills.map((skill) => (
            <li key={skill} className={styles.item}>
              <Typography as={'span'} variant={'marquee'}>
                {skill}
              </Typography>
            </li>
          ))}
        </ul>
      ))}
    </Section>
  );
};
