import create from 'zustand';

export const useCategoryStore = create((set) => ({
  categories: [],
  addCategory: (category) => set((state) => ({ categories: [...state.categories, category] })),
  removeCategory: (id) => set((state) => ({ categories: state.categories.filter(category => category.id !== id) })),
}));