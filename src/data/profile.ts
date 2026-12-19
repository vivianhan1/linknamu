// 프로필과 링크는 이 파일에서 수정합니다.

export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 키. 바꾸면 집계가 새로 시작됩니다. */
  id: string;
  title: string;
  url: string;
};

export const profile = {
  name: "노개발",
  bio: "풀스택 여포 | 요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.webp",
};

// TODO: 아래 링크는 보여주기용 더미 값입니다. 실제 주소로 바꾸세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
  { id: "blog", title: "Blog", url: "https://example.com/" },
];
