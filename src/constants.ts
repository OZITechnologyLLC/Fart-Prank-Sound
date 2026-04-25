/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Sound {
  id: string;
  name: string;
  category: string;
  emoji: string;
  count?: string;
  color: 'yellow' | 'blue' | 'orange' | 'red';
  description?: string;
}

export const CATEGORIES = ['NEW STUFF', 'POPULAR', 'ANIMALS', 'SPOOKY', 'FUNNY'];

export const SOUNDS: Sound[] = [
  { id: '1', name: 'Air Horn Max', category: 'NEW STUFF', emoji: '📢', count: '8 SOUNDS', color: 'yellow', description: 'Classic chaos at full volume' },
  { id: '2', name: 'Wet Fart', category: 'POPULAR', emoji: '💨', count: '12 SOUNDS', color: 'orange', description: 'The essential prankster toolkit' },
  { id: '3', name: 'Ghost Whispers', category: 'SPOOKY', emoji: '👻', count: '5 SOUNDS', color: 'blue', description: 'Make them check behind their back' },
  { id: '4', name: 'Angry Chihuahua', category: 'ANIMALS', emoji: '🐕', count: '3 SOUNDS', color: 'yellow', description: 'Ferocious tiny barks' },
  { id: '5', name: 'Panic Alarm', category: 'NEW STUFF', emoji: '🚨', count: '6 SOUNDS', color: 'red', description: 'High alert scenario' },
  { id: '6', name: 'Broken Glass', category: 'POPULAR', emoji: '💎', count: '4 SOUNDS', color: 'blue', description: 'The sound of an expensive accident' },
];
