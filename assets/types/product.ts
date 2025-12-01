import { ImageSourcePropType } from 'react-native';
import { Category } from './category';

export type Product = {
    id : number;
    title : string;
    slug : string;
    price : number;
    imagesUrl : ImageSourcePropType[];
    heroImage : ImageSourcePropType;
    maxQuantity: number;
    category: Omit<Category, 'products'>;
}