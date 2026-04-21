import { useState } from "react";

export type PageType = "home" | "films" | "characters" | "planets" | "character-detail" | "film-detail" | "planet-detail";

export interface RouterState {
  currentPage: PageType;
  currentDetail: string | null;
  navigate: (page: PageType, detail?: string) => void;
}

export function useRouter(initialPage: PageType = "home"): RouterState {
  const [currentPage, setCurrentPage] = useState<PageType>(initialPage);
  const [currentDetail, setCurrentDetail] = useState<string | null>(null);

  const navigate = (page: PageType, detail?: string) => {
    setCurrentPage(page);
    setCurrentDetail(detail || null);
  };

  return {
    currentPage,
    currentDetail,
    navigate,
  };
}
