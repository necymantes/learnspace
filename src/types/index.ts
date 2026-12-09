export interface Course {
  id?: string;
  title: string;
  description: string;
  instructor: string;
  ownerId: string;
  createdAt: number;
}

export interface Enrollment {
  id?: string;
  courseId: string;
  ownerId: string;
  createdAt: number;
}
