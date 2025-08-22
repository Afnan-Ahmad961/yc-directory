import { defineType } from "sanity";

export const startup = defineType({
    name: "startup",
    title: "Startup",
    type: "document",
    fields: [
      {
        name: "title",
        type: "string",
      },
      {
        name: "author",
        type: "reference",
        to: {type: "author"}
      },
      {
        name: "slug",
        type: "slug",
        options: {
            source: "title",
        }
      },
      {
        name: "description",
        type: "string",
      },
      {
        name: "category",
        type: "string",
        validation: (Rule)=> Rule.min(1).max(100).required().error("Category is required")
      },
      {
        name: "views",
        type: "number"
      },
      {
        name: "image",
        type: "url",
        validation: (Rule) => Rule.required()
      },
      {
        name: "pitch",
        type: "markdown",
      }
      
      
    ],
});