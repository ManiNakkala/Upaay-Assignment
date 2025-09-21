import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FilterIcon, CalendarIcon, ChevronDownIcon } from 'lucide-react';
import { RootState } from '../store';
import { setFilters, clearFilters } from '../store/tasksSlice';
import { Button } from './ui/button';

export const FilterBar: React.FC = () => {
  const dispatch = useDispatch();
  const filters = useSelector((state: RootState) => state.tasks.filters);

  const handleFilterChange = (filterType: string, value: string) => {
    dispatch(setFilters({ [filterType]: value }));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  const hasActiveFilters = Object.values(filters).some(filter => filter !== '');

  return (
    <div className="flex items-center gap-4 mb-8">
      <div className="relative">
        <select
          value={filters.category}
          onChange={(e) => handleFilterChange('category', e.target.value)}
          className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-[#5030e5] focus:border-transparent"
        >
          <option value="">All Categories</option>
          <option value="Design">Design</option>
          <option value="Development">Development</option>
          <option value="Research">Research</option>
          <option value="Marketing">Marketing</option>
          <option value="General">General</option>
        </select>
        <FilterIcon className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>

      <div className="relative">
        <select
          value={filters.priority}
          onChange={(e) => handleFilterChange('priority', e.target.value)}
          className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-[#5030e5] focus:border-transparent"
        >
          <option value="">All Priorities</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>
        <ChevronDownIcon className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>

      <Button variant="outline" className="h-10 gap-2">
        <CalendarIcon className="w-4 h-4" />
        Today
        <ChevronDownIcon className="w-4 h-4" />
      </Button>

      {hasActiveFilters && (
        <Button
          variant="outline"
          onClick={handleClearFilters}
          className="h-10 text-sm text-gray-600 hover:text-gray-800"
        >
          Clear Filters
        </Button>
      )}
    </div>
  );
};