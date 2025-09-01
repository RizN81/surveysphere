import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export interface Categories {
  createdAt: String;
  description: String;
  isActive: boolean;
  title: String;
}
/**
 * Interface for Survey Category document from Firestore
 */
export interface SurveyCategory {
  id: string;
  title: string;
  description: string;
  isActive: boolean;
  createdAt: FirebaseFirestoreTypes.Timestamp;
}

/**
 * Interface for Survey Category with converted Date (for display purposes)
 */
export interface SurveyCategoryWithDate {
  id: string;
  title: string;
  description: string;
  isActive: boolean;
  createdAt: Date;
}

/**
 * Interface for creating a new Survey Category (without id and createdAt)
 */
export interface CreateSurveyCategoryData {
  title: string;
  description: string;
  isActive: boolean;
}
/**
 * Interface for updating Survey Category (all fields optional except id)
 */
export interface UpdateSurveyCategoryData {
  id: string;
  title?: string;
  description?: string;
  isActive?: boolean;
}

/**
 * Interface for Survey Category API response
 */
export interface SurveyCategoryResponse {
  data: SurveyCategory[];
  error?: string;
  loading: boolean;
}

/**
 * Interface for Survey Category hooks state
 */
export interface UseSurveyCategoriesState {
  categories: SurveyCategory[];
  loading: boolean;
  error: string | null;
  refreshCategories: () => Promise<void>;
  fetchActiveCategories: () => Promise<void>;
  fetchCategoriesByDate: (ascending?: boolean) => Promise<void>;
}

/**
 * Interface for Survey Category filter options
 */
export interface SurveyCategoryFilters {
  isActive?: boolean;
  orderBy?: 'createdAt' | 'title';
  orderDirection?: 'asc' | 'desc';
  limit?: number;
}

/**
 * Type for Survey Category status
 */
export type CategoryStatus = 'active' | 'inactive';

/**
 * Interface for Survey Category statistics
 */
export interface SurveyCategoryStats {
  total: number;
  active: number;
  inactive: number;
}

// Example usage in component props
export interface SurveyCategoryListProps {
  categories: SurveyCategory[];
  onCategoryPress?: (category: SurveyCategory) => void;
  onCategoryEdit?: (category: SurveyCategory) => void;
  onCategoryDelete?: (categoryId: string) => void;
  showInactiveCategories?: boolean;
}

export interface SurveyCategoryItemProps {
  category: SurveyCategory;
  onPress?: (category: SurveyCategory) => void;
  onEdit?: (category: SurveyCategory) => void;
  onDelete?: (categoryId: string) => void;
  showActions?: boolean;
}
