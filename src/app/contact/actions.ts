'use server';

import { z } from 'zod';
import nodemailer from 'nodemailer';
import { promises as fs } from 'fs';
import path from 'path';

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormData = z.infer<typeof contactFormSchema> & { id: string };

const submissionsPath = path.join(process.cwd(), 'data', 'submissions.json');

async function getSubmissions(): Promise<ContactFormData[]> {
    try {
        await fs.mkdir(path.dirname(submissionsPath), { recursive: true });
        const data = await fs.readFile(submissionsPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        // If file doesn't exist, return empty array
        if (isNodeError(error) && error.code === 'ENOENT') {
            return [];
        }
        console.error('Error reading submissions:', error);
        return [];
    }
}

async function saveSubmission(data: ContactFormData) {
    const submissions = await getSubmissions();
    submissions.unshift(data); // Add new submission to the beginning
    await fs.writeFile(submissionsPath, JSON.stringify(submissions, null, 2));
}

function isNodeError(error: unknown): error is NodeJS.ErrnoException {
    return error instanceof Error;
}

export async function submitContactForm(data: unknown) {
  const parsed = contactFormSchema.safeParse(data);
  if (!parsed.success) {
    const errorMessages = parsed.error.issues.map(issue => issue.message).join(' ');
    return { success: false, message: `Invalid form data: ${errorMessages}` };
  }

  const submissionData: ContactFormData = {
    ...parsed.data,
    id: `sub_${new Date().getTime()}_${Math.random().toString(36).substring(2, 9)}`,
  };

  // Save submission to a local file
  await saveSubmission(submissionData);

  // Send email
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: `New Contact Form Submission from ${submissionData.name}`,
    text: `You have a new submission from:
    Name: ${submissionData.name}
    Email: ${submissionData.email}
    Message: ${submissionData.message}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true, message: "Thank you for your message! We'll be in touch soon." };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, message: "Sorry, there was an error sending your message. Please try again later." };
  }
}
