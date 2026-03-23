import { defineConfig } from "tinacms";

export default defineConfig({
  branch: "main",

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },

  schema: {
    collections: [
      {
        name: "home",
        label: "Home",
        path: "content",
        format: "json",
        fields: [
          { type: "string", name: "heroTitle", label: "Hero Title" },
          { type: "string", name: "heroSubtitle", label: "Subtitle" }
        ],
      },
    ],
  },
});