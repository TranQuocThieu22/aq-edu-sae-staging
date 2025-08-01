import { SimpleGrid } from '@mantine/core';
import { MyFieldset } from 'aq-fe-framework/components';
import { categoriesList } from './CategoriesList';
import CategoryCard from './CategoryCard';

export default function SystemCategoriesGrid() {

  return (
    <MyFieldset title="Danh mục hệ thống">
      <SimpleGrid
        cols={{ base: 1, sm: 3, md: 3, lg: 4 }}
        spacing="md"
        verticalSpacing="md"
      >
        {categoriesList.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
          />
        ))}
      </SimpleGrid>
    </MyFieldset>
  );
}