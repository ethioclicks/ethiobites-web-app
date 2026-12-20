'use client';

import { Menu } from '@/lib/api/restaurants';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import FoodItemCard from './FoodItemCard';

interface MenuSectionProps {
  menu: Menu;
}

export default function MenuSection({ menu }: MenuSectionProps) {
  if (!menu.foodItems || menu.foodItems.length === 0) {
    return (
      <div className="text-center py-8 bg-gray-50 rounded-lg">
        <p className="text-gray-600">No food items available in this menu</p>
      </div>
    );
  }

  return (
    <div className="mb-8">
      {/* Menu Header */}
      <Card variant="default" className="mb-6">
        <CardHeader>
          <CardTitle className="text-2xl">{menu.name}</CardTitle>
          {menu.description && (
            <CardDescription className="text-base">{menu.description}</CardDescription>
          )}
        </CardHeader>
      </Card>

      {/* Food Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menu.foodItems.map((item) => (
          <FoodItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
