import firestore from '@react-native-firebase/firestore';
import { SurveyCategory } from '../../common/interfaces/Categories';

export class SurveyUtils {
  static fetchSurveyCategories = async (): Promise<
    SurveyCategory[] | undefined
  > => {
    try {
      const snapshot = await firestore()
        .collection('surveyCategories')
        // .where('isActive', '==', true) // optional
        .orderBy('createdAt', 'desc')
        .get();

      const categories: SurveyCategory[] = snapshot.docs.map(doc => {
        const data = doc.data() as Omit<SurveyCategory, 'id'>;
        return {
          id: doc.id,
          ...data,
        };
      });

      console.log('Fetched categories:', categories);
      return categories;
    } catch (error) {
      console.error('Error fetching survey categories:', error);
    }
  };

  static fetchActiveSurveyCategories = async (): Promise<
    SurveyCategory[] | undefined
  > => {
    try {
      const snapshot = await firestore()
        .collection('surveyCategories')
        .where('isActive', '==', true)
        .orderBy('createdAt', 'desc')
        .get();

      const categories: SurveyCategory[] = snapshot.docs.map(doc => {
        const data = doc.data() as Omit<SurveyCategory, 'id'>;
        return {
          id: doc.id,
          ...data,
        };
      });

      console.log('Fetched categories:', categories);
      return categories;
    } catch (error) {
      console.error('Error fetching survey categories:', error);
    }
  };
  static searchSurveyCategory = async (
    searchText: string,
  ): Promise<SurveyCategory[] | undefined> => {
    try {
      const snapshot = await firestore()
        .collection('surveyCategories')
        .where('isActive', '==', true)
        .orderBy('createdAt', 'desc')
        .get();

      const categories: SurveyCategory[] = snapshot.docs.map(doc => {
        const data = doc.data() as Omit<SurveyCategory, 'id'>;
        return {
          id: doc.id,
          ...data,
        };
      });

      // normalize search text (case-insensitive)
      const query = searchText.trim().toLowerCase();
      console.log('Query Result ', query, categories);
      const filtered = categories.filter(
        cat =>
          cat.title?.toLowerCase().includes(query) ||
          cat.description?.toLowerCase().includes(query),
      );

      console.log(`Search results for "${searchText}":`, filtered);
      return filtered;
    } catch (error) {
      console.error('Error searching survey categories:', error);
    }
  };
}
