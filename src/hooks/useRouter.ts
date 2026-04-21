import { useState } from "react";

export type PageType = "home" | "films" | "characters" | "planets";

export interface RouterState {
  currentPage: PageType;
  navigate: (page: PageType) => void;
}

export function useRouter(initialPage: PageType = "home"): RouterState {
  const [currentPage, setCurrentPage] = useState<PageType>(initialPage);

  const navigate = (page: PageType) => {
    setCurrentPage(page);
  };

  return {
    currentPage,
    navigate,
  };
}
