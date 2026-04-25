import fs from "fs";
import { remark } from "remark";
import html from "remark-html";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/blog");

//MARK: GET ALL POSTS FROM CONTENT FOLDER
export function getAllPosts() {
  const fileNames = fs.readdirSync(postsDirectory);

  const posts = fileNames.map((fileName) => {
    const slug = fileName.replace(".md", "");

    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");

    const { data } = matter(fileContents);

    return {
      slug,
      ...(data as {
        title: string;
        date: string;
      }),
    };
  });

  return posts.sort((a, b) => (a.date > b.date ? -1 : 1));
}

//MARK: GET POST BY SLUG
export async function getPostBySlug(slug: string) {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");

  const { data, content } = matter(fileContents);

  const processedContent = await remark()
    .use(html)
    .process(content);

  const contentHtml = processedContent.toString();

  return {
    slug,
    contentHtml,
    ...(data as {
      title: string;
      date: string;
    }),
  };
}
