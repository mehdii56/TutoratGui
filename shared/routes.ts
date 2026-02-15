import { z } from 'zod';
import { insertInquirySchema, inquiryResponseSchema, teacherApplicationSchema } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  inquiries: {
    create: {
      method: 'POST' as const,
      path: '/api/inquiries',
      input: insertInquirySchema,
      responses: {
        201: inquiryResponseSchema,
        400: errorSchemas.validation,
      },
    },
  },
  teachers: {
    apply: {
      method: 'POST' as const,
      path: '/api/teachers',
      input: teacherApplicationSchema,
      responses: {
        201: teacherApplicationSchema,
        400: errorSchemas.validation,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type InquiryInput = z.infer<typeof api.inquiries.create.input>;
export type InquiryResponse = z.infer<typeof api.inquiries.create.responses[201]>;
export type TeacherApplicationInput = z.infer<typeof api.teachers.apply.input>;
