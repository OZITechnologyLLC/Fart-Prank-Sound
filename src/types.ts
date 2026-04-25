export interface Sound {
  id: string;
  name: string;
  category: string;
  emoji: string;
  count?: string;
  color: 'yellow' | 'blue' | 'orange' | 'red';
  description?: string;
}
