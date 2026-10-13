import { useId, type CSSProperties, type ReactNode } from "react";
import { MediaFrame } from "@/sites/restaurant-marseille/components/ui/MediaFrame";
import { MotionToggle } from "@/sites/restaurant-marseille/components/ui/MotionToggle";
import type { Img } from "@/sites/restaurant-marseille/site.config";

type Props = {
  /** Assiettes posées sur le bord de la table (4 conseillées), décoratives. */
  plates: ReadonlyArray<Img>;
  /** Texte gravé sur le bord de la table, répété sur tout le tour (décoratif). */
  ringText?: string;
  /** Contenu fixe au centre de la table (titre de section…). */
  children: ReactNode;
  motionLabels: { pause: string; play: string };
  /** Table en haut de page (hero) : images chargées en priorité. */
  priority?: boolean;
};

/**
 * Rayon (fraction du diamètre) du cercle où sont posées les assiettes : 0,46 = bord de la nappe (inset 4 %),
 * les assiettes sont donc à cheval sur le bord. Taille d'une assiette, en fraction du diamètre.
 * Débord hors du cadre : 0,46 + 0,17 − 0,5 = 13 % du diamètre de chaque côté (réservé par les marges ci-dessous).
 */
const ORBIT = 0.46;
const PLATE = 0.34;
/** Circonférence du cercle de texte (rayon 170 dans un repère de 400), légèrement réduite pour l'espace final. */
const RING_LENGTH = Math.round(2 * Math.PI * 170) - 6;

/**
 * Table ronde vue du dessus qui tourne sans fin : assiettes sur le bord (elles restent à l'endroit),
 * texte circulaire gravé sur la nappe, titre fixe au centre. transform seul ; arrêtée si mouvement réduit ;
 * bouton pause (WCAG 2.2.2).
 */
export function RotatingTable({ plates, ringText, children, motionLabels, priority = false }: Props) {
  const uid = useId().replace(/:/g, "");
  const step = 360 / plates.length;
  return (
    <div data-motion-scope className="rotating-table relative mx-auto my-[calc(var(--table-d)*0.13)] aspect-square w-(--table-d) [--table-d:min(74vw,40rem)]">
      {/* Nappe : disque ivoire, double filet */}
      <div aria-hidden="true" className="absolute inset-[4%] rounded-full border border-ink/30 bg-alt" />
      <div aria-hidden="true" className="absolute inset-[7%] rounded-full border border-ink/10" />

      {/* Texte gravé : tourne avec la table */}
      <div aria-hidden="true" className="table-ring absolute inset-0">
        {ringText ? (
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full text-ink/45">
            <defs>
              <path id={`ring-${uid}`} d="M200,200 m-170,0 a170,170 0 1,1 340,0 a170,170 0 1,1 -340,0" />
            </defs>
            {/* textLength = circonférence (2π × 170) : le texte, répété deux fois, se referme exactement sur le cercle. */}
            <text className="fill-current font-sans text-[10px] uppercase">
              <textPath href={`#ring-${uid}`} textLength={RING_LENGTH} lengthAdjust="spacing">
                {`${ringText} ${ringText} `}
              </textPath>
            </text>
          </svg>
        ) : null}
      </div>

      {/*
        Assiettes : chacune suit sa propre orbite (animation plate-orbit, angle de départ --a), en restant droite.
        Pas de contre-rotation entre deux éléments : rien ne peut se décaler avec le temps.
      */}
      <div aria-hidden="true" className="absolute inset-0">
        {plates.map((plate, i) => {
          const angle = 45 + i * step;
          return (
            <div
              key={plate.src}
              className="table-slot absolute left-1/2 top-1/2"
              style={
                {
                  "--a": `${angle}deg`,
                  "--r": `calc(var(--table-d) * -${ORBIT})`,
                  width: `calc(var(--table-d) * ${PLATE})`,
                  transform: "translate(-50%, -50%) rotate(var(--a)) translateY(var(--r)) rotate(calc(var(--a) * -1))",
                } as CSSProperties
              }
            >
              <div className="group/plate aspect-square rounded-full bg-surface p-[4.5%] shadow-[0_22px_40px_-18px_rgb(22_21_19/0.45),0_2px_6px_rgb(22_21_19/0.08)] ring-1 ring-line">
                {/* Fin cercle intérieur du marli, puis le plat */}
                <div className="h-full w-full rounded-full p-[1.5%] ring-1 ring-ink/10">
                  <MediaFrame
                    image={{ ...plate, alt: "" }}
                    priority={priority}
                    sizes="(min-width: 768px) 240px, 30vw"
                    className="h-full w-full rounded-full"
                    imageClassName="duration-(--dur-slow) group-hover/plate:scale-[1.06]"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/*
        Centre fixe : les assiettes laissent libre un disque de rayon 0,46 − 0,17 = 0,29 × diamètre, quel que soit
        l'angle. Ce cadre (50 % × 32 %) y tient entièrement : le texte n'est jamais recouvert pendant la rotation.
      */}
      <div className="absolute inset-x-[25%] inset-y-[34%] flex flex-col items-center justify-center text-center">{children}</div>

      <MotionToggle labels={motionLabels} className="absolute -bottom-2 right-0" />
    </div>
  );
}
