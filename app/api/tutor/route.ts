import { NextResponse } from "next/server";
import { m201Course } from "../../data/m2-01";
import { m202Course } from "../../data/m2-02";
import { m116Course } from "../../data/m1-16";

type RequestBody = { question?: string; moduleCode?: string; chapterIndex?: number };

const stopWords = new Set(["dans","avec","pour","cette","cela","être","avoir","quoi","comment","pourquoi","est","une","des","les","que","qui","sur","par","aux","plus","moins","mon","ma","mes","du","de","la","le","un","et"]);

function tokens(value: string) {
  return value.toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/).filter(word => word.length > 2 && !stopWords.has(word));
}

export async function POST(request: Request) {
  let body: RequestBody;
  try {
    body = await request.json() as RequestBody;
  } catch {
    return NextResponse.json({ error: "Le message envoyé n'est pas valide." }, { status: 400 });
  }

  const question = typeof body.question === "string" ? body.question.trim() : "";
  if (question.length < 3) return NextResponse.json({ error: "Écrivez une question un peu plus précise." }, { status: 400 });
  if (question.length > 1200) return NextResponse.json({ error: "La question est trop longue (1 200 caractères maximum)." }, { status: 400 });

  const moduleCode = typeof body.moduleCode === "string" ? body.moduleCode : "M2-01";
  const chapterIndex = Number.isInteger(body.chapterIndex) ? Math.min(2, Math.max(0, body.chapterIndex as number)) : 0;
  const words = tokens(question);

  if (moduleCode === "M1-16" || moduleCode === "M2-01" || moduleCode === "M2-02") {
    const course = moduleCode === "M1-16" ? m116Course : moduleCode === "M2-02" ? m202Course : m201Course;
    const chapter = course[chapterIndex];
    const candidates = chapter.sections.map(section => {
      const corpus = tokens(section.title + " " + section.body.join(" ") + " " + (section.formula ?? "") + " " + (section.bullets ?? []).join(" "));
      const score = words.reduce((sum, word) => sum + (corpus.includes(word) ? 1 : 0), 0);
      return { section, score };
    }).sort((a, b) => b.score - a.score);

    if (candidates[0]?.score > 0) {
      const match = candidates[0].section;
      const explanation = match.body.slice(0, 3).join("\n\n");
      const formula = match.formula ? "\n\nFormule à retenir :\n" + match.formula : "";
      const bullets = match.bullets?.length ? "\n\nÀ retenir :\n" + match.bullets.map(item => "• " + item).join("\n") : "";
      return NextResponse.json({
        answer: "Je m'appuie sur le chapitre « " + chapter.title + " », section « " + match.title + " ».\n\n" + explanation + formula + bullets + "\n\nPour vérifier votre compréhension, essayez maintenant de reformuler cette idée avec vos propres mots, puis donnez un exemple économique.",
        source: match.title,
        mode: "cours-indexe"
      });
    }
  }

  return NextResponse.json({
    answer: "Je n'ai pas encore de contenu pédagogique indexé suffisamment précis pour répondre à cette question dans ce module. Pour éviter d'inventer une réponse, précisez le concept, la formule ou l'exercice concerné. Les contenus détaillés actuellement intégrés concernent M1-16, M2-01 et M2-02 ; les autres modules seront enrichis progressivement à partir des supports de cours.",
    source: "Limite du contenu disponible",
    mode: "orientation"
  });
}
