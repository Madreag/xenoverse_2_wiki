import { getGlossary } from "@/lib/content";
import { linkifyPlain, renderMarkdown } from "@/lib/markdown";

export const metadata = {
  title: "Glossary",
  description: "Dragon Ball Xenoverse 2 terminology — vanish, stamina break, QQ Bang, and more.",
};

export default function Page() {
  const terms = getGlossary();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Glossary <span className="text-base font-normal text-muted">({terms.length})</span>
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          The vocabulary of Xenoverse 2 combat and systems. Linked from{" "}
          <code className="rounded bg-surface-2 px-1 text-xs">[[wikilinks]]</code> throughout the
          wiki.
        </p>
      </header>

      <dl className="space-y-3">
        {terms.map((t) => (
          <div
            key={t.slug}
            id={t.slug}
            className="scroll-mt-24 rounded-xl border border-border bg-surface p-4"
          >
            <dt className="flex flex-wrap items-baseline gap-2">
              <span className="font-semibold text-ki">{t.term}</span>
              {t.aliases.length > 0 && (
                <span className="text-xs text-muted">aka {t.aliases.join(", ")}</span>
              )}
              {t.category && (
                <span className="rounded border border-border bg-surface-2 px-1.5 py-0.5 text-xs text-muted">
                  {t.category}
                </span>
              )}
            </dt>
            <dd
              className="mt-1 text-sm text-muted"
              dangerouslySetInnerHTML={{ __html: linkifyPlain(t.definition, `/glossary#${t.slug}`) }}
            />
            {t.body && (
              <dd
                className="prose prose-sm mt-2 max-w-none text-sm"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(t.body) }}
              />
            )}
          </div>
        ))}
      </dl>
    </div>
  );
}
