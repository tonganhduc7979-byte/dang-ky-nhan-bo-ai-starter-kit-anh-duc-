/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserRegistration {
  name: string;
  email: string;
  phone: string;
}

export interface AIPrompt {
  id: string;
  title: string;
  category: string;
  description: string;
  promptTemplate: string;
  exampleInput?: string;
  exampleOutput?: string;
}

export interface ChecklistItem {
  day: number;
  title: string;
  description: string;
  completed: boolean;
}
