'use server';

import { z } from 'zod';
import nodemailer from 'nodemailer';
import { database } from '@/lib/firebase';
import { ref, push, set } from 'firebase/database';

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export async function submitContactForm(data: unknown) {
  const parsed = contactFormSchema.safeParse(data);
  if (!parsed.success) {
    const errorMessages = parsed.error.issues.map(issue => issue.message).join(' ');
    return { success: false, message: `Invalid form data: ${errorMessages}` };
  }
  
  const submissionData = parsed.data;

  try {
    // Save submission to Firebase Realtime Database
    const submissionsRef = ref(database, 'submissions');
    const newSubmissionRef = push(submissionsRef);
    await set(newSubmissionRef, submissionData);

    // Send email notification (optional, can be kept or removed)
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

    await transporter.sendMail(mailOptions);
    
    return { success: true, message: "Thank you for your message! We'll be in touch soon." };

  } catch (error) {
    console.error('Error saving submission or sending email:', error);
    return { success: false, message: "Sorry, there was an error sending your message. Please try again later." };
  }
}