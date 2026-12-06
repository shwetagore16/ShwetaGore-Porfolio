export type Article = {
  slug: string;
  title: string;
  category: string;
  status: "Sample article" | "Published";
  summary: string;
  sections: {
    heading: string;
    body: string;
    code?: { language: string; source: string };
  }[];
};

export const articles: Article[] = [
  {
    slug: "validating-a-form-field",
    title: "Validating a form field in TypeScript",
    category: "Programming",
    status: "Sample article",
    summary:
      "A small example of handling an unknown value before it reaches the rest of an application.",
    sections: [
      {
        heading: "Start with the input boundary",
        body: "A form can give you an empty string, a string made of spaces, or a value with a different type. Before passing a name to the rest of the application, check its type, trim it and give it a length limit.",
        code: {
          language: "TypeScript",
          source:
            'function readName(value: unknown): string | null {\n  if (typeof value !== "string") return null;\n  const name = value.trim();\n  return name.length > 0 && name.length <= 80\n    ? name : null;\n}',
        },
      },
      {
        heading: "Make the failure visible",
        body: "A null result gives the caller a clear branch. It can show a message beside the field and keep the visitor’s draft intact. Render accepted text as text, including when it contains punctuation or angle brackets.",
      },
      {
        heading: "Check the edges",
        body: "Try a missing value, an empty string, an 80-character name and an 81-character name. For a form that submits to a server, repeat the validation at the receiving endpoint.",
      },
    ],
  },
];
