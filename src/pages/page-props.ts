import { PageName } from "@/hooks/use-page-transition";

export interface PageProps {
    onNavigate: (page: PageName) => void;
    onNavigateBack?: () => void;
}