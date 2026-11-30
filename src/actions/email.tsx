import { defineAction } from "astro:actions";
import { RESEND_API_KEY } from "astro:env/server";
import { z } from "astro/zod";
import { Html, Text } from "react-email";
import { Resend } from "resend";

const resend = new Resend(RESEND_API_KEY);

export const email = {
  send: defineAction({
    accept: "form",
    input: z.object({
      name: z.string(),
      email: z.email(),
      company: z.string(),
      role: z.string(),
      service: z.string(),
      mobile: z.string().optional(), // honeypot
    }),
    handler: async (input) => {
      if (input.mobile) {
        return; // honeypot 🍯 field filled - exit early 🕊️
      }

      await resend.emails.send({
        from: "Ben Miller Leadership <noreply@benmillerleadership.com>",
        to: "tdblades@gmail.com",
        replyTo: input.email,
        subject: "New submission from Contact Form",
        react: (
          <Html lang="en">
            <Text>
              <strong>Name:</strong> {input.name}
            </Text>
            <Text>
              <strong>Email:</strong> {input.email}
            </Text>
            <Text>
              <strong>Company:</strong> {input.company}
            </Text>
            <Text>
              <strong>Role:</strong> {input.role}
            </Text>
            <Text>
              <strong>What area do you need help with?:</strong> {input.service}
            </Text>
          </Html>
        ),
      });
    },
  }),
};
