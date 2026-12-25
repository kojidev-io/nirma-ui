import { HeroArt, Thumb } from "./Art";
import styles from "./Overview.module.css";

export interface CardLink {
  id: string;
  title: string;
  desc: string;
  /** Bentuk pratinjau; default memakai `id`. */
  thumb?: string;
}

type ArtKind = Parameters<typeof HeroArt>[0]["kind"];

export function SectionOverview({ title, desc, art, groups }: {
  title: string;
  desc: string;
  art: ArtKind;
  groups: { category: string; items: CardLink[] }[];
}) {
  return (
    <div>
      <header className={styles.intro}>
        <div>
          <h1 className={styles.introTitle}>{title}</h1>
          <p className={styles.lead}>{desc}</p>
        </div>
        <div className={styles.introArt}><HeroArt kind={art} /></div>
      </header>
      {groups.map((group) => (
        <div key={group.category} className="section-block">
          <h2 className="section-heading">{group.category}</h2>
          <div className={styles.grid}>
            {group.items.map((item) => (
              <a key={item.id} href={`#/${item.id}`} className={styles.card}>
                <span className={styles.preview}><Thumb id={item.thumb ?? item.id} /></span>
                <span className={styles.cardBody}>
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
