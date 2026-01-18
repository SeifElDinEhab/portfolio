import { createClient, EntryFieldTypes, Asset } from "contentful";

// Define the Contentful project entry skeleton
interface ProjectSkeleton {
  contentTypeId: "project";
  fields: {
    title: EntryFieldTypes.Text;
    url: EntryFieldTypes.Text;
    thumbnail?: EntryFieldTypes.AssetLink;
    video?: EntryFieldTypes.AssetLink;
    order: EntryFieldTypes.Integer;
  };
}

export const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
});

export interface ProjectData {
  title: string;
  url: string;
  imageSrc: string;
  videoSrc: string;
}

export async function getProjects(): Promise<ProjectData[]> {
  const entries = await client.getEntries<ProjectSkeleton>({
    content_type: "project",
    order: ["fields.order"],
  });

  return entries.items.map((item) => {
    // Type guard to check if asset is resolved
    const thumbnail = item.fields.thumbnail as Asset | undefined;
    const video = item.fields.video as Asset | undefined;

    return {
      title: item.fields.title || "Untitled Project",
      url: item.fields.url || "",
      imageSrc: thumbnail?.fields?.file?.url
        ? `https:${thumbnail.fields.file.url}`
        : "",
      videoSrc: video?.fields?.file?.url
        ? `https:${video.fields.file.url}`
        : "",
    };
  });
}
