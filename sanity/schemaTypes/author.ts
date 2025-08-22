import { UserIcon } from "lucide-react";
import { defineType } from "sanity";

export const author = defineType({
    name: "author",
    title: "Author",
    type: "document",
    icon: UserIcon,
    fields: [
        {
            name: "name",
            type: "string",
        },
        {
          name: "id",
          type: "string",
        },
        {
            name: "username",
            type: "string",
        },
        {
            name: "email",
            type: "string",
        },
        {
            name: "bio",
            type: "text",
        },
        {
            name: "image",
            type: "url"
        },

    ],

    preview: {
        select: {
            title: "name",
        }
    }
});